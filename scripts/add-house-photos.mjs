// Готує фото будиночків для сайту: повертає за EXIF, зменшує, прибирає метадані (GPS) і зберігає у webp.
// Використання: node scripts/add-house-photos.mjs <номер будинку> <фото1.jpg> <фото2.jpg> ...
// HEIC спершу конвертуйте: sips -s format jpeg IMG.HEIC --out IMG.jpg
import sharp from 'sharp'
import { mkdir } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/houses')
const [house, ...files] = process.argv.slice(2)
await mkdir(OUT, { recursive: true })

for (const [i, file] of files.entries()) {
  const name = `house-${house}-${String(i + 1).padStart(2, '0')}.webp`
  const { size } = await sharp(file)
    .rotate()
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(path.join(OUT, name))
  console.log(`${path.basename(file)} → ${name} (${Math.round(size / 1024)} KB)`)
}
