// Przetwarza oryginalne grafiki z folderu `zrodla/` do zoptymalizowanych plików w `public/img/`.
// Uruchom: npm run grafiki
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "zrodla";
const OUT = "public/img";
const APP = "src/app";

await mkdir(path.join(OUT, "galeria"), { recursive: true });

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a + (b - a) * t;

/** Gradient map: luminancja 0..255 -> kolor z podanych przystanków. */
function gradientLut(stops) {
  const lut = new Uint8Array(256 * 3);
  for (let v = 0; v < 256; v++) {
    const t = v / 255;
    let i = 0;
    while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    for (let ch = 0; ch < 3; ch++) lut[v * 3 + ch] = Math.round(lerp(c0[ch], c1[ch], k));
  }
  return lut;
}

async function duotoneHero() {
  const src = sharp(path.join(SRC, "Retro Guitar Duo Sticker.png"));
  const { data, info } = await src
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Oryginał ma szum w kanale alfa (smugi) i lekko prześwitujące postacie.
  for (let i = 3; i < data.length; i += 4) {
    const a = data[i];
    data[i] = a < 16 ? 0 : a > 200 ? 255 : a;
  }

  const lut = gradientLut([
    [0, hex("#160c07")],
    [0.28, hex("#4a1c0a")],
    [0.55, hex("#c9561c")],
    [0.78, hex("#f08a3c")],
    [1, hex("#fde7cf")],
  ]);

  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const v = Math.min(255, Math.max(0, Math.round((lum - 128) * 1.25 + 128)));
    out[i] = lut[v * 3];
    out[i + 1] = lut[v * 3 + 1];
    out[i + 2] = lut[v * 3 + 2];
    out[i + 3] = data[i + 3];
  }

  // Biały obrys wokół postaci (jak na plakacie): rozmyta i progowana alfa.
  const pad = 24;
  const w = info.width + pad * 2;
  const h = info.height + pad * 2;
  const gray = { width: w, height: h, channels: 1 };
  const a0 = Buffer.alloc(w * h);
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      a0[(y + pad) * w + x + pad] = data[(y * info.width + x) * 4 + 3];
  const a1 = await sharp(a0, { raw: gray }).blur(7).extractChannel(0).raw().toBuffer();
  for (let i = 0; i < a1.length; i++) a1[i] = a1[i] > 8 ? 255 : 0;
  const alpha = await sharp(a1, { raw: gray }).blur(1.2).extractChannel(0).raw().toBuffer();
  if (alpha.length !== w * h) throw new Error("Nieoczekiwany format maski obrysu");
  const outline = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    outline[i * 4] = 250;
    outline[i * 4 + 1] = 240;
    outline[i * 4 + 2] = 226;
    outline[i * 4 + 3] = alpha[i];
  }

  const figures = await sharp(out, { raw: info }).png().toBuffer();
  const merged = await sharp(outline, { raw: { width: w, height: h, channels: 4 } })
    .composite([{ input: figures, left: pad, top: pad }])
    .png()
    .toBuffer();
  await sharp(merged)
    .resize({ width: 1100 })
    .webp({ quality: 86, alphaQuality: 100 })
    .toFile(path.join(OUT, "duet-hero.webp"));
}

async function logo() {
  const { data, info } = await sharp(path.join(SRC, "frygryf (28).jpg"))
    .extract({ left: 2380, top: 4250, width: 1128, height: 711 })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const n = info.width * info.height;
  const mask = Buffer.alloc(n);
  for (let i = 0; i < n; i++) {
    const m = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    mask[i] = Math.round(Math.min(1, Math.max(0, (m - 165) / 60)) * 255);
  }

  const make = async (color, file) => {
    const [r, g, b] = hex(color);
    const px = Buffer.alloc(n * 4);
    for (let i = 0; i < n; i++) {
      px[i * 4] = r;
      px[i * 4 + 1] = g;
      px[i * 4 + 2] = b;
      px[i * 4 + 3] = mask[i];
    }
    await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } })
      .trim({ threshold: 1 })
      .resize({ width: 640 })
      .png({ compressionLevel: 9, palette: true })
      .toFile(path.join(OUT, file));
  };
  await make("#f6ead6", "logo-jasne.png");
  await make("#1b1410", "logo-ciemne.png");
}

