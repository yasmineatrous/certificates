import { readdir, mkdir, stat, copyFile, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { pdfToPng } from 'pdf-to-png-converter';

const SRC = 'certificates';
const OUT = 'public/certs';

const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

async function isFresh(srcPath, outPath) {
  try {
    const [s, o] = await Promise.all([stat(srcPath), stat(outPath)]);
    return o.mtimeMs >= s.mtimeMs;
  } catch {
    return false;
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });

  let files;
  try {
    files = await readdir(SRC);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log(`source folder "${SRC}" not present (likely a CI build); using committed thumbnails as-is.`);
      return;
    }
    throw err;
  }

  for (const file of files) {
    const { name, ext } = parse(file);
    const srcPath = join(SRC, file);
    const lowerExt = ext.toLowerCase();

    if (lowerExt === '.pdf') {
      const outPath = join(OUT, `${slug(name)}.png`);
      if (await isFresh(srcPath, outPath)) {
        console.log(`skip (fresh): ${outPath}`);
        continue;
      }
      console.log(`rasterize: ${srcPath} -> ${outPath}`);
      const pages = await pdfToPng(srcPath, {
        viewportScale: 2.0,
        pagesToProcess: [1],
      });
      await writeFile(outPath, pages[0].content);
    } else if (['.png', '.jpg', '.jpeg', '.webp'].includes(lowerExt)) {
      const outPath = join(OUT, `${slug(name)}${lowerExt}`);
      if (await isFresh(srcPath, outPath)) {
        console.log(`skip (fresh): ${outPath}`);
        continue;
      }
      console.log(`copy: ${srcPath} -> ${outPath}`);
      await copyFile(srcPath, outPath);
    }
  }

  console.log('done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
