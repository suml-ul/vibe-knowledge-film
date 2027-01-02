import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  Sequence,
} from "remotion";
import { C, FONT_SERIF, FONT_SANS, FONT_HAND, headline, subLine, tagStyle, handNote } from "./theme";
import { ParticleField, AuroraBg, Counter, KenBurnsPhoto, PhotoChip, Seal } from "./visuals";

/* ============ S1 一问（冷开场快问） 0-95，f95 首击切景 ============ */
export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const chars = ["今", "天", "，", "你", "成", "了", "什", "么", "？"];

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg }}>
      <AuroraBg colors={["#5a3218", "#3a2213"]} intensity={0.3} />
      <ParticleField count={55} color={C.amber} seed="op" speed={0.6} />

      {/* 提问大字（快速弹入，4+3i 帧内完成） */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          width: "100%",
          textAlign: "center",
        }}
      >
        {chars.map((ch, i) => {
          const delay = 4 + i * 3;
          const s = spring({
            frame: frame - delay,
            fps: 30,
            config: { damping: 12, stiffness: 220, mass: 0.7 },
          });
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT_SERIF,
                fontWeight: 900,
                fontSize: 132,
                color: C.paper,
                display: "inline-block",
                transform: `scale(${s}) translateY(${(1 - s) * 50}px)`,
                opacity: s,
                marginRight: 14,
                textShadow: "0 10px 44px rgba(20,12,6,0.6)",
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* 287 年回答（rel 52 起） */}
      <div
        style={{
          ...handNote(34, C.dim),
          position: "absolute",
          top: 630,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [50, 62], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        有一所学校，把这个问题
        <span style={{ color: C.amber, fontWeight: 700 }}> 整整问了 287 年</span>
      </div>

      {/* 片名（rel 60 起，f95 首击时切景） */}
      {frame > 58 && (
        <div
          style={{
            position: "absolute",
            bottom: 140,
            width: "100%",
            textAlign: "center",
          }}
        >
          {(() => {
            const s = spring({ frame: frame - 60, fps: 30, config: { damping: 13, stiffness: 200 } });
            return (
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontWeight: 900,
                  fontSize: 56,
                  letterSpacing: 26,
                  color: C.paper,
                  opacity: s,
                  transform: `scale(${0.92 + s * 0.08})`,
                  textShadow: "0 8px 30px rgba(20,12,6,0.55)",
                }}
              >
                江阴初级中学
              </div>
            );
          })()}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 19,
              letterSpacing: 10,
              color: C.dim,
              marginTop: 20,
              opacity: interpolate(frame, [72, 85], [0, 0.9], {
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

/* ============ S2 文脉（时间轴踩拍） 95-479 ============ */
const HISTORY_NODES = [
  { year: "1738", label: "澄江书院", note: "乾隆三年 · 城东栖霞精舍" },
  { year: "1758", label: "暨阳书院", note: "学使李因培题名" },
  { year: "1873", label: "礼延书院", note: "礼祀延陵季子" },
  { year: "1903", label: "改办新学", note: "书院向近代学校转型" },
  { year: "2000", label: "初高中分离", note: "初中部由此形成" },
  { year: "2013", label: "独立建制", note: "市教育局直属公办初中" },
];
// 节点弹入帧（v4 提速：0.6-0.8s 一个，3.7s 铺完 6 节点，不再拖节奏）
const NODE_DELAYS = [0, 20, 40, 62, 86, 110];

export const History: React.FC = () => {
  const frame = useCurrentFrame();
  const lineW = interpolate(frame, [0, 120], [0, 1560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg2 }}>
      {/* 实景底：江阴城市航拍（暖调 Ken Burns） */}
      <KenBurnsPhoto src="photos/city-day.jpg" zoomDir="in" panX={-18} dim={0.72} opacity={0.55} fadeIn={20} />
      <ParticleField count={36} color={C.gold} seed="hi" speed={0.4} size={2} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.gold)}>文脉三百载</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          从书院<span style={{ color: C.gold }}>走</span>来
        </h1>
      </div>

      {/* 主时间轴（节点踩拍弹入） */}
      <div style={{ position: "absolute", top: 480, left: 160, width: 1600 }}>
        <div
          style={{
            height: 3,
            width: lineW,
            background: `linear-gradient(90deg, ${C.gold}, ${C.violet})`,
            boxShadow: `0 2px 14px rgba(217,164,65,0.4)`,
            borderRadius: 2,
          }}
        />
        {/* 光珠沿时间轴往返流动（中段不静止） */}
        <div
          style={{
            position: "absolute",
            top: -4,
            left: 8 + (lineW - 16) * ((frame % 80) / 80),
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: C.paper,
            boxShadow: `0 0 16px ${C.gold}`,
            opacity: frame > 8 ? 0.85 : 0,
          }}
        />
        <div style={{ display: "flex", marginTop: -9 }}>
          {HISTORY_NODES.map((n, i) => {
            const delay = NODE_DELAYS[i];
            const s = spring({
              frame: frame - delay,
              fps: 30,
              config: { damping: 13, stiffness: 200, mass: 0.7 },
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
                    boxShadow: last ? "0 0 22px rgba(198,95,62,0.7)" : "0 0 12px rgba(217,164,65,0.6)",
                    marginLeft: -7,
                  }}
                />
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontWeight: 900,
                    fontSize: 52,
                    color: last ? C.violet : C.paper,
                    marginTop: 26,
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

      {/* 底部手写批注（rel 135 起，紧跟节点铺完） */}
      <div
        style={{
          ...handNote(30, C.dim),
          position: "absolute",
          bottom: 100,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [135, 147], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        澄江书院 → 暨阳书院 → 礼延书院 → 新学 → 初中部 →
        <span style={{ color: C.violet }}> 江阴初级中学</span>
      </div>
    </div>
  );
};

/* ============ S3 校园（双镜头快切 · 蓄力段） 380-607 ============ */
export const Campus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const facts = ["占地约 11.3 万㎡", "建筑面积 6 万㎡", "中西合璧", "泮池 · 文脉公园"];

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg2 }}>
      {/* 镜头一：江南园林 · 兴国塔（rel 0-100） */}
      <Sequence from={0} durationInFrames={100}>
        <KenBurnsPhoto src="photos/garden-pagoda.jpg" zoomDir="in" panX={-24} dim={0.42} fadeIn={8} />
        <PhotoChip text="长江之滨 · 江南园林" color={C.green} delay={14} />
      </Sequence>
      {/* 镜头二：江城暮色航拍（rel 100 起，蓄向 DROP1） */}
      <Sequence from={100} durationInFrames={127}>
        <KenBurnsPhoto src="photos/city-night.jpg" zoomDir="out" panX={18} dim={0.5} fadeIn={8} />
        <PhotoChip text="澄江西路 248 号" color={C.gold} delay={16} />
      </Sequence>

      {/* 文案（快速入） */}
      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.green)}>校园</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          一座会呼吸的<span style={{ color: C.green }}>园林</span>
        </h1>
        <div style={{ display: "flex", gap: 18, marginTop: 34 }}>
          {facts.map((f, i) => {
            const s = spring({ frame: frame - 22 - i * 10, fps, config: { damping: 13, stiffness: 210, mass: 0.7 } });
            return (
              <div
                key={i}
                style={{
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 24,
                  color: C.paper,
                  borderBottom: "2px solid rgba(154,168,120,0.7)",
                  paddingBottom: 8,
                  opacity: s,
                  transform: `translateY(${(1 - s) * 26}px)`,
                  textShadow: "0 2px 12px rgba(20,12,6,0.8)",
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

/* ============ S4 校训（DROP1 · 今日何成砸落） 607-862 ============ */
export const Motto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = ["今", "日", "何", "成"];
  // 四字落地帧（踩拍：abs 607/631/655/686 → rel 0/24/48/79）
  const landAt = [0, 24, 48, 79];
  const cards = [
    { t: "问·辨课堂", d: "以问启学 · 以辨明理" },
    { t: "书院答问", d: "每个班级的问与答文化栏" },
    { t: "合·成课程", d: "无锡市教学成果一等奖" },
    { t: "三学课堂", d: "学思知行的日常实践" },
  ];
  // 卡片入帧（v4 提速：0.47s 一张，快出快收）
  const cardAt = [118, 132, 146, 160];

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg }}>
      <AuroraBg colors={["#6b3a1e", "#8a4a28"]} intensity={0.32} />
      <ParticleField count={60} color={C.violet} seed="mo" speed={0.8} size={2.5} />

      {/* 巨型四字（逐字砸落，落点即重拍） */}
      <div
        style={{
          position: "absolute",
          top: 220,
          width: "100%",
          textAlign: "center",
        }}
      >
        {chars.map((ch, i) => {
          const s = spring({
            frame: frame - landAt[i],
            fps,
            config: { damping: 10, stiffness: 180, mass: 0.8 },
          });
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT_SERIF,
                fontWeight: 900,
                fontSize: 224,
                display: "inline-block",
                margin: "0 18px",
                color: i === 3 ? C.violet : C.paper,
                transform: `scale(${s}) translateY(${(1 - s) * -40}px)`,
                opacity: s,
                textShadow: "0 14px 50px rgba(20,12,6,0.55)",
              }}
            >
              {ch}
            </span>
          );
        })}
        {/* 朱砂印章：四字落定后盖下（rel 95，abs 702） */}
        <Seal text="百年一问" size={104} delay={95} x={1490} y={300} rotate={-5} />
      </div>

      {/* 百年一问注解 */}
      <div
        style={{
          ...subLine(30),
          position: "absolute",
          top: 600,
          width: "100%",
          textAlign: "center",
          letterSpacing: 14,
          opacity: interpolate(frame, [88, 100], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        —— 源自书院时代的「百年一问」
      </div>

      {/* 四卡片（踩拍弹入） */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 160,
          display: "flex",
          gap: 24,
        }}
      >
        {cards.map((c, i) => {
          const s = spring({ frame: frame - cardAt[i], fps, config: { damping: 13, stiffness: 200, mass: 0.7 } });
          return (
            <div
              key={i}
              style={{
                width: 390,
                padding: "24px 30px",
                borderRadius: 16,
                background: "linear-gradient(145deg, rgba(198,95,62,0.14), rgba(224,164,88,0.07))",
                border: "1px solid rgba(198,95,62,0.42)",
                opacity: s,
                transform: `translateY(${(1 - s) * 36}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 30,
                  color: C.amber,
                  letterSpacing: 4,
                }}
              >
                {c.t}
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 20, color: C.dim, marginTop: 10 }}>
                {c.d}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============ S5 渡江（实拍快切 · 踩段落点） 862-1198 ============ */
export const RedBoat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 船的航线：0-98（abs 862-960）走完
  const sailProgress = interpolate(frame, [10, 92], [0, 1], {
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

  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#26100a 0%,#3a170d 60%,#4a1e10 100%)" }}>
      <AuroraBg colors={["#8a3a1e", "#5a2210"]} intensity={0.35} />
      <ParticleField count={32} color={C.gold} seed="rb" speed={0.5} size={2} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.red)}>红色血脉</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          渡江<span style={{ color: C.red }}>第一船</span>中队
        </h1>
      </div>

      {/* 长江波涛 + 船（前段 0-98；尾段 207 起再来一次收束） */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {waves.map((pts, i) => (
          <polyline
            key={i}
            points={pts.join(" ")}
            fill="none"
            stroke={`rgba(198,95,62,${0.5 - i * 0.1})`}
            strokeWidth={2.5}
          />
        ))}
        {/* 航迹 */}
        <path
          d={`M 420 660 Q 960 600 1500 660`}
          fill="none"
          stroke="rgba(217,164,65,0.4)"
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
              <path d="M -46 0 L 46 0 L 30 16 L -30 16 Z" fill="#7a2c14" />
              <rect x={-2} y={-52} width={3.5} height={52} fill="#d1a054" />
              <path d="M 1 -50 Q 34 -30 4 -6 Z" fill="#c65f3e" opacity={0.95} />
              <path d="M -2 -44 Q -30 -24 -3 -6 Z" fill="#a84526" opacity={0.9} />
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

      {/* 实拍影像段（踩段落点快切：98/151/207 → abs 960/1013/1069） */}
      <Sequence from={98} durationInFrames={53}>
        <KenBurnsPhoto src="photos/boat-cross40.jpg" zoomDir="in" panX={-16} dim={0.42} fadeIn={6} />
        <PhotoChip text="40 周年 · 模拟渡江活动" color={C.red} delay={12} />
      </Sequence>
      <Sequence from={151} durationInFrames={56}>
        <KenBurnsPhoto src="photos/boat-flag40.jpg" zoomDir="out" panX={16} dim={0.42} fadeIn={6} />
        <PhotoChip text="第 41 任授旗现场" color={C.gold} delay={12} />
      </Sequence>

      {/* 尾段手写落款（rel 250 起） */}
      <div
        style={{
          ...handNote(40, C.paper),
          position: "absolute",
          bottom: 150,
          right: 170,
          textAlign: "right",
          opacity: interpolate(frame, [250, 268], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          textShadow: "0 2px 16px rgba(20,12,6,0.85)",
        }}
      >
        1984 · 中队诞生
        <div style={{ fontSize: 30, color: C.dim, marginTop: 10 }}>英雄队旗，传到第 41 任</div>
      </div>
    </div>
  );
};
