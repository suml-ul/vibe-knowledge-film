import React from "react";
import { useCurrentFrame, interpolate, random, Img, staticFile, Easing } from "remotion";
import { C, FONT_SANS } from "./theme";

// 程序化粒子场：漂浮光点 + 缓慢连线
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
        const alpha = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.08 + p.tw));
        return (
          <circle key={i} cx={x} cy={y} r={p.s} fill={color} opacity={alpha} />
        );
      })}
      {pts.slice(0, Math.floor(count / 2)).map((p, i) => {
        const q = pts[(i + 3) % count];
        const x1 = (p.x + p.vx * frame * speed + 1920) % 1920;
        const y1 = (p.y + p.vy * frame * speed + 1080) % 1080;
        const x2 = (q.x + q.vx * frame * speed + 1920) % 1920;
        const y2 = (q.y + q.vy * frame * speed + 1080) % 1080;
        const d = Math.hypot(x1 - x2, y1 - y2);
        if (d > 260) return null;
        return (
          <line
            key={"l" + i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={0.6}
            opacity={0.12 * (1 - d / 260)}
          />
        );
      })}
    </svg>
  );
};

// 呼吸渐变光晕背景
export const AuroraBg: React.FC<{
  colors?: string[];
  intensity?: number;
}> = ({ colors = [C.violet, C.cyan], intensity = 0.35 }) => {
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
  const v = interpolate(frame, [0, 45], [from, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <span style={style}>{v.toFixed(decimals)}</span>;
};

/* ---------- 实拍照片 Ken Burns 运镜（宣传片影像层） ---------- */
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
  const scale = interpolate(frame, [0, 180], zoomDir === "in" ? [1.05, 1.18] : [1.18, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const x = panX * interpolate(frame, [0, 180], [0, 1], {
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
          filter: saturate ? "saturate(1.18) contrast(1.06) brightness(0.92)" : "none",
        }}
      />
      {/* 压暗渐变，保证文字可读 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, rgba(3,6,15,${dim + 0.15}) 0%, rgba(3,6,15,${dim * 0.35}) 45%, rgba(3,6,15,${dim + 0.2}) 100%)`,
        }}
      />
    </div>
  );
};

/* 照片字幕角标 */
export const PhotoChip: React.FC<{
  text: string;
  color?: string;
  delay?: number;
}> = ({ text, color = C.cyan, delay = 12 }) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        bottom: 150,
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          width: 6,
          height: 44,
          borderRadius: 3,
          background: color,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
      <div
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 700,
          fontSize: 28,
          color: C.white,
          letterSpacing: 4,
          background: "rgba(3,6,15,0.62)",
          padding: "12px 28px",
          borderRadius: 10,
          border: `1px solid ${color}55`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
