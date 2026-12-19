import express from 'express';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const projectDir = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(projectDir, '.uploads');
fs.mkdirSync(uploadDir, {recursive: true});
fs.mkdirSync(path.join(projectDir, 'out'), {recursive: true});

const app = express();
const upload = multer({dest: uploadDir, limits: {fileSize: 1024 * 1024 * 1024}});
const jobs = new Map();

app.use(express.static(path.join(projectDir, 'public')));

app.get('/api/master-prompt', (_req, res) => {
  res.type('text/plain').sendFile(path.join(projectDir, 'AI_SCENE_PROMPT.md'));
});

function parseSrt(text) {
  const sec = (value) => {
    const match = value.trim().match(/^(\d{2}):(\d{2}):(\d{2})(?:,(\d{3})|\.(\d{3}))$/);
    if (!match) throw new Error(`Bad SRT timestamp: ${value}`);
    return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]) + Number(match[4] || match[5] || 0) / 1000;
  };
  return text.replace(/\r/g, '').trim().split(/\n\s*\n/)
    .flatMap((block) => {
      const lines = block.split('\n').filter(Boolean);
      const timingIndex = lines.findIndex((line) => line.includes('-->'));
      if (timingIndex < 0) return [];
      const timing = lines[timingIndex].split('-->').map((value) => value.trim().split(/\s+/)[0]);
      const cueText = lines.slice(timingIndex + 1).join(' ').replace(/<[^>]*>/g, '').trim();
      return cueText ? [{start: sec(timing[0]), end: sec(timing[1]), text: cueText}] : [];
    });
}

function durationFromScene(source, sceneNumber) {
  const name = `PART${sceneNumber}_DURATION`;
  const match = source.match(new RegExp(`export\\s+const\\s+${name}\\s*=\\s*([^;]+);`));
  if (!match) throw new Error(`Scene ${sceneNumber} must export ${name}.`);
  const expression = match[1].trim();
  if (!/^[\d\s()+*/.-]+$/.test(expression)) {
    throw new Error(`Scene ${sceneNumber}: ${name} must use a fixed numeric expression.`);
  }
  const frames = Function(`"use strict"; return (${expression});`)();
  if (!Number.isFinite(frames) || frames <= 0) {
    throw new Error(`Scene ${sceneNumber}: ${name} must be greater than zero.`);
  }
  const roundedFrames = Math.round(frames);
  if (!Number.isSafeInteger(roundedFrames) || roundedFrames <= 0) {
    throw new Error(`Scene ${sceneNumber}: ${name} must round to at least one whole frame.`);
  }
  return roundedFrames;
}

function normalizeSceneDuration(source, sceneNumber) {
  const frames = durationFromScene(source, sceneNumber);
  const name = `PART${sceneNumber}_DURATION`;
  const pattern = new RegExp(`(export\\s+const\\s+${name}\\s*=\\s*)([^;]+)(;)`);
  return source.replace(pattern, (_match, prefix, _expression, suffix) => `${prefix}${frames}${suffix}`);
}

function generateVideoFile(sceneCount) {
  const imports = [];
  const sequences = [];
  let startExpression = '0';
  for (let index = 1; index <= sceneCount; index += 1) {
    const name = `Part${index}`;
    const duration = `PART${index}_DURATION`;
    imports.push(`import {${name}, ${duration}} from './scenes/part${index}';`);
  }
  const durationParts = [];
  for (let index = 1; index <= sceneCount; index += 1) {
    const name = `Part${index}`;
    const duration = `PART${index}_DURATION`;
    durationParts.push(duration);
  }
  for (let index = 1; index <= sceneCount; index += 1) {
    const name = `Part${index}`;
    const duration = `PART${index}_DURATION`;
    const starts = [];
    for (let before = 1; before < index; before += 1) starts.push(`PART${before}_DURATION`);
    startExpression = starts.length ? starts.join(' + ') : '0';
    sequences.push(`  <Sequence from={${startExpression}} durationInFrames={${duration}}><${name} /></Sequence>`);
  }
  return `import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
${imports.join('\n')}

export const VIDEO_FPS = 30;
export const VIDEO_DURATION = ${durationParts.join(' + ')};

export const Video: React.FC = () => <AbsoluteFill style={{backgroundColor:'#101827'}}>
  <Audio src={staticFile('video.mp4')} />
${sequences.join('\n')}
</AbsoluteFill>;
`;
}

