// npm run images
//
// Turns the original photos in assets-originals/images/ (ignored by git and
// Vercel) into small, modern files in public/images/, and records their sizes
// in src/images.json for the <Picture> component (src/components/ui.jsx).
//
// For each original "name.ext" it writes, in AVIF and WebP:
//   public/images/name.avif / name.webp         the large copy (at most 1600px wide)
//   public/images/name-800.avif / name-800.webp a phone-sized copy (when the original is wider than 800px)
//
// Point the data file at "/images/name.webp". Re-run after adding or replacing
// an original; unchanged files are skipped, and outputs whose original is gone
// are removed.
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const SRC = "assets-originals/images";
const OUT = "public/images";
const MANIFEST = "src/images.json";
const WIDTHS = [800, 1600];
// Certificates and other scans carry small print, so they get a higher quality.
const isScan = name => /^cert-|certificate/.test(name);

if (!existsSync(SRC)) {
  console.error(`images: put the original photos in ${SRC}/ (kebab-case names), then run again.`);
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });

const manifest = {};
const expected = new Set();
let written = 0;

for (const file of readdirSync(SRC).sort()) {
  if (!/\.(png|jpe?g|webp|avif|tiff?)$/i.test(file)) continue;
  const name = basename(file, extname(file));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
    console.warn(`images: skipped "${file}": use a kebab-case name such as "keocam-mwc-2025.png".`);
    continue;
  }
  const input = join(SRC, file);
  const { width, height } = await sharp(input).rotate().metadata().then(m =>
    // EXIF orientations 5 to 8 swap width and height.
    m.orientation >= 5 ? { width: m.height, height: m.width } : m,
  );
  const widths = [...new Set(WIDTHS.map(w => Math.min(w, width)))];
  const large = widths.at(-1);
  manifest[name] = { width: large, height: Math.round((height * large) / width), widths };

  const quality = isScan(name) ? { avif: 70, webp: 90 } : { avif: 55, webp: 80 };
  for (const w of widths) {
    for (const format of ["avif", "webp"]) {
      const out = join(OUT, `${name}${w === large ? "" : `-${w}`}.${format}`);
      expected.add(out);
      if (existsSync(out) && statSync(out).mtimeMs > statSync(input).mtimeMs) continue;
      await sharp(input).rotate().resize({ width: w, withoutEnlargement: true })[format]({ quality: quality[format], effort: format === "avif" ? 6 : 5 }).toFile(out);
      written++;
    }
  }
}

for (const file of readdirSync(OUT)) {
  const out = join(OUT, file);
  if (!expected.has(out)) { rmSync(out); console.log(`images: removed ${out} (its original is gone)`); }
}

writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
const total = readdirSync(OUT).reduce((sum, f) => sum + statSync(join(OUT, f)).size, 0);
console.log(`images: ${Object.keys(manifest).length} images, ${written} files written, ${(total / 1024 / 1024).toFixed(1)} MB in ${OUT}/`);
