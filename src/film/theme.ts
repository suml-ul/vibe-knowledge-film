import { loadFont } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadSerif } from "@remotion/google-fonts/NotoSerifSC";

const sans = loadFont("normal", { weights: ["400", "700"], subsets: [] });
const serif = loadSerif("normal", { weights: ["600", "900"], subsets: [] });

export const FONT_SANS = sans.fontFamily + ", 'Microsoft YaHei', sans-serif";
export const FONT_SERIF = serif.fontFamily + ", 'Microsoft YaHei', serif";

export const C = {
  bg: "#05060f",
  bg2: "#0a0d1f",
  cyan: "#22d3ee",
  violet: "#8b5cf6",
  amber: "#f59e0b",
  gold: "#fbbf24",
  red: "#ef4444",
  green: "#34d399",
  pink: "#f472b6",
  white: "#f8fafc",
  dim: "rgba(248,250,252,0.55)",
  faint: "rgba(248,250,252,0.12)",
};

// 通用：绝对定位容器
export const abs = (x: number, y: number): React.CSSProperties => ({
  position: "absolute",
  left: x,
  top: y,
});

export const fill: React.CSSProperties = {
  position: "absolute",
  inset: 0,
};

// 幕间大标题通用样式
export const headline = (size = 88): React.CSSProperties => ({
  fontFamily: FONT_SERIF,
  fontWeight: 900,
  fontSize: size,
  color: C.white,
  letterSpacing: 6,
  textShadow: "0 8px 40px rgba(0,0,0,0.5)",
  margin: 0,
  lineHeight: 1.15,
});

export const subLine = (size = 26): React.CSSProperties => ({
  fontFamily: FONT_SANS,
  fontWeight: 400,
  fontSize: size,
  color: C.dim,
  letterSpacing: 3,
  margin: 0,
});

// 场景内左上小标签
export const tagStyle = (accent: string): React.CSSProperties => ({
  fontFamily: FONT_SANS,
  fontWeight: 700,
  fontSize: 22,
  color: accent,
  letterSpacing: 8,
  border: `1px solid ${accent}55`,
  padding: "8px 22px",
  borderRadius: 999,
  display: "inline-block",
});
