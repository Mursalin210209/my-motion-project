# My Motion Project

## Web interface

Start the local builder:

```bash
npm run app
```

Open `http://localhost:3000`. The page accepts a video file, SRT text or an SRT file, a scene count, and one pasted TSX scene code block for each scene. Four to eight scenes are suggested, and you can choose up to 50. Subtitle cues are distributed across the chosen scenes: for example, 48 cues and 5 scenes gives 10 cues to each of the first four scenes and 8 to the last. Each part previews its assigned cues and has separate controls for footage, visual style, clear-video treatment, and colour. Click that part's **Copy prompt** button to copy the master instructions with its cue group and all four selected options, then paste the generated TSX into that part's code field. Subtitles are not automatically overlaid on the rendered scenes. It validates scene exports, writes the project files, and starts rendering. The finished video is displayed on the page and saved at `out/video.mp4`.

This is a code-driven local video generator starter using Remotion. AI creates scene files; you place them in `src/scenes/`, register them in `src/Video.tsx`, preview, and render.

The `MainVideo` composition plays the original video's audio under the scenes. Subtitle text is included in the generated scene components rather than added as a separate automatic caption overlay.

The composition reads the dimensions of `public/video.mp4` when Remotion prepares a render. This applies to both the bundled video and videos uploaded through the web builder, so portrait, landscape, and square videos determine the output dimensions automatically.

## Requirements
Install Node.js LTS and a code editor such as VS Code. Open a terminal in this folder.

## Install
```bash
npm install
```

## Preview
```bash
npm run start
```
Choose `MainVideo` in Remotion Studio.

## Render MP4 locally
```bash
npm run render
```
Output: `out/video.mp4`. For a smaller preview use `npm run render:low`.

## Convert an SRT
Replace `public/subtitles.srt`, then run:
```bash
npm run srt:convert
```
This updates `src/data/subtitles.json`, which the composition uses automatically.

## Add an AI scene
1. Give the AI the prompt in `AI_SCENE_PROMPT.md` and a short SRT excerpt.
2. Save the next scene as `src/scenes/part6.tsx` and export `Part6` and `PART6_DURATION`.
3. Import it in `src/Video.tsx`: `import {Part6, PART6_DURATION} from './scenes/part6';`
4. Add a `<Sequence>` after Part5, starting at `PART1_DURATION + PART2_DURATION + PART3_DURATION + PART4_DURATION + PART5_DURATION`.
5. Update `VIDEO_DURATION` to include `+ PART6_DURATION`.

Example Sequence:
```tsx
<Sequence from={PART1_DURATION + PART2_DURATION + PART3_DURATION + PART4_DURATION + PART5_DURATION} durationInFrames={PART6_DURATION}><Part6 /></Sequence>
```

## Scope
This starter is a **code-driven video generator**, not yet a drag-and-drop editor like Premiere Pro. It does not automatically choose visuals from narration. You and your AI decide the scene design and supply images/videos in `public/`.
