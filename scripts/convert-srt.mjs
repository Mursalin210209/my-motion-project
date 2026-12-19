import fs from 'node:fs'; import path from 'node:path';
const [input,output]=process.argv.slice(2); if(!input||!output){console.error('Usage: node scripts/convert-srt.mjs input.srt output.json');process.exit(1);}
const sec=v=>{const m=v.trim().match(/^(\d{2}):(\d{2}):(\d{2}),(\d{3})$/);if(!m)throw Error('Bad timestamp '+v);return +m[1]*3600 + +m[2]*60 + +m[3] + +m[4]/1000;};
const s=fs.readFileSync(input,'utf8').replace(/\r/g,'').trim(); const cues=s?s.split(/\n\s*\n/).flatMap(b=>{const l=b.split('\n').filter(Boolean);const i=l.findIndex(x=>x.includes('-->'));if(i<0)return [];const [a,z]=l[i].split('-->').map(x=>x.trim().split(/\s+/)[0]);const text=l.slice(i+1).join(' ').replace(/<[^>]*>/g,'').trim();return text?[{start:sec(a),end:sec(z),text}]:[];}):[];
fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(cues,null,2)+'\n');console.log(`Converted ${cues.length} subtitle cues to ${output}`);
