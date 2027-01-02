import { loadFont } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadSerif } from "@remotion/google-fonts/NotoSerifSC";
import { loadFont as loadHand } from "@remotion/google-fonts/MaShanZheng";

const sans = loadFont("normal", { weights: ["400", "700"], subsets: [] });
const serif = loadSerif("normal", { weights: ["600", "900"], subsets: [] });
const hand = loadHand("normal", { weights: ["400"], subsets: [] });

export const FONT_SANS = sans.fontFamily + ", 'Microsoft YaHei', sans-serif";
export const FONT_SERIF = serif.fontFamily + ", 'Microsoft YaHei', serif";
// 手写楷体：批注、角标、印章等有人情味的细节
export const FONT_HAND = hand.fontFamily + ", 'KaiTi', 'STKaiti', serif";

/**
 * 暖色主题：宣纸暖白 × 暖炭底 × 朱砂 × 琥珀 × 苔绿
 * 弃用深蓝科技色系，整体更温暖、自然、有生活感。
 * 键名沿用旧版（cyan/violet 等），值为暖色映射，方便场景无缝切换。
 */
export const C = {
  bg: "#1a1410", // 暖炭（espresso 底色）
  bg2: "#221913", // 暖褐底
  paper: "#f3e9d7", // 宣纸暖白（主文字）
  ink: "#32261c", // 墨色
  cyan: "#d98e4a", // → 琥珀铜（原青色位）
  violet: "#c65f3e", // → 朱砂（原紫色位）
  amber: "#e0a458", // 琥珀
  gold: "#d9a441", // 温金
  red: "#b8442e", // 朱红
  green: "#9aa878", // 苔绿（非蓝调）
  pink: "#cf8f5f", // 陶土玫瑰
  white: "#f6efe2", // 暖白
  dim: "rgba(243,233,215,0.62)",
  faint: "rgba(243,233,215,0.14)",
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

// 幕间大标题通用样式（暖白 + 柔和暖影，不发光）
export const headline = (size = 88): React.CSSProperties => ({
  fontFamily: FONT_SERIF,
  fontWeight: 900,
  fontSize: size,
  color: C.paper,
  letterSpacing: 6,
  textShadow: "0 6px 32px rgba(20,12,6,0.55)",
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

// 场景内左上小标签（暖色细线，去圆角胶囊的模板感）
export const tagStyle = (accent: string): React.CSSProperties => ({
  fontFamily: FONT_SANS,
  fontWeight: 700,
  fontSize: 22,
  color: accent,
  letterSpacing: 8,
  borderBottom: `2px solid ${accent}`,
  paddingBottom: 6,
  display: "inline-block",
});

// 手写批注样式（人情味细节）
export const handNote = (size = 30, color = C.dim): React.CSSProperties => ({
  fontFamily: FONT_HAND,
  fontSize: size,
  color,
  letterSpacing: 4,
});

// 朱砂印章（盖章动效由场景内实现）
export const sealStyle = (size = 96): React.CSSProperties => ({
  width: size,
  height: size,
  background: "linear-gradient(150deg, #c65f3e, #a84526)",
  borderRadius: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 6px 22px rgba(120,40,20,0.45)",
});
