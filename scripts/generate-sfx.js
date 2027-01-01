// 生成音效 WAV（44100Hz 16bit 单声道）— 纯 JS 合成，无外部依赖
const fs = require('fs');
const path = require('path');
const SR = 44100;

function writeWav(file, samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    let v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
  console.log('wrote', file, (n / SR).toFixed(2) + 's');
}

function dur(sec) { return Math.floor(SR * sec); }

// ---- whoosh: 噪声 + 共振滤波扫频 + 包络 ----
function whoosh(durSec = 0.7, f0 = 300, f1 = 2200, amp = 0.85) {
  const n = dur(durSec);
  const out = new Float64Array(n);
  let lp = 0, bp = 0, lp2 = 0;
  let seed = 12345;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const fc = f0 * Math.pow(f1 / f0, t);
    const fCoef = 2 * Math.sin(Math.PI * Math.min(0.45, fc / SR));
    const noise = rnd();
    lp += fCoef * (noise - lp); lp2 += fCoef * (lp - lp2);
    bp = lp - lp2;
    const env = Math.sin(Math.PI * t) * Math.pow(t, 1.6);
    out[i] = bp * 2.2 * env * amp;
  }
  return out;
}

// ---- impact: 低频正弦衰减 + 噪声瞬态 ----
function impact(durSec = 1.2, f = 62, amp = 0.95) {
  const n = dur(durSec);
  const out = new Float64Array(n);
  let seed = 999;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 6.5);
    const sub = Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(2 * Math.PI * f * 1.5 * t);
    const click = i < SR * 0.02 ? rnd() * 0.5 * (1 - i / (SR * 0.02)) : 0;
    out[i] = (sub * env * 0.8 + click) * amp;
  }
  return out;
}

// ---- tick: 短促清脆 blip ----
function tick(f = 1320, durSec = 0.09, amp = 0.5) {
  const n = dur(durSec);
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 45);
    out[i] = Math.sin(2 * Math.PI * f * t) * env * amp;
  }
  return out;
}

// ---- riser: 上升扫频（用于爆点前蓄力）----
function riser(durSec = 1.8, f0 = 180, f1 = 980, amp = 0.7) {
  const n = dur(durSec);
  const out = new Float64Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const f = f0 * Math.pow(f1 / f0, t);
    phase += 2 * Math.PI * f / SR;
    const env = t * t * amp * 0.9;
    out[i] = Math.sin(phase) * env + Math.sin(phase * 2) * env * 0.3;
  }
  return out;
}

// ---- shimmer: 高频和弦闪烁（数字计数时）----
function shimmer(durSec = 0.5, amp = 0.35) {
  const n = dur(durSec);
  const out = new Float64Array(n);
  const freqs = [1567, 2093, 2637];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.sin(Math.PI * i / n) * amp;
    let s = 0;
    freqs.forEach((f, k) => { s += Math.sin(2 * Math.PI * f * t + k) * (0.6 - k * 0.15); });
    out[i] = s * env;
  }
  return out;
}

const outDir = path.join(__dirname, '..', 'public', 'sfx');
fs.mkdirSync(outDir, { recursive: true });
writeWav(path.join(outDir, 'whoosh.wav'), whoosh());
writeWav(path.join(outDir, 'impact.wav'), impact());
writeWav(path.join(outDir, 'tick.wav'), tick());
writeWav(path.join(outDir, 'riser.wav'), riser());
writeWav(path.join(outDir, 'shimmer.wav'), shimmer());
console.log('done');
