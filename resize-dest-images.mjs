import sharp from 'sharp';
import { statSync } from 'fs';

// Destination card images
const destImages = ['img2', 'img5', 'img6', 'img7', 'img8', 'img9', 'img10', 'img11'];

console.log('\n🗜  Resizing destination card images to small versions...\n');

for (const name of destImages) {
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
