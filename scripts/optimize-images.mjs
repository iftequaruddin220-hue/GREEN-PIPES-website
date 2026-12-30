import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_AI_DIR = path.resolve('public/assets/aistudio');
const BACKUP_DIR = path.resolve('private-backups/originals');
const OUT_DIR = path.resolve('public/assets/optimized');

const ASSETS = [
  {
    sourceName: '________________c1325352.jpg',
    baseName: 'factory-extrusion-bundles',
    widths: [480, 960, 1600],
    maxNativeVariant: 1920,
    webpQuality: 82,
    generateOgJpeg: false,
  },
  {
    sourceName: '________________17e259e8.jpg',
    baseName: 'factory-hall-ppr',
    widths: [480, 960, 1600, 1920],
    webpQuality: 82,
    generateOgJpeg: false,
  },
  {
    sourceName: '________________3b8c0c40.jpg',
    baseName: 'factory-hdpe-materials',
    widths: [480, 960, 1600, 1920],
    webpQuality: 82,
    generateOgJpeg: false,
  },
  {
    sourceName: '________________82b47b11.jpg',
    baseName: 'factory-exterior',
    widths: [480, 960, 1600, 1920],
    webpQuality: 84,
    generateOgJpeg: true,
  },
  {
    sourceName: 'Formal_Portrait_of_an_Arab_Elder_in_Traditional_Attire_8fa15158.png',
    baseName: 'founder-portrait',
    widths: [480, 960, 1105],
    webpQuality: 85,
    generateOgJpeg: false,
  },
];

fs.mkdirSync(BACKUP_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

let totalOriginalBytes = 0;
let totalOutputBytes = 0;

for (const asset of ASSETS) {
  const backupPath = path.join(BACKUP_DIR, asset.sourceName);
  const publicPath = path.join(PUBLIC_AI_DIR, asset.sourceName);
  const srcPath = fs.existsSync(backupPath) ? backupPath : publicPath;

  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source asset: ${asset.sourceName}`);
  }

  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(publicPath, backupPath);
  }

  const origSize = fs.statSync(backupPath).size;
  totalOriginalBytes += origSize;

  const meta = await sharp(backupPath).metadata();
  // Account for EXIF orientations 5-8 swapping width/height
  const swapped = meta.orientation && meta.orientation >= 5 && meta.orientation <= 8;
  const orientedWidth = swapped ? meta.height : meta.width;
  const orientedHeight = swapped ? meta.width : meta.height;

  console.log(
    `\n=== ${asset.baseName} (${asset.sourceName}) ===\n` +
      `  Original: ${(origSize / 1024 / 1024).toFixed(3)} MB (${origSize} B) | ` +
      `${orientedWidth}x${orientedHeight} oriented (raw ${meta.width}x${meta.height}, orient=${meta.orientation ?? 1}, alpha=${meta.hasAlpha})`
  );

  for (const w of asset.widths) {
    if (orientedWidth && w > orientedWidth) continue;
    const outFile = `${asset.baseName}-${w}.webp`;
    const outPath = path.join(OUT_DIR, outFile);
    const info = await sharp(backupPath)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: asset.webpQuality, effort: 5, smartSubsample: true })
      .toFile(outPath);
    totalOutputBytes += info.size;
    console.log(
      `  -> ${outFile}: ${info.width}x${info.height} | ${(info.size / 1024).toFixed(1)} KB (${info.size} B)`
    );
  }

  if (asset.generateOgJpeg) {
    const ogFile = `${asset.baseName}-og.jpg`;
    const ogPath = path.join(OUT_DIR, ogFile);
    const info = await sharp(backupPath)
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(ogPath);
    totalOutputBytes += info.size;
    console.log(
      `  -> ${ogFile} (OG/Twitter): ${info.width}x${info.height} | ${(info.size / 1024).toFixed(1)} KB (${info.size} B)`
    );
  }
}

console.log(
  `\n=== SUMMARY ===\n` +
    `Originals total: ${(totalOriginalBytes / 1024 / 1024).toFixed(3)} MB (${totalOriginalBytes} B)\n` +
    `All generated variants total: ${(totalOutputBytes / 1024 / 1024).toFixed(3)} MB (${totalOutputBytes} B)\n` +
    `Savings: ${(((totalOriginalBytes - totalOutputBytes) / totalOriginalBytes) * 100).toFixed(1)}%`
);
