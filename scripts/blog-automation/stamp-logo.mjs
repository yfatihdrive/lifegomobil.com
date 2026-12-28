#!/usr/bin/env node
/**
 * LifeGO mobil — Idempotent Pure-White Transparent Logo Watermark Stamper
 *
 * Overlays the crisp pure-white transparent logo (`public/images/lifegomobil-logo-white.png`,
 * subtle drop shadow, zero box/background) in the top-left corner of blog images.
 *
 * Clean unstamped originals are preserved in:
 *   data/blog-automation/originals/<slug>/<filename>
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const LOGO_PATH = path.join(rootDir, "public", "images", "lifegomobil-logo-white.png");
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const args = process.argv.slice(2);
function getArg(name) {
  const idx = args.indexOf(name);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : null;
}

const force = args.includes("--force");
const targetDirArg = getArg("--dir");
const targetFileArg = getArg("--file");

if (!fs.existsSync(LOGO_PATH)) {
  console.error(`[ERROR] Site logo not found at ${LOGO_PATH}`);
  process.exit(1);
}

function getImageWidth(filePath) {
  const res = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      filePath,
    ],
    { encoding: "utf8", windowsHide: true }
  );
  const w = parseInt((res.stdout || "").trim(), 10);
  return Number.isFinite(w) && w > 0 ? w : 1280;
}

function loadManifest(dirPath) {
  const manifestPath = path.join(dirPath, ".logo-stamped.json");
  if (!fs.existsSync(manifestPath)) return { files: {} };
  try {
    return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  } catch {
    return { files: {} };
  }
}

function saveManifest(dirPath, manifest) {
  fs.writeFileSync(
    path.join(dirPath, ".logo-stamped.json"),
    JSON.stringify(manifest, null, 2),
    "utf8"
  );
}

function getOriginalBackupPath(imgPath) {
  const rel = path.relative(path.join(rootDir, "public", "images", "blog"), imgPath);
  if (rel && !rel.startsWith("..") && !path.isAbsolute(rel)) {
    return path.join(rootDir, "data", "blog-automation", "originals", rel);
  }
  return path.join(path.dirname(imgPath), ".originals", path.basename(imgPath));
}

function stampSingleFile(filePath, manifest) {
  const baseName = path.basename(filePath);
  if (!force && manifest.files[baseName]?.stamped && manifest.files[baseName]?.style === "white-transparent") {
    console.log(`  [SKIP] Already stamped (white-transparent): ${baseName}`);
    return false;
  }

  const backupPath = getOriginalBackupPath(filePath);
  fs.mkdirSync(path.dirname(backupPath), { recursive: true });
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(filePath, backupPath);
  }

  // Always read from clean unstamped backup so re-stamping never double-stamps
  const sourcePath = backupPath;
  const imgWidth = getImageWidth(sourcePath);
  const logoW = Math.max(200, Math.min(320, Math.round(imgWidth * 0.22)));
  const offsetX = Math.max(24, Math.round(imgWidth * 0.025));
  const offsetY = offsetX;

  const tmpOut = path.join(path.dirname(filePath), `.tmp_${baseName}`);
  const filterComplex = [
    `[1:v]scale=${logoW}:-1:flags=lanczos,format=rgba[lg]`,
    `[0:v][lg]overlay=${offsetX}:${offsetY}:format=auto`,
  ].join(";");

  const ffArgs = [
    "-y",
    "-i",
    sourcePath,
    "-i",
    LOGO_PATH,
    "-filter_complex",
    filterComplex,
    "-frames:v",
    "1",
  ];
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") {
    ffArgs.push("-q:v", "2");
  }
  ffArgs.push(tmpOut);

  const res = spawnSync("ffmpeg", ffArgs, { encoding: "utf8", windowsHide: true });
  if (res.status !== 0 || !fs.existsSync(tmpOut)) {
    console.error(`[ERROR] ffmpeg failed for ${filePath}:\n${res.stderr || res.stdout}`);
    process.exit(1);
  }

  fs.renameSync(tmpOut, filePath);
  manifest.files[baseName] = {
    stamped: true,
    style: "white-transparent",
    logoWidth: logoW,
    stampedAt: new Date().toISOString(),
    originalBackup: path.relative(rootDir, backupPath).replace(/\\/g, "/"),
  };
  console.log(`  [STAMPED WHITE] ${baseName} (${imgWidth}px -> logo ${logoW}px)`);
  return true;
}

function main() {
  if (targetFileArg) {
    const abs = path.resolve(targetFileArg);
    if (!fs.existsSync(abs)) {
      console.error(`[ERROR] File not found: ${abs}`);
      process.exit(1);
    }
    const dir = path.dirname(abs);
    const manifest = loadManifest(dir);
    stampSingleFile(abs, manifest);
    saveManifest(dir, manifest);
    return;
  }

  if (targetDirArg) {
    const absDir = path.resolve(targetDirArg);
    if (!fs.existsSync(absDir)) {
      console.error(`[ERROR] Directory not found: ${absDir}`);
      process.exit(1);
    }
    const manifest = loadManifest(absDir);
    const files = fs
      .readdirSync(absDir)
      .filter((f) => IMAGE_EXTS.has(path.extname(f).toLowerCase()) && !f.startsWith("."))
      .sort();
    console.log(`[LifeGO White Logo Stamper] ${absDir} (${files.length} images)`);
    let count = 0;
    for (const f of files) {
      if (stampSingleFile(path.join(absDir, f), manifest)) count++;
    }
    saveManifest(absDir, manifest);
    console.log(`[DONE] Stamped ${count}/${files.length} images.`);
    return;
  }

  console.error("Usage: node scripts/blog-automation/stamp-logo.mjs --dir <folder> | --file <image> [--force]");
  process.exit(1);
}

main();
