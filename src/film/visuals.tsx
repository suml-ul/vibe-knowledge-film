import React from "react";
import { useCurrentFrame, interpolate, spring, random, Img, staticFile, Easing } from "remotion";
import { C, FONT_SANS, FONT_HAND, FONT_SERIF } from "./theme";

// 程序化粒子场：暖色微尘（粉_m 这类漂浮颗粒，克制、不连线）
export const ParticleField: React.FC<{
  count?: number;
  color?: string;
  seed?: string;
  speed?: number;
  size?: number;
}> = ({ count = 60, color = C.cyan, seed = "p", speed = 1, size = 3 }) => {
  const frame = useCurrentFrame();
  const pts = new Array(count).fill(0).map((_, i) => ({
    x: random(`${seed}x${i}`) * 1920,
    y: random(`${seed}y${i}`) * 1080,
    s: 0.5 + random(`${seed}s${i}`) * size,
    vx: (random(`${seed}vx${i}`) - 0.5) * 0.9 * speed,
    vy: (random(`${seed}vy${i}`) - 0.5) * 0.7 * speed,
    tw: random(`${seed}tw${i}`) * Math.PI * 2,
  }));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {pts.map((p, i) => {
        const x = (p.x + p.vx * frame * speed + 1920) % 1920;
        const y = (p.y + p.vy * frame * speed + 1080) % 1080;
        const alpha = 0.12 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.08 + p.tw));
        return (
          <circle key={i} cx={x} cy={y} r={p.s} fill={color} opacity={alpha} />
        );
      })}
    </svg>
  );
};

// 呼吸渐变光晕背景（暖色：夕照/灯光感）
export const AuroraBg: React.FC<{
  colors?: string[];
  intensity?: number;
}> = ({ colors = [C.amber, C.violet], intensity = 0.3 }) => {
  const frame = useCurrentFrame();
  const a = intensity * (0.75 + 0.25 * Math.sin(frame / 40));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1400,
          height: 1400,
          left: -300 + Math.sin(frame / 90) * 120,
          top: -400,
          background: `radial-gradient(circle, ${colors[0]}${Math.round(a * 255)
            .toString(16)
            .padStart(2, "0")} 0%, transparent 65%)`,
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1300,
          height: 1300,
          right: -250 + Math.cos(frame / 70) * 100,
          bottom: -450,
          background: `radial-gradient(circle, ${colors[1]}${Math.round(a * 200)
            .toString(16)
            .padStart(2, "0")} 0%, transparent 65%)`,
          filter: "blur(40px)",
        }}
      />
    </div>
  );
};

// 数字滚动计数器
export const Counter: React.FC<{
  value: number;
  from?: number;
  decimals?: number;
  style?: React.CSSProperties;
}> = ({ value, from = 0, decimals = 0, style }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [0, 40], [from, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <span style={style}>{v.toFixed(decimals)}</span>;
};

/* ---------- 实拍照片 Ken Burns 运镜（暖胶片调色） ---------- */
export const KenBurnsPhoto: React.FC<{
  src: string;
  zoomDir?: "in" | "out";
  panX?: number;
  opacity?: number;
  dim?: number;
  saturate?: boolean;
  fadeIn?: number;
}> = ({
  src,
  zoomDir = "in",
  panX = 0,
  opacity = 1,
  dim = 0.4,
  saturate = true,
  fadeIn = 8,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 150], zoomDir === "in" ? [1.06, 1.2] : [1.2, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const x = panX * interpolate(frame, [0, 150], [0, 1], {
    extrapolateRight: "extend",
  });
  const fin = interpolate(frame, [0, fadeIn], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: fin * opacity }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateX(${x}px)`,
          filter: saturate
            ? "sepia(0.22) saturate(1.16) contrast(1.05) brightness(0.94)"
            : "none",
        }}
      />
      {/* 暖褐压暗渐变，保证文字可读 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, rgba(26,16,9,${dim + 0.18}) 0%, rgba(26,16,9,${dim * 0.35}) 45%, rgba(26,16,9,${dim + 0.22}) 100%)`,
        }}
      />
    </div>
  );
};

/* 照片手写批注（去模板框：细下划线 + 手写楷体，像导演在现场做的标注） */
export const PhotoChip: React.FC<{
  text: string;
  color?: string;
  delay?: number;
}> = ({ text, color = C.amber, delay = 12 }) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [delay, delay + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 124,
        bottom: 148,
        opacity: s,
        transform: `translateY(${(1 - s) * 20}px) rotate(-1.2deg)`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_HAND,
          fontSize: 36,
          color: C.paper,
          letterSpacing: 5,
          textShadow: "0 2px 14px rgba(20,12,6,0.85)",
          paddingBottom: 8,
          borderBottom: `2px solid ${color}`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* 朱砂印章：盖章动效（scale 1.8→1 快速落下 + 轻微旋转），有人情味的落款 */
export const Seal: React.FC<{
  text: string;
  size?: number;
  delay?: number;
  x?: number;
  y?: number;
  rotate?: number;
}> = ({ text, size = 108, delay = 0, x = 1480, y = 640, rotate = -4 }) => {
  const frame = useCurrentFrame();
  const { fps } = { fps: 30 };
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.6 },
  });
  if (s <= 0) return null;
  const chars = text.split("");
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: 12,
        background: "linear-gradient(150deg, #c65f3e 0%, #a84526 100%)",
        boxShadow: "0 8px 26px rgba(120,40,20,0.5), inset 0 0 0 3px rgba(243,233,215,0.85)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        alignContent: "center",
        opacity: Math.min(1, s),
        transform: `scale(${1.8 - 0.8 * s}) rotate(${rotate + (1 - s) * 6}deg)`,
      }}
    >
      {chars.map((ch, i) => (
        <span
          key={i}
          style={{
            fontFamily: FONT_SERIF,
            fontWeight: 900,
            fontSize: size / (chars.length > 2 ? 2.6 : 2.2),
            color: "#f6efe2",
            lineHeight: 1.05,
            width: chars.length > 2 ? "50%" : "100%",
            textAlign: "center",
          }}
        >
          {ch}
        </span>
      ))}
    </div>
  );
};
