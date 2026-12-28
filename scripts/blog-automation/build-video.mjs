#!/usr/bin/env node
/**
 * LifeGO mobil — Realistic Multi-Speaker Blog Video Generator (v3)
 *
 * Key features:
 *   - Pure-white transparent LifeGO mobil logo (`public/images/lifegomobil-logo-white.png`,
 *     subtle drop shadow, zero box/border) animated in the top-left corner of both 16:9 & 9:16.
 *   - Studio-clean, natural, stable human voice (zero synthetic sine drone, subtle human
 *     pitch range -2Hz..+2Hz, 48kHz stereo, gentle broadcast compression + loudnorm).
 *   - Exact word/phrase audio-subtitle sync using `edge-tts --write-subtitles <srt>`.
 *   - Dynamic 5-8s visual pacing: turns > 8.5s automatically split across 2 distinct images.
 *   - Smooth `xfade` cross-dissolve transitions between visual clips + subtle Ken Burns motion.
 *   - TV-range `yuv420p` encoding for maximum YouTube / Instagram / TikTok / browser compatibility.
 *
 * Usage:
 *   node scripts/blog-automation/build-video.mjs --storyboard path/to/storyboard.json
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
function getArg(name) {
  const idx = args.indexOf(name);
  return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : null;
}

const storyboardPath = getArg("--storyboard");
if (!storyboardPath || !fs.existsSync(storyboardPath)) {
  console.error("Usage: node scripts/blog-automation/build-video.mjs --storyboard <file.json>");
  process.exit(1);
}

const storyboard = JSON.parse(fs.readFileSync(storyboardPath, "utf8"));
const rootDir = process.cwd();
const slug = storyboard.slug;
const LOGO_PATH = path.join(rootDir, "public", "images", "lifegomobil-logo-white.png");
const tempDir = path.join(rootDir, "data", "blog-automation", "tmp", slug);
const outVideoDir = path.join(rootDir, "public", "videos", "blog");

if (!fs.existsSync(LOGO_PATH)) {
  console.error(`[ERROR] Official site logo not found: ${LOGO_PATH}`);
  process.exit(1);
}

fs.rmSync(tempDir, { recursive: true, force: true });
fs.mkdirSync(tempDir, { recursive: true });
fs.mkdirSync(outVideoDir, { recursive: true });

function run(cmd, cmdArgs, label) {
  const res = spawnSync(cmd, cmdArgs, { encoding: "utf8", windowsHide: true });
  if (res.status !== 0) {
    console.error(`[ERROR] ${label} failed (${cmd}):\n${res.stderr || res.stdout}`);
    process.exit(1);
  }
  return res.stdout;
}

function getDuration(filePath) {
  const out = run(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      filePath,
    ],
    `ffprobe ${path.basename(filePath)}`
  );
  const val = parseFloat(out.trim());
  return Number.isFinite(val) && val > 0 ? val : 5.0;
}

/**
 * Resolve clean unstamped original image path first so videos never double-logo.
 */
function resolveCleanImage(relOrAbs) {
  const abs = path.isAbsolute(relOrAbs) ? relOrAbs : path.join(rootDir, relOrAbs);
  const relFromBlog = path.relative(path.join(rootDir, "public", "images", "blog"), abs);
  if (relFromBlog && !relFromBlog.startsWith("..") && !path.isAbsolute(relFromBlog)) {
    const cleanOrig = path.join(rootDir, "data", "blog-automation", "originals", relFromBlog);
    if (fs.existsSync(cleanOrig)) return cleanOrig;
  }
  return abs;
}

