import fs from "node:fs";
import path from "node:path";

const SRC = "assets/icon.svg";
if (!fs.existsSync(SRC)) { console.log("• assets/icon.svg не найден — пропускаю иконки"); process.exit(0); }
const svg = fs.readFileSync(SRC);
let sharp = null;
try { sharp = (await import("sharp")).default; }
catch (e) { console.log("• sharp недоступен — ставлю только векторные иконки (Android 8+)"); }

function put(p, buf) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, buf); }

if (sharp) {
  const dens = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  const mask = s => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}"><circle cx="${s/2}" cy="${s/2}" r="${s/2}" fill="#fff"/></svg>`);
  for (const [dpi, size] of Object.entries(dens)) {
    const base = sharp(svg).resize(size, size);
    put(`android/app/src/main/res/mipmap-${dpi}/ic_launcher.png`, await base.clone().png().toBuffer());
    put(`android/app/src/main/res/mipmap-${dpi}/ic_launcher_round.png`,
      await base.clone().ensureAlpha().composite([{ input: mask(size), blend: "dest-in" }]).png().toBuffer());
  }
  put("www/favicon-32.png", await sharp(svg).resize(32, 32).png().toBuffer());
  put("www/apple-touch-icon.png", await sharp(svg).resize(180, 180).png().toBuffer());
  put("www/icon-192.png", await sharp(svg).resize(192, 192).png().toBuffer());
  put("www/icon-512.png", await sharp(svg).resize(512, 512).png().toBuffer());
  put("assets/icon-512.png", await sharp(svg).resize(512, 512).png().toBuffer());
  console.log("✔ PNG-иконки: mipmap mdpi…xxxhdpi + web 32/180/192/512");
}

for (const idx of ["www/index.html", "www/game.html"]) {
  if (!fs.existsSync(idx)) continue;
  let html = fs.readFileSync(idx, "utf8");
  if (!html.includes("FSICONS")) {
    const links = '<!--FSICONS--><link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">'
      + '<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">'
      + '<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">';
    html = html.replace("</head>", links + "</head>");
    fs.writeFileSync(idx, html);
    console.log("✔ favicon подключён в " + idx);
  }
}
