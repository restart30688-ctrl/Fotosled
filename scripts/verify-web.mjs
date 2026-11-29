import fs from "node:fs";
import path from "node:path";

const W = "www";
const errors = [];
const warnings = [];
const rows = [];

function read(p) { return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null; }
function tail(s, n = 400) { return s.slice(-n); }
function lastLine(s) {
  const l = s.split("\n").map(x => x.trim()).filter(Boolean);
  return l.length ? l[l.length - 1] : "";
}
function err(m) { errors.push(m); console.log("::error::" + m); }
function warn(m) { warnings.push(m); console.log("::warning::" + m); }
function row(file, status, bytes) {
  rows.push({ file, status, bytes });
  console.log(`${status.padEnd(10)} ${file}${bytes != null ? "  " + bytes + " байт" : ""}`);
}

if (!fs.existsSync(W)) {
  err("Нет папки www/ — игра не найдена");
  finish();
}

/* index.html: загрузчик OTA или сама игра */
const indexSrc = read(path.join(W, "index.html"));
if (indexSrc == null) {
  err("Нет www/index.html");
} else {
  const isLoader = indexSrc.includes("FSOTA");
  const isGame = indexSrc.includes("FSOK");
  if (!isLoader && !isGame) {
    err("www/index.html не распознан: нет ни метки FSOTA (загрузчик), ни FSOK (игра)");
    row("www/index.html", "BAD", indexSrc.length);
  } else if (!/<\/html>\s*$/.test(indexSrc)) {
    err("www/index.html обрезан — в конце нет </html>. Скопируй файл целиком");
    row("www/index.html", "TRUNCATED", indexSrc.length);
  } else {
    row("www/index.html", isLoader ? "LOADER" : "GAME", indexSrc.length);
  }
}

/* game.html: игровой документ, из него собирается APK и OTA */
const gamePath = path.join(W, "game.html");
let gameSrc = read(gamePath);
if (gameSrc == null) {
  if (indexSrc && indexSrc.includes("FSOK") && !indexSrc.includes("FSOTA")) {
    fs.writeFileSync(gamePath, indexSrc);
    gameSrc = indexSrc;
    warn("www/game.html отсутствовал — создана копия index.html (OTA-загрузчик не установлен)");
  } else {
    err("Нет www/game.html. Игровой файл должен лежать как www/game.html, загрузчик — как www/index.html");
  }
}
if (gameSrc != null) {
  if (!gameSrc.includes("FSOK")) {
    err("www/game.html повреждён — нет метки FSOK");
    row("www/game.html", "BAD", gameSrc.length);
  } else if (gameSrc.includes("FSOTA")) {
    err("www/game.html содержит загрузчик вместо игры (метка FSOTA). Положи туда игровой файл");
    row("www/game.html", "WRONG", gameSrc.length);
  } else if (!/<\/html>\s*$/.test(gameSrc)) {
    err("www/game.html обрезан — в конце нет </html>. Скопируй файл целиком");
    row("www/game.html", "TRUNCATED", gameSrc.length);
  } else {
    row("www/game.html", "OK", gameSrc.length);
  }
}

/* net.js: сетевой модуль, лица, OTA */
const netSrc = read(path.join(W, "net.js"));
if (netSrc == null) {
  err("Нет www/net.js — не будет сети, лиц и обновлений");
} else {
  const need = [
    ["netLobby", "панель «Создать игру / Войти»"],
    ["AV2", "новый рендер лиц и причёсок"],
    ["__fsNetStop", "безопасный перезапуск модуля"]
  ];
  const missing = need.filter(([m]) => !netSrc.includes(m));
  if (missing.length) {
    err("www/net.js неполный — нет: " + missing.map(([m, d]) => `${m} (${d})`).join(", ") + ". Вставь обе части файла");
    row("www/net.js", "INCOMPLETE", netSrc.length);
  } else if (lastLine(netSrc) !== "})();") {
    err("www/net.js обрезан — последняя строка должна быть })(); , сейчас: " + lastLine(netSrc).slice(0, 60));
    row("www/net.js", "TRUNCATED", netSrc.length);
  } else {
    row("www/net.js", "OK", netSrc.length);
  }
}

/* brand.js: единое имя «Следопыты» */
const brandSrc = read(path.join(W, "brand.js"));
if (brandSrc == null) {
  warn("Нет www/brand.js — название останется старым");
  row("www/brand.js", "MISSING", null);
} else if (!brandSrc.includes("__BRAND")) {
  warn("www/brand.js неполный — нет метки __BRAND");
  row("www/brand.js", "PARTIAL", brandSrc.length);
} else {
  row("www/brand.js", "OK", brandSrc.length);
}

/* иконка */
if (!fs.existsSync("assets/icon.svg")) warn("Нет assets/icon.svg — иконка останется стандартной");

finish();

function finish() {
  const summary = process.env.GITHUB_STEP_SUMMARY;
  if (summary) {
    let md = "### 📂 Проверка файлов «Следопыты»\n\n| Файл | Статус | Размер |\n|---|---|---|\n";
    for (const r of rows) md += `| \`${r.file}\` | ${r.status} | ${r.bytes != null ? r.bytes + " B" : "—"} |\n`;
    if (warnings.length) md += "\n**Предупреждения**\n" + warnings.map(w => "- " + w).join("\n") + "\n";
    if (errors.length) md += "\n**Ошибки**\n" + errors.map(e => "- " + e).join("\n") + "\n";
    fs.appendFileSync(summary, md);
  }
  if (errors.length) {
    console.log("\nСборка остановлена: " + errors.length + " ошибок(и).");
    process.exit(1);
  }
  console.log("\n✔ Файлы игры прошли проверку");
  process.exit(0);
}
