const ffmpeg = require('ffmpeg-static');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const inputPath = path.resolve(process.argv[2]);
const outputPath = path.resolve(process.argv[3]);

if (!fs.existsSync(inputPath)) {
  console.error('Input file not found:', inputPath);
  process.exit(1);
}

console.log('Converting', inputPath, 'to', outputPath);
try {
  execSync(`"${ffmpeg}" -y -i "${inputPath}" -c:v libx264 -pix_fmt yuv420p "${outputPath}"`, { stdio: 'inherit' });
  console.log('Conversion successful!');
} catch (e) {
  console.error('Error during conversion:', e.message);
}