app.post('/api/render', upload.fields([
  {name: 'video', maxCount: 1},
  {name: 'srt', maxCount: 1},
]), async (req, res) => {
  const jobId = randomUUID();
  let videoFile;
  let srtFile;
  jobs.set(jobId, {status: 'starting', progress: '', output: null, error: null});

  try {
    const sceneCount = Number(req.body.sceneCount);
    if (!Number.isInteger(sceneCount) || sceneCount < 1 || sceneCount > 50) {
      throw new Error('Scene count must be between 1 and 50.');
    }

    videoFile = req.files?.video?.[0];
    if (!videoFile) throw new Error('A video file is required.');

    let srtText = String(req.body.srtText || '').trim();
    srtFile = req.files?.srt?.[0];
    if (!srtText && srtFile) srtText = fs.readFileSync(srtFile.path, 'utf8');
    if (!srtText) throw new Error('Paste SRT text or upload an SRT file.');

    fs.mkdirSync(path.join(projectDir, 'public'), {recursive: true});
    fs.copyFileSync(videoFile.path, path.join(projectDir, 'public', 'video.mp4'));
    fs.writeFileSync(path.join(projectDir, 'public', 'subtitles.srt'), srtText, 'utf8');
    fs.writeFileSync(path.join(projectDir, 'src', 'data', 'subtitles.json'), JSON.stringify(parseSrt(srtText), null, 2) + '\n');

    for (let index = 1; index <= sceneCount; index += 1) {
      const code = String(req.body[`scene${index}`] || '').trim();
      if (!code) throw new Error(`Scene ${index} code is empty.`);
      if (!new RegExp(`export\\s+const\\s+Part${index}\\b`).test(code) &&
          !new RegExp(`export\\s+function\\s+Part${index}\\b`).test(code)) {
        throw new Error(`Scene ${index} must export a React component named Part${index}.`);
      }
      const normalizedCode = normalizeSceneDuration(code, index);
      fs.writeFileSync(path.join(projectDir, 'src', 'scenes', `part${index}.tsx`), normalizedCode + '\n', 'utf8');
    }

    const scenesDir = path.join(projectDir, 'src', 'scenes');
    for (const file of fs.readdirSync(scenesDir)) {
      const match = file.match(/^part(\d+)\.tsx$/);
      if (match && Number(match[1]) > sceneCount) fs.unlinkSync(path.join(scenesDir, file));
    }
    fs.writeFileSync(path.join(projectDir, 'src', 'Video.tsx'), generateVideoFile(sceneCount), 'utf8');

    jobs.set(jobId, {
      status: 'rendering',
      progress: 'Preparing render...',
      details: '',
      progressScan: '',
      output: null,
      error: null,
    });
    res.json({jobId});

    const renderCommand = process.platform === 'win32'
      ? `${process.env.ComSpec || 'cmd.exe'}`
      : 'npm';
    const renderArgs = process.platform === 'win32'
      ? ['/d', '/s', '/c', 'npm run render']
      : ['run', 'render'];
    const child = spawn(renderCommand, renderArgs, {
      cwd: projectDir,
      env: {...process.env},
      windowsHide: true,
      shell: false,
    });
    const captureRenderOutput = (chunk) => {
      const job = jobs.get(jobId);
      if (!job) return;
      const output = chunk.toString();
      job.details = `${job.details}${output}`.slice(-12000);
      job.progressScan = `${job.progressScan}${output.replace(/\x1B\[[0-?]*[ -/]*[@-~]/g, '')}`.slice(-1000);

      const updates = [...job.progressScan.matchAll(
        /Bundling\s+(\d+)%|Rendered\s+(\d+)\/(\d+)|Encoded\s+(\d+)\/(\d+)|Getting composition/g,
      )];
      const latest = updates.at(-1);
      if (!latest) return;
      if (latest[1]) {
        job.progress = `Bundling Remotion project: ${latest[1]}%`;
      } else if (latest[2]) {
        const rendered = Number(latest[2]);
        const total = Number(latest[3]);
        job.progress = `Rendering frames: ${rendered} of ${total} (${Math.floor(rendered / total * 100)}%)`;
      } else if (latest[4]) {
        const encoded = Number(latest[4]);
        const total = Number(latest[5]);
        job.progress = `Encoding video: ${encoded} of ${total} frames (${Math.floor(encoded / total * 100)}%)`;
      } else {
        job.progress = 'Preparing video composition...';
      }
    };
    child.on('error', (error) => {
      const job = jobs.get(jobId);
      jobs.set(jobId, {
        status: 'error',
        progress: job?.progress || '',
        details: job?.details || '',
        output: null,
        error: `Could not start Remotion: ${error.message}`,
      });
    });
    child.stdout.on('data', (chunk) => {
      captureRenderOutput(chunk);
    });
    child.stderr.on('data', (chunk) => {
      captureRenderOutput(chunk);
    });
    child.on('close', (code) => {
      const job = jobs.get(jobId);
      if (code === 0) {
        jobs.set(jobId, {
          status: 'done',
          progress: 'Render complete.',
          details: '',
          output: '/output/video.mp4',
          error: null,
        });
      } else {
        const details = job?.details || '';
        jobs.set(jobId, {
          status: 'error',
          progress: job?.progress || 'Render failed.',
          details,
          output: null,
          error: `Remotion exited with code ${code}.`,
        });
        if (details) console.error(`Remotion render failed:\n${details}`);
      }
    });
  } catch (error) {
    jobs.set(jobId, {status: 'error', progress: '', output: null, error: error.message});
    res.status(400).json({jobId, error: error.message});
  } finally {
    for (const file of [videoFile, srtFile].filter(Boolean)) {
      fs.rmSync(file.path, {force: true});
    }
  }
});

app.get('/api/status/:jobId', (req, res) => {
  const job = jobs.get(req.params.jobId);
  if (!job) return res.status(404).json({error: 'Job not found.'});
  res.json(job);
});

app.get('/output/video.mp4', (_req, res) => {
  res.sendFile(path.join(projectDir, 'out', 'video.mp4'));
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Open http://localhost:${port}`);
});
