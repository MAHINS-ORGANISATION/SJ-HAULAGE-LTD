/**
 * Downloads bundled catalog images from Pexels (free license: https://www.pexels.com/license/),
 * re-encodes JPEG with sharp — strips EXIF/metadata for offline app bundles.
 *
 * Run: npm run prepare-images
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'assets', 'images');

const pexelsUrl = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920`;

/**
 * 30 unique Pexels photo IDs — road freight, logistics, ports, warehousing (curated for data.ts).
 * Order: 12 services → 6 blog covers → 3 onboarding heroes → 9 onboarding decor accents.
 */
const jobs = [
  // Services (SERVICE_IMAGES[0..11] — must match services[] order in constants/data.ts)
  ['service-01.jpg', 6940962], // Full Truckload — HGV on road
  ['service-02.jpg', 5025639], // Part Load — warehouse / pallet handling
  ['service-03.jpg', 4391224], // Express — courier / delivery team
  ['service-04.jpg', 28157385], // Container haulage — port / container terminal
  ['service-05.jpg', 838413], // Refrigerated — commercial truck / cold chain
  ['service-06.jpg', 3862371], // Flatbed — construction / open load
  ['service-07.jpg', 448636], // Hazmat — industrial / regulated cargo context
  ['service-08.jpg', 3184465], // Oversized / heavy haul — large vehicle load
  ['service-09.jpg', 5025664], // Warehouse & storage — inventory / boxes
  ['service-10.jpg', 4391233], // Last mile — parcel / doorstep delivery
  ['service-11.jpg', 6564832], // Cross-dock — loading / transfer yard
  ['service-12.jpg', 4393910], // International — long-haul truck / route

  // Blog (BLOG_COVER_IMAGES[0..5] — match blogPosts[] order)
  ['blog-01.jpg', 6621530], // Future of UK road freight
  ['blog-02.jpg', 4484071], // Choosing haulage service
  ['blog-03.jpg', 6622292], // Sustainable / green logistics
  ['blog-04.jpg', 5002996], // Supply chain resilience — port / trade
  ['blog-05.jpg', 8970654], // Technology in freight — desk / digital planning
  ['blog-06.jpg', 5647299], // Safety in haulage — protective / site context

  // Onboarding heroes (welcome / services / premium)
  ['onboard-hero-1.jpg', 404139],
  ['onboard-hero-2.jpg', 4489739],
  ['onboard-hero-3.jpg', 341682],

  // Onboarding decor (small accents — trucks, cargo, logistics)
  ['onboard-decor-01.jpg', 448890],
  ['onboard-decor-02.jpg', 448746],
  ['onboard-decor-03.jpg', 449018],
  ['onboard-decor-04.jpg', 453420],
  ['onboard-decor-05.jpg', 452912],
  ['onboard-decor-06.jpg', 451077],
  ['onboard-decor-07.jpg', 450212],
  ['onboard-decor-08.jpg', 3861969],
  ['onboard-decor-09.jpg', 374074],
];

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const seen = new Set();
  for (const [, id] of jobs) {
    if (seen.has(id)) throw new Error(`Duplicate photo id: ${id}`);
    seen.add(id);
  }
  if (seen.size !== 30) throw new Error(`Expected 30 unique ids, got ${seen.size}`);

  for (const [filename, photoId] of jobs) {
    const url = pexelsUrl(photoId);
    const dest = path.join(outDir, filename);
    process.stdout.write(`Fetching ${filename}... `);
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf)
      .rotate()
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(dest + '.tmp');
    fs.renameSync(dest + '.tmp', dest);
    const kb = Math.round(fs.statSync(dest).size / 1024);
    console.log(`${kb} KB`);
  }
  console.log('Done. EXIF/metadata stripped via JPEG re-encode.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
