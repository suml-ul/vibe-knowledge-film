import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  random,
  Sequence,
} from "remotion";
import { C, FONT_SERIF, FONT_SANS, headline, subLine, tagStyle } from "./theme";
import { ParticleField, AuroraBg, Counter, KenBurnsPhoto, PhotoChip } from "./visuals";

/* ============ S1 一问（冷开场） 0-240 ============ */
export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = ["今", "天", "，", "你", "成", "了", "什", "么", "？"];
  const titleIn = 150;

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg }}>
      <AuroraBg colors={["#312e81", "#1e3a8a"]} intensity={0.25} />
      <ParticleField count={80} color={C.cyan} seed="op" speed={0.6} />

      {/* 提问大字 */}
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 0,
          width: "100%",
          textAlign: "center",
        }}
      >
        {chars.map((ch, i) => {
          const delay = 18 + i * 5;
          const s = spring({
            frame: frame - delay,
            fps: 30,
            config: { damping: 12, stiffness: 160 },
          });
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT_SERIF,
                fontWeight: 900,
                fontSize: 130,
                color: C.white,
                display: "inline-block",
                transform: `scale(${s}) translateY(${(1 - s) * 60}px)`,
                opacity: s,
                marginRight: 14,
                textShadow: "0 0 60px rgba(34,211,238,0.35)",
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* 287 年回答 */}
      <div
        style={{
          ...subLine(30),
          position: "absolute",
          top: 620,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [110, 135], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        有一所学校，把这个问题
        <span style={{ color: C.cyan, fontWeight: 700 }}> 整整问了 287 年</span>
      </div>

      {/* 片名 */}
      {frame > titleIn && (
        <div
          style={{
            position: "absolute",
            bottom: 150,
            width: "100%",
            textAlign: "center",
          }}
        >
          {(() => {
            const s = spring({ frame: frame - titleIn, fps: 30, config: { damping: 14 } });
            const glow = 0.5 + 0.5 * Math.sin(frame / 20);
            return (
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontWeight: 900,
                  fontSize: 54,
                  letterSpacing: 26,
                  color: C.white,
                  opacity: s,
                  transform: `scale(${0.9 + s * 0.1})`,
                  textShadow: `0 0 ${30 + glow * 30}px rgba(139,92,246,0.6)`,
                }}
              >
                江阴初级中学
              </div>
            );
          })()}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 20,
              letterSpacing: 10,
              color: C.dim,
              marginTop: 22,
              opacity: interpolate(frame, [titleIn + 15, titleIn + 35], [0, 0.9], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            VIBE 知识大赏 · 校园人文篇
          </div>
        </div>
      )}
    </div>
  );
};

/* ============ S2 文脉（时间轴） 240-600 ============ */
const HISTORY_NODES = [
  { year: "1738", label: "澄江书院", note: "乾隆三年 · 城东栖霞精舍" },
  { year: "1758", label: "暨阳书院", note: "学使李因培题名" },
  { year: "1873", label: "礼延书院", note: "礼祀延陵季子" },
  { year: "1903", label: "改办新学", note: "书院向近代学校转型" },
  { year: "2000", label: "初高中分离", note: "初中部由此形成" },
  { year: "2013", label: "独立建制", note: "市教育局直属公办初中" },
];

export const History: React.FC = () => {
  const frame = useCurrentFrame();
  const lineW = interpolate(frame, [10, 120], [0, 1560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg2 }}>
      {/* 实景底：江阴城市航拍（暗化 Ken Burns） */}
      <KenBurnsPhoto src="photos/city-day.jpg" zoomDir="in" panX={-18} dim={0.72} opacity={0.55} fadeIn={30} />
      <ParticleField count={40} color={C.gold} seed="hi" speed={0.4} size={2} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.gold)}>文脉三百载</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          从书院<span style={{ color: C.gold }}>走</span>来
        </h1>
      </div>

      {/* 主时间轴 */}
      <div style={{ position: "absolute", top: 480, left: 160, width: 1600 }}>
        <div
          style={{
            height: 3,
            width: lineW,
            background: `linear-gradient(90deg, ${C.gold}, ${C.violet})`,
            boxShadow: `0 0 18px ${C.gold}88`,
            borderRadius: 2,
          }}
        />
        <div style={{ display: "flex", marginTop: -9 }}>
          {HISTORY_NODES.map((n, i) => {
            const delay = 22 + i * 30;
            const s = spring({
              frame: frame - delay,
              fps: 30,
              config: { damping: 13, stiffness: 150 },
            });
            const last = i === HISTORY_NODES.length - 1;
            return (
              <div
                key={i}
                style={{
                  width: 1600 / 6,
                  position: "relative",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 40}px)`,
                }}
              >
                <div
                  style={{
                    width: last ? 20 : 14,
                    height: last ? 20 : 14,
                    borderRadius: "50%",
                    background: last ? C.violet : C.gold,
                    boxShadow: `0 0 ${last ? 30 : 14}px ${last ? C.violet : C.gold}`,
                    marginLeft: -7,
                  }}
                />
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontWeight: 900,
                    fontSize: 52,
                    color: last ? C.violet : C.white,
                    marginTop: 26,
                    textShadow: last ? `0 0 30px ${C.violet}` : "none",
                  }}
                >
                  {n.year}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontWeight: 700,
                    fontSize: 28,
                    color: last ? C.violet : C.gold,
                    marginTop: 10,
                    letterSpacing: 3,
                  }}
                >
                  {n.label}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 19,
                    color: C.dim,
                    marginTop: 8,
                    lineHeight: 1.5,
                  }}
                >
                  {n.note}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 底部金句 */}
      <div
        style={{
          ...subLine(24),
          position: "absolute",
          bottom: 100,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [180, 210], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        澄江书院 → 暨阳书院 → 礼延书院 → 新学 → 初中部 →
        <span style={{ color: C.violet, fontWeight: 700 }}> 江阴初级中学</span>
      </div>
    </div>
  );
};

/* ============ S3 校园（实拍影像 · 宣传片段落） 600-840 ============ */
export const Campus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const facts = ["占地约 11.3 万㎡", "建筑面积 6 万㎡", "中西合璧", "泮池 · 文脉公园"];

  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#0a1020 0%,#101830 55%,#1a2540 100%)" }}>
      {/* 主影像：江南园林 · 兴国塔（Ken Burns 推镜） */}
      <KenBurnsPhoto src="photos/garden-pagoda.jpg" zoomDir="in" panX={-24} dim={0.42} fadeIn={10} />
      <ParticleField count={28} color={C.cyan} seed="cp" speed={0.35} size={1.8} />
      <PhotoChip text="长江之滨 · 江南园林" color={C.green} delay={18} />

      {/* 文案 */}
      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.green)}>校园</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          一座会呼吸的<span style={{ color: C.green }}>园林</span>
        </h1>
        <div style={{ display: "flex", gap: 22, marginTop: 36 }}>
          {facts.map((f, i) => {
            const s = spring({ frame: frame - 55 - i * 12, fps, config: { damping: 14 } });
            return (
              <div
                key={i}
                style={{
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 24,
                  color: C.white,
                  border: "1px solid rgba(52,211,153,0.45)",
                  borderRadius: 14,
                  padding: "14px 26px",
                  background: "rgba(6,15,20,0.62)",
                  backdropFilter: "blur(4px)",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 30}px)`,
                }}
              >
                {f}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============ S4 渡江（第一船中队） 840-1140 ============ */
export const RedBoat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 船的航线：随波前进
  const sailProgress = interpolate(frame, [30, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const waves = [0, 1, 2, 3].map((r) => {
    const pts: string[] = [];
    for (let x = -50; x <= 2000; x += 40) {
      const y = 700 + r * 60 + Math.sin(x / 140 + frame * 0.05 + r * 1.7) * 26;
      pts.push(`${x},${y}`);
    }
    return pts;
  });

  const nodes = [
    { year: "1949", label: "渡江第一船", note: "船工王小弟 · 首登南岸" },
    { year: "1984", label: "中队诞生", note: "全国首创英雄中队" },
    { year: "2024", label: "第 41 任", note: "40 周年 · 薪火相传" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#1a0508 0%,#2b0a10 60%,#3d0d14 100%)" }}>
      <AuroraBg colors={["#7f1d1d", "#450a0a"]} intensity={0.4} />
      <ParticleField count={35} color={C.gold} seed="rb" speed={0.5} size={2} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.red)}>红色血脉</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          渡江<span style={{ color: C.red }}>第一船</span>中队
        </h1>
      </div>

      {/* 长江波涛 + 船 */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {waves.map((pts, i) => (
          <polyline
            key={i}
            points={pts.join(" ")}
            fill="none"
            stroke={`rgba(239,68,68,${0.5 - i * 0.1})`}
            strokeWidth={2.5}
          />
        ))}
        {/* 航迹 */}
        <path
          d={`M 420 ${660 - sailProgress * 0} Q 960 600 1500 ${660}`}
          fill="none"
          stroke="rgba(251,191,36,0.4)"
          strokeWidth={2}
          strokeDasharray="10 12"
        />
        {/* 船（帆） */}
        {(() => {
          const t = sailProgress;
          const bx = 420 + 1080 * t;
          const by = 656 - Math.sin(Math.PI * t) * 24 + Math.sin(frame * 0.1) * 5;
          return (
            <g transform={`translate(${bx},${by}) rotate(${-6 + Math.sin(frame * 0.08) * 3})`}>
              <path d="M -46 0 L 46 0 L 30 16 L -30 16 Z" fill="#7f1d1d" />
              <rect x={-2} y={-52} width={3.5} height={52} fill="#d1a054" />
              <path d="M 1 -50 Q 34 -30 4 -6 Z" fill="#ef4444" opacity={0.95} />
              <path d="M -2 -44 Q -30 -24 -3 -6 Z" fill="#b91c1c" opacity={0.9} />
              {/* 旗帜 */}
              <path d="M 1 -52 L 1 -70 L 26 -61 L 1 -52" fill={C.gold} />
            </g>
          );
        })()}
        {/* 星辰轨迹 */}
        {new Array(14).fill(0).map((_, i) => {
          const t = i / 14;
          const x = 420 + 1080 * t;
          const y = 656 - Math.sin(Math.PI * t) * 24 - 80 - Math.sin(t * Math.PI) * 30;
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(frame * 0.07 + i));
          return (
            <circle key={i} cx={x} cy={y} r={3.2} fill={C.gold} opacity={tw * sailProgress} />
          );
        })}
      </svg>

      {/* 三节点卡片（前段展示，照片段淡出） */}
      <div
        style={{
          position: "absolute",
          bottom: 130,
          left: 160,
          display: "flex",
          gap: 40,
          opacity: interpolate(frame, [135, 152], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transition: "none",
        }}
      >
        {nodes.map((n, i) => {
          const s = spring({ frame: frame - 60 - i * 26, fps, config: { damping: 14 } });
          return (
            <div
              key={i}
              style={{
                width: 460,
                padding: "26px 34px",
                borderRadius: 20,
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.4)",
                opacity: s,
                transform: `translateY(${(1 - s) * 44}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_SERIF, fontWeight: 900, fontSize: 44, color: C.gold }}>
                {n.year}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 27,
                  color: C.white,
                  marginTop: 10,
                  letterSpacing: 2,
                }}
              >
                {n.label}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 20, color: C.dim, marginTop: 6 }}>
                {n.note}
              </div>
            </div>
          );
        })}
      </div>

      {/* 实拍影像段：40 周年模拟渡江 + 授旗现场 */}
      <Sequence from={150} durationInFrames={75}>
        <KenBurnsPhoto src="photos/boat-cross40.jpg" zoomDir="in" panX={-16} dim={0.42} fadeIn={8} />
        <PhotoChip text="「渡江第一船中队」创建 40 周年 · 模拟渡江活动" color={C.red} delay={14} />
      </Sequence>
      <Sequence from={225} durationInFrames={75}>
        <KenBurnsPhoto src="photos/boat-flag40.jpg" zoomDir="out" panX={16} dim={0.42} fadeIn={8} />
        <PhotoChip text="第 41 任「渡江第一船中队」授旗现场" color={C.gold} delay={14} />
      </Sequence>
    </div>
  );
};
