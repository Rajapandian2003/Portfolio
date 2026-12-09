import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const execFileAsync = promisify(execFile);

const outImgDir = path.resolve('public/assets/images');
const outVidDir = path.resolve('public/assets/videos');
fs.mkdirSync(outImgDir, { recursive: true });
fs.mkdirSync(outVidDir, { recursive: true });

const imageTasks = [
  // Skill icons (displayed at ~60-90px, 200px gives crisp 2x retina)
  { src: '1.png', out: 'skill-html.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: '6.png', out: 'skill-css.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: '2.png', out: 'skill-js.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: 'React.png', out: 'skill-react.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: 'java.png', out: 'skill-java.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: 'python.png', out: 'skill-python.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: 'sql.png', out: 'skill-sql.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: '5.png', out: 'skill-5.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: 'git.png', out: 'skill-git.webp', maxW: 200, maxH: 200, quality: 85 },
  { src: 'aws.png', out: 'skill-aws.webp', maxW: 240, maxH: 200, quality: 85 },
  { src: '7.png', out: 'skill-7.webp', maxW: 200, maxH: 200, quality: 85 },

  // About section
  { src: 'grid1.png', out: 'grid1.webp', maxW: 800, maxH: 800, quality: 82 },
  { src: 'grid2.png', out: 'grid2.webp', maxW: 800, maxH: 800, quality: 82 },
  { src: 'grid4.png', out: 'grid4.webp', maxW: 1200, maxH: 600, quality: 82 },

  // Digital brain
  { src: 'digital brain.png', out: 'digital-brain.webp', maxW: 1200, maxH: 900, quality: 82 },

  // Project cards
  { src: 'sort1.png', out: 'sort1.webp', maxW: 900, maxH: 600, quality: 84 },
  { src: 'wifi.jpg', out: 'wifi.webp', maxW: 900, maxH: 600, quality: 85 },
  { src: 'diabetes1.jpg', out: 'diabetes1.webp', maxW: 900, maxH: 600, quality: 85 },
  { src: 'netflix.jpg', out: 'netflix.webp', maxW: 900, maxH: 600, quality: 85 },
  { src: 'insta.jpg', out: 'insta.webp', maxW: 900, maxH: 600, quality: 85 },
];

let totalBefore = 0;
let totalAfter = 0;

console.log('--- Optimizing Images ---');
for (const item of imageTasks) {
  const inPath = path.resolve('images', item.src);
  const outPath = path.join(outImgDir, item.out);
  const beforeSize = fs.statSync(inPath).size;
  totalBefore += beforeSize;

  await sharp(inPath)
    .resize({
      width: item.maxW,
      height: item.maxH,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality: item.quality, effort: 6 })
    .toFile(outPath);

  const afterSize = fs.statSync(outPath).size;
  totalAfter += afterSize;
  console.log(`${item.src} -> ${item.out}: ${(beforeSize / 1024).toFixed(1)} KB -> ${(afterSize / 1024).toFixed(1)} KB`);
}

const videoTasks = [
  { src: 'galaxy.mp4', out: 'galaxy.mp4', poster: 'galaxy-poster.webp', scale: '1280:-2', crf: '29', fps: '24' },
  { src: 'blackhole.mp4', out: 'blackhole.mp4', poster: 'blackhole-poster.webp', scale: '1280:-2', crf: '28', fps: '24' },
  { src: 'hero-video.mp4', out: 'hero-video.mp4', poster: 'hero-poster.webp', scale: '-2:720', crf: '27', fps: '24' },
  { src: 'glob.mp4', out: 'glob.mp4', poster: 'glob-poster.webp', scale: '540:540', crf: '28', fps: '24' },
];

console.log('\n--- Optimizing Videos ---');
for (const v of videoTasks) {
  const inPath = path.resolve('videos', v.src);
  const outPath = path.join(outVidDir, v.out);
  const posterPng = path.join(outVidDir, v.poster + '.png');
  const posterWebp = path.join(outVidDir, v.poster);
  const beforeSize = fs.statSync(inPath).size;
  totalBefore += beforeSize;

  await execFileAsync(ffmpegPath, [
    '-y',
    '-i', inPath,
    '-an',
    '-vf', `scale=${v.scale},fps=${v.fps}`,
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', v.crf,
    '-profile:v', 'main',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    outPath,
  ]);

  // Extract first frame poster as WebP
  await execFileAsync(ffmpegPath, [
    '-y',
    '-ss', '0.5',
    '-i', outPath,
    '-vframes', '1',
    posterPng,
  ]);
  await sharp(posterPng).webp({ quality: 75, effort: 6 }).toFile(posterWebp);
  fs.unlinkSync(posterPng);

  const afterSize = fs.statSync(outPath).size;
  totalAfter += afterSize;
  console.log(`${v.src}: ${(beforeSize / 1024 / 1024).toFixed(2)} MB -> ${(afterSize / 1024).toFixed(1)} KB (poster: ${(fs.statSync(posterWebp).size / 1024).toFixed(1)} KB)`);
}

console.log(`\nTOTAL MEDIA: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB (${((1 - totalAfter / totalBefore) * 100).toFixed(1)}% reduction)`);
