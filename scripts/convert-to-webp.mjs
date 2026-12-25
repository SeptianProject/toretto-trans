import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const TARGETS = [
  {
    file: "public/logo.webp",
    maxWidth: 512,
    options: { quality: 92, alphaQuality: 100, effort: 6 },
  },
  {
    file: "public/PT_New_Toretto_Trans_Logo.webp",
    maxWidth: 800,
    options: { quality: 88, effort: 6 },
  },
  {
    file: "public/images/destinations/banyuwangi.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/destinations/bromo.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/destinations/madura.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/destinations/malang.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/tours/g land surfing.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/tours/gathering.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/tours/pantai papuma.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/tours/pulau bawean.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/tours/pulau madura.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
  {
    file: "public/images/tours/sunrise bromo.webp",
    maxWidth: 1280,
    options: { quality: 80, effort: 6 },
  },
];

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

let hasError = false;
let totalBefore = 0;
let totalAfter = 0;

for (const target of TARGETS) {
  const fullPath = path.resolve(process.cwd(), target.file);
  const tmpPath = `${fullPath}.tmp`;

  try {
    const inputBuffer = await fs.readFile(fullPath);
    const meta = await sharp(inputBuffer).metadata();
    const beforeBytes = inputBuffer.byteLength;
    totalBefore += beforeBytes;

    const needsResize = (meta.width ?? 0) > target.maxWidth;
    const isAlreadyWebp = meta.format === "webp";

    if (isAlreadyWebp && !needsResize) {
      totalAfter += beforeBytes;
      console.log(
        `[SKIP] ${target.file} — sudah WebP asli (${meta.width}x${meta.height}, ${formatKB(beforeBytes)})`,
      );
      continue;
    }

    const outputBuffer = await sharp(inputBuffer)
      .rotate() // ikuti orientasi EXIF agar foto tidak miring
      .resize({ width: target.maxWidth, withoutEnlargement: true })
      .webp(target.options)
      .toBuffer();

    const outMeta = await sharp(outputBuffer).metadata();
    await fs.writeFile(tmpPath, outputBuffer);
    await fs.rename(tmpPath, fullPath); // atomic replace

    totalAfter += outputBuffer.byteLength;
    const savedPct = (
      ((beforeBytes - outputBuffer.byteLength) / beforeBytes) *
      100
    ).toFixed(1);

    console.log(
      `[OK]   ${target.file} — ${meta.format} (${meta.width}x${meta.height}) -> webp (${outMeta.width}x${outMeta.height}) | ${formatKB(beforeBytes)} -> ${formatKB(outputBuffer.byteLength)} (-${savedPct}%)`,
    );
  } catch (err) {
    hasError = true;
    await fs.unlink(tmpPath).catch(() => {});
    console.error(
      `[FAIL] ${target.file} — ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

console.log(
  `\nTotal: ${formatKB(totalBefore)} -> ${formatKB(totalAfter)} (hemat ${formatKB(totalBefore - totalAfter)})`,
);

if (hasError) {
  process.exitCode = 1;
}
