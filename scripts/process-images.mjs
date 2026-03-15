import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import path from 'path';

const SOURCE_DIR = path.resolve('content/source-assets/Photo Assets');
const OUTPUT_DIR = path.resolve('public/images');

const IMAGE_MAP = {
  'At home 2023.jpeg': 'hero',
  'Tennis 1sts Team Geelong Grammar School.jpeg': 'tennis-team',
  'Ski Team Mt Buller.jpeg': 'ski-team',
  'hiking You Yangs Victoria.jpeg': 'you-yangs',
  'Hiking New Zealand.jpeg': 'nz-hiking',
  'Melbourne Marathon 2019.jpeg': 'marathon-2019',
  'Melbourne Marathon 2024.jpeg': 'marathon-2024',
  'Sydney Marathon 2025.jpeg': 'marathon-sydney-2025',
  'Mountain to Surf Run 2025.jpeg': 'mts-2025',
  'Mountain to surf 2023.jpeg': 'mts-2023',
  'Lorne Pier To Pub Swim 2025.jpeg': 'pier-to-pub-2025',
  'NPB MTS 2012 track.jpeg': 'trail-2012',
  'Charity Run 2014.jpg': 'charity-2014',
};

await mkdir(OUTPUT_DIR, { recursive: true });

for (const [source, output] of Object.entries(IMAGE_MAP)) {
  const inputPath = path.join(SOURCE_DIR, source);
  const outputPath = path.join(OUTPUT_DIR, `${output}.webp`);

  try {
    const img = sharp(inputPath).rotate(); // Auto-rotate based on EXIF
    const metadata = await img.metadata();

    // Determine output width based on whether it's a full-bleed image
    const isFullBleed = ['you-yangs', 'nz-hiking', 'trail-2012'].includes(output);
    const maxWidth = isFullBleed ? 1400 : 900;

    const width = Math.min(metadata.width || maxWidth, maxWidth);

    await img
      .resize(width, null, { withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(outputPath);

    const outMeta = await sharp(outputPath).metadata();
    console.log(`✓ ${source} -> ${output}.webp (${outMeta.width}x${outMeta.height})`);
  } catch (err) {
    console.error(`✗ ${source}: ${err.message}`);
  }
}

console.log('\nDone!');