const galeria = [
  { file: "m12.jpg" },
  { file: "m15.jpg" },
  { file: "m5.jpg" },
  { file: "m10.jpg" },
  { file: "m9.jpg", crop: { left: 0, top: 0, width: 1415, height: 1800 } },
  { file: "m4.jpg" },
  { file: "m3.jpg" },
  { file: "m11.jpg" },
  { file: "m7.jpg" },
  { file: "m14.jpg", cropBottomRel: 0.86 },
  { file: "m13.jpg" },
  { file: "m8.jpg" },
  { file: "m2.jpg" },
  { file: "m6.jpg" },
];

async function zdjecia() {
  for (const { file, cropBottomRel, crop } of galeria) {
    let img = sharp(path.join(SRC, "zdjecia", file)).rotate();
    const meta = await img.metadata();
    if (crop) img = img.extract({ ...crop, width: Math.min(crop.width, meta.width) });
    if (cropBottomRel)
      img = img.extract({
        left: 0,
        top: 0,
        width: meta.width,
        height: Math.round(meta.height * cropBottomRel),
      });
    await img
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(OUT, "galeria", file));
  }

  await sharp(path.join(SRC, "zdjecia", "m15.jpg"))
    .resize({ width: 1000 })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, "dom.jpg"));
}

async function ogImage() {
  const bg = await sharp(path.join(SRC, "11.jpg"))
    .resize({ width: 1200 })
    .extract({ left: 0, top: 230, width: 1200, height: 630 })
    .modulate({ brightness: 0.92 })
    .toBuffer();
  const shade = Buffer.from(
    `<svg width="1200" height="630"><defs><linearGradient id="g" x1="0" x2="1">
      <stop offset="0" stop-color="#0f2236" stop-opacity="0.85"/>
      <stop offset="0.55" stop-color="#0f2236" stop-opacity="0"/></linearGradient></defs>
      <rect width="1200" height="630" fill="url(#g)"/></svg>`,
  );
  const lg = await sharp(path.join(OUT, "logo-jasne.png")).resize({ width: 460 }).toBuffer();
  await sharp(bg)
    .composite([
      { input: shade, left: 0, top: 0 },
      { input: lg, left: 50, top: 170 },
    ])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path.join(APP, "opengraph-image.jpg"));
}

async function ikona() {
  const info = await sharp(path.join(OUT, "duet-hero.webp")).metadata();
  // Kadr na twarz Marcina z duotonowej grafiki, na granatowym kole.
  const face = await sharp(path.join(OUT, "duet-hero.webp"))
    .extract({
      left: Math.round(info.width * 0.1),
      top: Math.round(info.height * 0.37),
      width: Math.round(info.width * 0.42),
      height: Math.round(info.width * 0.42),
    })
    .resize(256, 256)
    .toBuffer();
  const circle = Buffer.from(
    `<svg width="256" height="256"><circle cx="128" cy="128" r="128" fill="#fff"/></svg>`,
  );
  const bg = Buffer.from(
    `<svg width="256" height="256"><circle cx="128" cy="128" r="128" fill="#1e3a5c"/></svg>`,
  );
  const faceRound = await sharp(face)
    .composite([{ input: circle, blend: "dest-in" }])
    .png()
    .toBuffer();
  await sharp(bg)
    .composite([{ input: faceRound }])
    .png({ palette: true })
    .toFile(path.join(APP, "icon.png"));
}

await duotoneHero();
await logo();
await zdjecia();
await ogImage();
await ikona();
console.log("Grafiki gotowe.");