function assTime(seconds) {
  const s = Math.max(0, seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  const cs = Math.floor((s - Math.floor(s)) * 100);
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

function hexToAss(hex, alphaHex = "00") {
  const clean = hex.replace("#", "");
  const r = clean.slice(0, 2);
  const g = clean.slice(2, 4);
  const b = clean.slice(4, 6);
  return `&H${alphaHex}${b}${g}${r}`.toUpperCase();
}

function escapeAss(text) {
  return text
    .replace(/\\/g, "")
    .replace(/\{/g, "(")
    .replace(/\}/g, ")")
    .replace(/\r?\n/g, " ")
    .trim();
}

function escapeFilterPath(filePath) {
  return filePath
    .replace(/\\/g, "/")
    .replace(/:/g, "\\:")
    .replace(/'/g, "\\'");
}

/**
 * Parse SRT timestamp HH:MM:SS,mmm into seconds
 */
function parseSrtTime(tc) {
  const m = tc.trim().match(/^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
}

/**
 * Parse SRT file produced by `edge-tts --write-subtitles` into word/phrase cues
 */
function parseSrtCues(srtPath) {
  if (!fs.existsSync(srtPath)) return [];
  const raw = fs.readFileSync(srtPath, "utf8").replace(/\r\n/g, "\n").trim();
  if (!raw) return [];
  const blocks = raw.split(/\n{2,}/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const timeLineIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeLineIdx < 0) continue;
    const [startStr, endStr] = lines[timeLineIdx].split("-->").map((s) => s.trim());
    const text = lines.slice(timeLineIdx + 1).join(" ").trim();
    if (!text) continue;
    const start = parseSrtTime(startStr);
    const end = parseSrtTime(endStr);
    if (end > start) cues.push({ start, end, text });
  }
  return cues;
}

/**
 * Group fine-grained edge-tts SRT cues into natural readable subtitle phrases
 * while preserving exact millisecond start/end sync from the audio stream.
 */
function groupCues(rawCues, maxChars) {
  if (rawCues.length === 0) return [];
  const grouped = [];
  let current = null;
  for (const cue of rawCues) {
    if (!current) {
      current = { start: cue.start, end: cue.end, text: cue.text };
      continue;
    }
    const gap = cue.start - current.end;
    const combinedLen = `${current.text} ${cue.text}`.length;
    const endsSentence = /[.?!:]$/.test(current.text);
    if (combinedLen <= maxChars && gap < 0.45 && !endsSentence) {
      current.text = `${current.text} ${cue.text}`;
      current.end = cue.end;
    } else {
      grouped.push(current);
      current = { start: cue.start, end: cue.end, text: cue.text };
    }
  }
  if (current) grouped.push(current);
  return grouped;
}

function fallbackChunks(text, audioDuration, maxChars) {
  const words = text.trim().split(/\s+/);
  const chunks = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if (`${cur} ${w}`.length <= maxChars) cur = `${cur} ${w}`;
    else {
      chunks.push(cur);
      cur = w;
    }
  }
  if (cur) chunks.push(cur);
  const totalChars = chunks.reduce((a, c) => a + c.length, 0) || 1;
  let cursor = 0.04;
  const span = Math.max(0.4, audioDuration - 0.14);
  return chunks.map((c) => {
    const dur = span * (c.length / totalChars);
    const out = { start: cursor, end: cursor + dur, text: c };
    cursor += dur;
    return out;
  });
}

function getZoomPanFilter(motion, frames, width, height) {
  const upW = Math.round(width * 1.12);
  const upH = Math.round(height * 1.12);
  const d = Math.max(1, frames);

  let zExpr = `min(1.0+0.07*on/${d},1.07)`;
  let xExpr = `iw/2-(iw/zoom/2)`;
  let yExpr = `ih/2-(ih/zoom/2)`;

  if (motion === "zoom-out") {
    zExpr = `max(1.07-0.07*on/${d},1.0)`;
  } else if (motion === "pan-left") {
    zExpr = `1.06`;
    xExpr = `(iw-iw/zoom)*(1-on/${d})`;
  } else if (motion === "pan-right") {
    zExpr = `1.06`;
    xExpr = `(iw-iw/zoom)*(on/${d})`;
  } else if (motion === "zoom-in-top") {
    zExpr = `min(1.0+0.07*on/${d},1.07)`;
    yExpr = `(ih-ih/zoom)*0.28`;
  }

  return (
    `scale=${upW}:${upH}:force_original_aspect_ratio=increase,` +
    `crop=${upW}:${upH},` +
    `zoompan=z='${zExpr}':x='${xExpr}':y='${yExpr}':d=${d}:s=${width}x${height}:fps=30,` +
    `format=yuv420p`
  );
}

/**
 * Normalize speaker voice settings to natural, stable human ranges
 */
function normalizeSpeakerVoice(sp) {
  const rawPitch = parseInt(String(sp.pitch || "0").replace(/[^0-9-]/g, ""), 10);
  const safePitch = Number.isFinite(rawPitch) ? Math.max(-2, Math.min(2, rawPitch)) : 0;
  const pitchStr = `${safePitch >= 0 ? "+" : ""}${safePitch}Hz`;

  const rawRate = parseInt(String(sp.rate || "0").replace(/[^0-9-]/g, ""), 10);
  const safeRate = Number.isFinite(rawRate) ? Math.max(-2, Math.min(4, rawRate)) : 0;
  const rateStr = `${safeRate >= 0 ? "+" : ""}${safeRate}%`;

  return { pitchStr, rateStr };
}

function generateSpeakerAudio(scene, speaker, idx) {
  const rawMp3 = path.join(tempDir, `scene_${String(idx).padStart(2, "0")}_raw.mp3`);
  const rawSrt = path.join(tempDir, `scene_${String(idx).padStart(2, "0")}.srt`);
  const procWav = path.join(tempDir, `scene_${String(idx).padStart(2, "0")}.wav`);
  const { pitchStr, rateStr } = normalizeSpeakerVoice(speaker);

  const ttsArgs = [
    "--voice",
    speaker.voice,
    `--rate=${rateStr}`,
    `--pitch=${pitchStr}`,
    "--text",
    scene.text,
    "--write-media",
    rawMp3,
    "--write-subtitles",
    rawSrt,
  ];
  run("edge-tts", ttsArgs, `edge-tts scene ${idx + 1} (${speaker.name})`);

  // Clean broadcast human voice chain — NO synthetic hum/drone, NO metallic pitch shift
  const af = [
    "highpass=f=80",
    "lowpass=f=13500",
    speaker.eqFilter || "equalizer=f=3000:t=q:w=1.2:g=1.2",
    "acompressor=threshold=-18dB:ratio=2.5:attack=15:release=120:makeup=2",
    "apad=pad_dur=0.22",
    "aresample=48000",
  ].join(",");

  run(
    "ffmpeg",
    ["-y", "-i", rawMp3, "-af", af, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", procWav],
    `audio polish scene ${idx + 1}`
  );

  const audioDuration = getDuration(procWav);
  const srtCues = parseSrtCues(rawSrt);
  return { procWav, audioDuration, srtCues };
}

/**
 * Expand spoken scenes into visual clips where NO clip stays static longer than ~8.5 seconds.
 * When a spoken turn > 8.5s, split it smoothly across 2 distinct images so visuals change every 5-8s.
 */
function buildVisualClips(scenesMeta, imagePool, xfadeDur) {
  const motions = ["zoom-in", "pan-right", "zoom-out", "pan-left", "zoom-in-top"];
  const clips = [];

  for (let i = 0; i < scenesMeta.length; i++) {
    const s = scenesMeta[i];
    const mainImg = resolveCleanImage(s.image);
    if (s.clipDuration > 8.5) {
      const firstDur = s.clipDuration * 0.5;
      const secondDur = s.clipDuration - firstDur;
      // Pick a distinct second image from pool or next scene
      const poolIdx = imagePool.findIndex((p) => p === mainImg);
      const nextImg =
        s.altImage
          ? resolveCleanImage(s.altImage)
          : imagePool.length > 1
            ? imagePool[(Math.max(0, poolIdx) + 1) % imagePool.length]
            : mainImg;

      clips.push({
        image: mainImg,
        motion: s.motion || motions[(i * 2) % motions.length],
        duration: firstDur,
        sceneIdx: i,
      });
      clips.push({
        image: nextImg,
        motion: motions[(i * 2 + 1) % motions.length],
        duration: secondDur,
        sceneIdx: i,
      });
    } else {
      clips.push({
        image: mainImg,
        motion: s.motion || motions[i % motions.length],
        duration: s.clipDuration,
        sceneIdx: i,
      });
    }
  }

  // Add cross-dissolve tail overlap so xfade keeps exact audio timeline alignment
  for (let i = 0; i < clips.length; i++) {
    clips[i].renderDuration =
      i < clips.length - 1 ? clips[i].duration + xfadeDur : clips[i].duration;
  }
  return clips;
}

function writeAssFile({ filePath, width, height, brandTitle, scenesMeta, isVertical }) {
  const fontName = "Segoe UI";
  const fontSizeSub = isVertical ? 44 : 36;
  const fontSizeSpeaker = isVertical ? 30 : 25;
  const subMarginV = isVertical ? 260 : 66;
  const speakerMarginV = isVertical ? 420 : 186;
  const maxChars = isVertical ? 46 : 74;

  const header = `[Script Info]
Title: ${escapeAss(brandTitle)}
ScriptType: v4.00+
PlayResX: ${width}
PlayResY: ${height}
ScaledBorderAndShadow: yes
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: SpeakerBadge,${fontName},${fontSizeSpeaker},&H00FFFFFF,&H000000FF,&H00061529,&HB40B2545,-1,0,0,0,100,100,0.4,0,3,11,0,1,${isVertical ? 54 : 64},${isVertical ? 54 : 64},${speakerMarginV},1
Style: SubtitleBox,${fontName},${fontSizeSub},&H00FFFFFF,&H000000FF,&H00061529,&HCE061529,0,0,0,0,100,100,0,0,3,13,0,2,${isVertical ? 56 : 110},${isVertical ? 56 : 110},${subMarginV},1
Style: HookTitle,${fontName},${isVertical ? 48 : 42},&H00FFFFFF,&H000000FF,&H00061529,&HA80B2545,-1,0,0,0,100,100,0,0,3,15,0,8,${isVertical ? 56 : 420},${isVertical ? 56 : 120},${isVertical ? 225 : 42},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

  const events = [];
  const totalDur = scenesMeta.reduce((acc, s) => acc + s.clipDuration, 0);

  // Clean opening title hook (positioned right of top-left logo on 16:9, below logo on 9:16)
  events.push(
    `Dialogue: 2,${assTime(0.1)},${assTime(Math.min(4.0, totalDur))},HookTitle,,0,0,0,,{\\fad(250,450)\\3c${hexToAss("#061529", "40")}}${escapeAss(brandTitle)}`
  );

  let cursor = 0;
  for (const s of scenesMeta) {
    const start = cursor;
    const end = cursor + s.clipDuration;
    const badgeColorBg = hexToAss(s.speakerColor || "#00B4D8", "22");

    // Speaker pill badge
    events.push(
      `Dialogue: 2,${assTime(start + 0.05)},${assTime(end - 0.08)},SpeakerBadge,,0,0,0,,{\\fad(150,150)\\3c${badgeColorBg}\\c&H00FFFFFF&}  ${escapeAss(s.speakerName)}  •  ${escapeAss(s.speakerRole)}  `
    );

    // Exact SRT-synced subtitle chunks (falls back to proportional only if SRT is empty)
    const grouped =
      s.srtCues && s.srtCues.length > 0
        ? groupCues(s.srtCues, maxChars)
        : fallbackChunks(s.text, s.audioDuration, maxChars);

    for (let i = 0; i < grouped.length; i++) {
      const cue = grouped[i];
      const cStart = start + Math.max(0, cue.start);
      const nextCueStart = i + 1 < grouped.length ? start + grouped[i + 1].start : end - 0.06;
      const cEnd = Math.min(end - 0.05, Math.max(cStart + 0.25, Math.min(start + cue.end + 0.14, nextCueStart)));
      events.push(
        `Dialogue: 1,${assTime(cStart)},${assTime(cEnd)},SubtitleBox,,0,0,0,,{\\fad(70,70)\\1c&H00FFFFFF&}${escapeAss(cue.text)}`
      );
    }

    cursor = end;
  }

  fs.writeFileSync(filePath, header + events.join("\n") + "\n", "utf8");
}

function concatAudio(wavFiles, outWav) {
  const listPath = path.join(tempDir, `${path.basename(outWav)}.txt`);
  fs.writeFileSync(
    listPath,
    wavFiles.map((p) => `file '${p.replace(/\\/g, "/")}'`).join("\n"),
    "utf8"
  );
  run(
    "ffmpeg",
    ["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", outWav],
    `concat audio ${path.basename(outWav)}`
  );
}

function renderVideoCut({ cutName, width, height, isVertical, scenesMeta, imagePool, masterAudioWav, outFile }) {
  const xfadeDur = 0.35;
  const clips = buildVisualClips(scenesMeta, imagePool, xfadeDur);
  console.log(`\n[Render ${cutName}] ${width}x${height} | ${clips.length} visual cuts -> ${outFile}`);

  const segPaths = [];
  for (let i = 0; i < clips.length; i++) {
    const c = clips[i];
    const frames = Math.max(15, Math.round(c.renderDuration * 30));
    const segFile = path.join(tempDir, `${cutName}_seg_${String(i).padStart(2, "0")}.mp4`);
    if (!fs.existsSync(c.image)) {
      console.error(`[ERROR] Image not found: ${c.image}`);
      process.exit(1);
    }

    const vf = [
      getZoomPanFilter(c.motion, frames, width, height),
      `eq=contrast=1.03:saturation=1.05:brightness=-0.01`,
      `drawbox=x=0:y=${height - (isVertical ? 540 : 240)}:w=${width}:h=${isVertical ? 540 : 240}:color=#061529@0.42:t=fill`,
    ].join(",");

    run(
      "ffmpeg",
      [
        "-y",
        "-loop",
        "1",
        "-i",
        c.image,
        "-vf",
        vf,
        "-t",
        c.renderDuration.toFixed(3),
        "-r",
        "30",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "20",
        "-pix_fmt",
        "yuv420p",
        "-color_range",
        "tv",
        "-an",
        segFile,
      ],
      `${cutName} segment ${i + 1}`
    );
    segPaths.push(segFile);
  }

  // Chain smooth xfade cross-dissolves across all visual clips
  let rawDissolvedMp4 = path.join(tempDir, `${cutName}_xfade.mp4`);
  if (segPaths.length === 1) {
    rawDissolvedMp4 = segPaths[0];
  } else {
    const xfArgs = ["-y"];
    for (const p of segPaths) {
      xfArgs.push("-i", p);
    }
    const xfSteps = [];
    let prevLabel = "[0:v]";
    let offset = 0;
    for (let i = 1; i < segPaths.length; i++) {
      offset += clips[i - 1].duration;
      const outLabel = i === segPaths.length - 1 ? "[vxf]" : `[vx${i}]`;
      xfSteps.push(
        `${prevLabel}[${i}:v]xfade=transition=fade:duration=${xfadeDur.toFixed(2)}:offset=${offset.toFixed(3)}${outLabel}`
      );
      prevLabel = outLabel;
    }
    xfArgs.push(
      "-filter_complex",
      xfSteps.join(";"),
      "-map",
      "[vxf]",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      "-color_range",
      "tv",
      "-an",
      rawDissolvedMp4
    );
    run("ffmpeg", xfArgs, `${cutName} xfade dissolve`);
  }

  // Build exact-synced ASS subtitles
  const assPath = path.join(tempDir, `${cutName}.ass`);
  writeAssFile({
    filePath: assPath,
    width,
    height,
    brandTitle: storyboard.shortTitle || storyboard.title,
    scenesMeta,
    isVertical,
  });

  // Animated pure-white transparent LifeGO mobil logo (ZERO box, ZERO border):
  //   - Cubic ease-out slide-in from left (0.0s - 0.70s)
  //   - Continuous smooth horizontal & vertical floating motion
  const logoW = isVertical ? 360 : 340;
  const baseX = isVertical ? 44 : 42;
  const baseY = isVertical ? 88 : 32;
  const animX = `if(lt(t\\,0.70)\\,${baseX - 380}+380*(1-pow(1-t/0.70\\,3))\\,${baseX}+6*sin(2*PI*t/4.0))`;
  const animY = `${baseY}+7*sin(2*PI*t/2.6)`;

  const filterComplex = [
    `[0:v]subtitles='${escapeFilterPath(assPath)}'[vsub]`,
    `[2:v]scale=${logoW}:-1:flags=lanczos,format=rgba[lg]`,
    `[vsub][lg]overlay=x='${animX}':y='${animY}':format=auto:shortest=1,format=yuv420p[vout]`,
    `[1:a]loudnorm=I=-16:TP=-1.5:LRA=7,aresample=48000,alimiter=limit=0.95[aout]`,
  ].join(";");

  run(
    "ffmpeg",
    [
      "-y",
      "-i",
      rawDissolvedMp4,
      "-i",
      masterAudioWav,
      "-loop",
      "1",
      "-framerate",
      "30",
      "-t",
      scenesMeta.reduce((acc, s) => acc + s.clipDuration, 0).toFixed(3),
      "-i",
      LOGO_PATH,
      "-filter_complex",
      filterComplex,
      "-map",
      "[vout]",
      "-map",
      "[aout]",
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      "28",
      "-maxrate",
      "1600k",
      "-bufsize",
      "3200k",
      "-pix_fmt",
      "yuv420p",
      "-color_range",
      "tv",
      "-c:a",
      "aac",
      "-ar",
      "48000",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      "-shortest",
      outFile,
    ],
    `${cutName} final mux`
  );

  const finalDur = getDuration(outFile);
  const sizeMB = (fs.statSync(outFile).size / (1024 * 1024)).toFixed(2);
  console.log(`[DONE ${cutName}] ${finalDur.toFixed(2)}s | ${sizeMB} MB | ${outFile}`);
  return finalDur;
}

async function main() {
  console.log(`[LifeGO Video Builder v2] Starting: ${storyboard.title}`);
  const speakersById = new Map(storyboard.speakers.map((sp) => [sp.id, sp]));
  const allScenesMeta = [];

  for (let i = 0; i < storyboard.scenes.length; i++) {
    const sc = storyboard.scenes[i];
    const sp = speakersById.get(sc.speakerId);
    if (!sp) {
      console.error(`[ERROR] Unknown speakerId: ${sc.speakerId}`);
      process.exit(1);
    }
    console.log(`  TTS+SRT [${i + 1}/${storyboard.scenes.length}] ${sp.name}: ${sc.text.slice(0, 56)}...`);
    const { procWav, audioDuration, srtCues } = generateSpeakerAudio(sc, sp, i);
    allScenesMeta.push({
      ...sc,
      speakerName: sp.name,
      speakerRole: sp.role,
      speakerColor: sp.color,
      procWav,
      audioDuration,
      srtCues,
      clipDuration: audioDuration,
    });
  }

  // Unique clean image pool for auto-splitting turns > 8.5s
  const imagePool = Array.from(
    new Set(
      (storyboard.imagePool || storyboard.scenes.map((s) => s.image)).map((p) =>
        resolveCleanImage(p)
      )
    )
  ).filter((p) => fs.existsSync(p));

  // 1) Full 16:9 Master
  const fullAudioWav = path.join(tempDir, "full_speech.wav");
  concatAudio(
    allScenesMeta.map((s) => s.procWav),
    fullAudioWav
  );
  const masterOut = path.join(outVideoDir, `${slug}.mp4`);
  const masterDur = renderVideoCut({
    cutName: "master_16x9",
    width: 1920,
    height: 1080,
    isVertical: false,
    scenesMeta: allScenesMeta,
    imagePool,
    masterAudioWav: fullAudioWav,
    outFile: masterOut,
  });

  // 2) Vertical 9:16 Shorts / Reels / TikTok cut (strictly <= 59s)
  const shortsScenes = [];
  let shortsAcc = 0;
  for (const s of allScenesMeta) {
    const preferred = s.includeInShorts !== false;
    if (preferred && shortsAcc + s.clipDuration <= 58.0) {
      shortsScenes.push(s);
      shortsAcc += s.clipDuration;
    }
  }
  if (shortsScenes.length === 0) shortsScenes.push(allScenesMeta[0]);

  const shortsAudioWav = path.join(tempDir, "shorts_speech.wav");
  concatAudio(
    shortsScenes.map((s) => s.procWav),
    shortsAudioWav
  );
  const shortsOut = path.join(outVideoDir, `${slug}-shorts.mp4`);
  const shortsDur = renderVideoCut({
    cutName: "shorts_9x16",
    width: 1080,
    height: 1920,
    isVertical: true,
    scenesMeta: shortsScenes,
    imagePool,
    masterAudioWav: shortsAudioWav,
    outFile: shortsOut,
  });

  const metaOut = path.join(rootDir, "data", "blog-automation", "video-meta", `${slug}.json`);
  fs.mkdirSync(path.dirname(metaOut), { recursive: true });
  fs.writeFileSync(
    metaOut,
    JSON.stringify(
      {
        slug,
        version: 3,
        title: storyboard.title,
        logoOverlay: "/images/lifegomobil-logo-white.png",
        logoStyle: "white-transparent-animated",
        subtitleSync: "edge-tts exact SRT",
        masterPath: `/videos/blog/${slug}.mp4`,
        shortsPath: `/videos/blog/${slug}-shorts.mp4`,
        masterDurationSeconds: Number(masterDur.toFixed(2)),
        shortsDurationSeconds: Number(shortsDur.toFixed(2)),
        speakers: storyboard.speakers.map((s) => `${s.name} (${s.role})`),
        sceneCount: allScenesMeta.length,
        shortsSceneCount: shortsScenes.length,
        transcript: allScenesMeta.map((s) => `${s.speakerName}: ${s.text}`).join("\n"),
      },
      null,
      2
    ),
    "utf8"
  );

  // Extract inspection keyframes
  const previewDir = path.join(rootDir, "data", "blog-automation", "tmp", `${slug}-frames`);
  fs.mkdirSync(previewDir, { recursive: true });
  const t1 = Math.min(2.0, masterDur * 0.08);
  const t2 = masterDur * 0.48;
  const t3 = Math.min(3.5, shortsDur * 0.15);
  run("ffmpeg", ["-y", "-ss", t1.toFixed(2), "-i", masterOut, "-frames:v", "1", path.join(previewDir, "master_1.jpg")], "frame 1");
  run("ffmpeg", ["-y", "-ss", t2.toFixed(2), "-i", masterOut, "-frames:v", "1", path.join(previewDir, "master_2.jpg")], "frame 2");
  run("ffmpeg", ["-y", "-ss", t3.toFixed(2), "-i", shortsOut, "-frames:v", "1", path.join(previewDir, "shorts_1.jpg")], "frame 3");

  console.log(`\n[ALL DONE v3] Metadata saved to ${metaOut}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
