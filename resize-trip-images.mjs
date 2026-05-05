import sharp from 'sharp';
import { statSync } from 'fs';

// Output as new files with _sm suffix so Vite doesn't lock them
const tripImages = ['img12', 'img13', 'img14'];

console.log('\n🗜  Resizing trip card images to small versions...\n');

for (const name of tripImages) {
  const inputPath  = `./src/assets/${name}.webp`;
  const outputPath = `./src/assets/${name}_sm.webp`;

  const originalSize = statSync(inputPath).size;

  await sharp(inputPath)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 70 })
    .toFile(outputPath);

  const newSize = statSync(outputPath).size;
  const savings = (((originalSize - newSize) / originalSize) * 100).toFixed(1);

  console.log(`  ✅ ${name}.webp → ${name}_sm.webp  |  ${(originalSize/1024/1024).toFixed(2)}MB → ${(newSize/1024/1024).toFixed(2)}MB  (${savings}% smaller)`);
}

console.log('\n✨ Done!\n');
