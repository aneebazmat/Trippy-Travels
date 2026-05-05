import sharp from 'sharp';
import { readdirSync, statSync } from 'fs';
import { join, extname, basename } from 'path';

const assetsDir = './src/assets';

const files = readdirSync(assetsDir).filter(f =>
  ['.jpg', '.jpeg', '.png'].includes(extname(f).toLowerCase())
);

console.log(`\n🗜  Compressing ${files.length} images to WebP...\n`);

for (const file of files) {
  const inputPath = join(assetsDir, file);
  const outputName = basename(file, extname(file)) + '.webp';
  const outputPath = join(assetsDir, outputName);

  const originalSize = statSync(inputPath).size;

  await sharp(inputPath)
    .webp({ quality: 75 })
    .toFile(outputPath);

  const newSize = statSync(outputPath).size;
  const savings = (((originalSize - newSize) / originalSize) * 100).toFixed(1);

  console.log(`  ✅ ${file} → ${outputName}  |  ${(originalSize/1024/1024).toFixed(2)}MB → ${(newSize/1024/1024).toFixed(2)}MB  (${savings}% smaller)`);
}

console.log('\n✨ Done! All images compressed.\n');
