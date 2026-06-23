const path = require('path');
const { spawn } = require('child_process');
let ffmpegPath;
try {
  ffmpegPath = require('ffmpeg-static');
} catch (e) {
  console.error('ffmpeg-static is not installed. Run `npm install ffmpeg-static` first.');
  process.exit(1);
}

const input = path.resolve(__dirname, 'WhatsApp Video 2026-06-20 at 6.02.31 PM.mp4');
const output = path.resolve(__dirname, 'WhatsApp Video 2026-06-20 at 6.02.31 PM-muted.mp4');

const args = ['-y', '-i', input, '-c:v', 'copy', '-an', output];

console.log('Running ffmpeg to remove audio track...');
console.log(ffmpegPath, args.join(' '));

const ff = spawn(ffmpegPath, args, { stdio: 'inherit' });

ff.on('error', (err) => {
  console.error('Failed to start ffmpeg:', err);
});

ff.on('close', (code) => {
  if (code === 0) {
    console.log('Audio removed successfully. Output:', output);
    process.exit(0);
  } else {
    console.error('ffmpeg exited with code', code);
    process.exit(code);
  }
});
