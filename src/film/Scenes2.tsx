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
import { C, FONT_SERIF, FONT_SANS, FONT_HAND, headline, subLine, tagStyle, handNote } from "./theme";
import { ParticleField, AuroraBg, Counter, KenBurnsPhoto, PhotoChip, Seal } from "./visuals";

/* ============ S6 棋道（loop2 静场起 · 落子踩拍） 1198-1445 ============ */
export const Chess: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { n: 5, label: "亚洲锦标赛", unit: "金牌", color: C.gold },
    { n: 13, label: "全国青少年赛", unit: "金牌", color: C.amber },
    { n: 2, label: "世界青少赛", unit: "银牌", color: "#c9b48a" },
    { n: 4, label: "世界青少赛", unit: "铜牌", color: "#b0713d" },
  ];

  // 棋盘 8x8
  const cells = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) cells.push({ r, c });

  // 走子动画（v4 提速：0.9s 一步连走 4 步，同一颗子连续行棋）
  const moves = [
    { from: [1, 2], to: [3, 4], t0: 24, t1: 52 },
    { from: [3, 4], to: [5, 6], t0: 51, t1: 79 },
    { from: [5, 6], to: [3, 2], t0: 78, t1: 106 },
    { from: [3, 2], to: [4, 3], t0: 105, t1: 133 },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#241a10 0%,#2e2014 100%)" }}>
      <AuroraBg colors={["#6b4a1e", "#4a3213"]} intensity={0.3} />
      <ParticleField count={40} color={C.amber} seed="ch" speed={0.7} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.amber)}>棋道</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          黑白之间，<span style={{ color: C.amber }}>步步为赢</span>
        </h1>
        <div style={{ ...subLine(26), marginTop: 20 }}>
          2018 年起 · 江苏省国际跳棋队六方联办入驻
        </div>
      </div>

      {/* 棋盘 */}
      {(() => {
        const S = 62;
        const bx = 200;
        const by = 420;
        const boardS = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 200 } });
        const activeMoves = moves.filter((m) => frame >= m.t0);
        const lastMove = activeMoves[activeMoves.length - 1];
        let piecePos: [number, number] | null = null;
        if (lastMove) {
          const t = Math.min(1, (frame - lastMove.t0) / (lastMove.t1 - lastMove.t0));
          const e = Easing.inOut(Easing.cubic)(t);
          piecePos = [
            lastMove.from[0] + (lastMove.to[0] - lastMove.from[0]) * e,
            lastMove.from[1] + (lastMove.to[1] - lastMove.from[1]) * e,
          ];
        }
        return (
          <svg
            width={1920}
            height={1080}
            style={{
              position: "absolute",
              inset: 0,
              opacity: boardS,
              transform: `translateY(${(1 - boardS) * 50}px)`,
            }}
          >
            {cells.map(({ r, c }, i) => {
              const pop = spring({
                frame: frame - 8 - (r * 8 + c) * 0.9,
                fps,
                config: { damping: 15, stiffness: 220 },
              });
              return (
                <rect
                  key={i}
                  x={bx + c * S}
                  y={by + r * S}
                  width={S}
                  height={S}
                  fill={(r + c) % 2 === 0 ? "rgba(224,164,88,0.12)" : "rgba(46,30,18,0.7)"}
                  stroke="rgba(224,164,88,0.24)"
                  strokeWidth={1}
                  opacity={pop}
                />
              );
            })}
            {/* 固定棋子 */}
            {[
              [1, 2], [2, 5], [5, 1], [6, 5],
            ].map(([r, c], i) => {
              if (lastMove && frame >= lastMove.t1 && i === 0 && lastMove.from[0] === 1) return null;
              return (
                <circle
                  key={"p" + i}
                  cx={bx + c * S + S / 2}
                  cy={by + r * S + S / 2}
                  r={S * 0.36}
                  fill={r < 4 ? C.paper : C.ink}
                  stroke="rgba(243,233,215,0.5)"
                  strokeWidth={2}
                  opacity={spring({ frame: frame - 30 + i * 8, fps, config: { damping: 12, stiffness: 200 } })}
                />
              );
            })}
            {/* 移动中的棋子 + 拖尾 */}
            {piecePos && lastMove && (
              <g>
                {[0.25, 0.5, 0.75].map((back, k) => {
                  const t = Math.max(0, Math.min(1, (frame - back * 5 - lastMove.t0) / (lastMove.t1 - lastMove.t0)));
                  const e = Easing.inOut(Easing.cubic)(t);
                  return (
                    <circle
                      key={k}
                      cx={bx + (lastMove.from[1] + (lastMove.to[1] - lastMove.from[1]) * e) * S + S / 2}
                      cy={by + (lastMove.from[0] + (lastMove.to[0] - lastMove.from[0]) * e) * S + S / 2}
                      r={S * 0.36 * (1 - k * 0.2)}
                      fill={C.paper}
                      opacity={0.25 - k * 0.06}
                    />
                  );
                })}
              </g>
            )}
          </svg>
        );
      })()}

      {/* 战绩卡（快速侧入） */}
      <div
        style={{
          position: "absolute",
          right: 170,
          top: 400,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {stats.map((s, i) => {
          const sp = spring({ frame: frame - 48 - i * 10, fps, config: { damping: 13, stiffness: 210, mass: 0.7 } });
          return (
            <div
              key={i}
              style={{
                width: 520,
                padding: "22px 36px",
                borderRadius: 16,
                background: "rgba(243,233,215,0.05)",
                border: `1px solid ${s.color}55`,
                display: "flex",
                alignItems: "baseline",
                gap: 20,
                opacity: sp,
                transform: `translateX(${(1 - sp) * 60}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontWeight: 900,
                  fontSize: 76,
                  color: s.color,
                  minWidth: 120,
                }}
              >
                <Counter value={s.n} from={Math.floor(s.n * 0.3)} />
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 26, color: C.dim, letterSpacing: 2 }}>
                {s.label} · {s.unit}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============ S7 创客（蓄向 DROP2） 1445-1805 ============ */
export const Maker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 电路节点网络（暖铜色）
  const nodes = new Array(26).fill(0).map((_, i) => ({
    x: 150 + random(`mnx${i}`) * 1620,
    y: 200 + random(`mny${i}`) * 750,
  }));
  const links: Array<[number, number]> = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 300) links.push([i, j]);
    }
  }

  const labels = [
    { t: "央馆 AI 课程", d: "全国规模化应用试点校", x: 200, y: 260, c: C.amber },
    { t: "首届创客大赛", d: "2025 · 全市承办校", x: 1180, y: 220, c: C.violet },
    { t: "99 所学校", d: "700 余名选手同场竞技", x: 620, y: 800, c: C.green },
    { t: "创客教室 · 精工木工坊", d: "三期现代化学习空间", x: 1380, y: 760, c: C.gold },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "#221812" }}>
      <AuroraBg colors={["#8a5a24", "#5a3a16"]} intensity={0.28} />

      {/* 电路网络（v4 提速：rel 0-120 展示即切照片） */}
      <svg
        width={1920}
        height={1080}
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [118, 128], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {links.map(([a, b], i) => {
          const grow = interpolate(frame, [i * 0.7, i * 0.7 + 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const nx = (nodes[a].x + nodes[b].x) / 2;
          const ny = (nodes[a].y + nodes[b].y) / 2;
          return (
            <path
              key={i}
              d={`M ${nodes[a].x} ${nodes[a].y} Q ${nx} ${ny} ${nodes[b].x} ${nodes[b].y}`}
              fill="none"
              stroke="rgba(217,142,74,0.28)"
              strokeWidth={1.4}
              strokeDasharray={800}
              strokeDashoffset={800 * (1 - grow)}
            />
          );
        })}
        {nodes.map((n, i) => {
          const pop = spring({ frame: frame - 6 - i * 2.4, fps, config: { damping: 15, stiffness: 220 } });
          const pulse = 0.6 + 0.4 * Math.sin(frame * 0.09 + i);
          return (
            <g key={i} opacity={pop}>
              <circle cx={n.x} cy={n.y} r={5 + pulse * 2} fill={C.amber} opacity={0.7} />
              <circle cx={n.x} cy={n.y} r={12 + pulse * 6} fill="none" stroke={C.amber} strokeWidth={1} opacity={0.3} />
            </g>
          );
        })}
        {/* 电流脉冲 */}
        {links.slice(0, 24).map(([a, b], i) => {
          const t = ((frame * 1.8 + i * 37) % 110) / 110;
          const x = nodes[a].x + (nodes[b].x - nodes[a].x) * t;
          const y = nodes[a].y + (nodes[b].y - nodes[a].y) * t;
          return <circle key={"z" + i} cx={x} cy={y} r={3} fill={C.paper} opacity={0.8} />;
        })}
      </svg>

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.amber)}>创客</span>
        <h1 style={{ ...headline(96), marginTop: 28, color: C.paper }}>
          把未来<span style={{ color: C.amber }}>造</span>出来
        </h1>
      </div>

      {/* 悬浮标签卡（v4 提速：rel 40-105 快出快收） */}
      {labels.map((l, i) => {
        const s = spring({ frame: frame - 40 - i * 12, fps, config: { damping: 13, stiffness: 210, mass: 0.7 } });
        const float = Math.sin(frame / 30 + i * 1.3) * 8;
        const fade = interpolate(frame, [95, 108], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: l.x,
              top: l.y,
              padding: "20px 32px",
              borderRadius: 14,
              background: "rgba(34,22,14,0.75)",
              border: `1px solid ${l.c}66`,
              opacity: s * fade,
              transform: `translateY(${(1 - s) * 36 + float}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 700,
                fontSize: 30,
                color: l.c,
                letterSpacing: 3,
              }}
            >
              {l.t}
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: C.dim, marginTop: 6 }}>
              {l.d}
            </div>
          </div>
        );
      })}

      {/* 实拍影像段（v4 提速：rel 130/190 快切；尾段 300 起压暗蓄向 DROP2） */}
      <Sequence from={130} durationInFrames={60}>
        <KenBurnsPhoto src="photos/maker-speech.jpg" zoomDir="in" panX={-14} dim={0.4} fadeIn={6} />
        <PhotoChip text="首届校园创客大赛 · 承办校致辞" color={C.violet} delay={10} />
      </Sequence>
      <Sequence from={190} durationInFrames={170}>
        <KenBurnsPhoto src="photos/maker-scene.jpg" zoomDir="out" panX={14} dim={0.4} fadeIn={6} />
        <PhotoChip text="99 所学校 · 700 余名选手同场竞技" color={C.amber} delay={10} />
      </Sequence>
      {/* DROP2 前蓄力压暗（rel 300-352，配合 riser） */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#140c07",
          opacity: interpolate(frame, [300, 352], [0, 0.55], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </div>
  );
};

/* ============ S8 足迹（DROP2 · 数字爆发） 1805-2158 ============ */
export const Numbers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { n: 75, label: "教学班", suffix: "个", color: C.amber },
    { n: 3957, label: "在校学生", suffix: "名", color: C.violet },
    { n: 120, label: "市级以上骨干教师", suffix: "人", color: C.green },
    { n: 28, label: "近三年国家级荣誉", suffix: "项", color: C.gold },
    { n: 378, label: "近三年省级荣誉", suffix: "项", color: C.pink },
  ];
  // pop 帧（v4 提速：密集爆发 rel 0/20/45/75/110）
  const popAt = [0, 20, 45, 75, 110];

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg2 }}>
      <AuroraBg colors={["#7a3a1c", "#5a2a16"]} intensity={0.3} />
      <ParticleField count={46} color={C.pink} seed="nm" speed={0.6} size={2} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.pink)}>足迹</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          数字，是<span style={{ color: C.violet }}>「成」</span>的脚印
        </h1>
      </div>

      <div
        style={{
          position: "absolute",
          top: 370,
          left: 160,
          right: 160,
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        {items.map((it, i) => {
          const s = spring({ frame: frame - popAt[i], fps, config: { damping: 12, stiffness: 230, mass: 0.7 } });
          return (
            <div
              key={i}
              style={{
                width: 515,
                padding: "18px 34px",
                borderRadius: 18,
                background: `linear-gradient(140deg, ${it.color}1e, rgba(243,233,215,0.03))`,
                border: `1px solid ${it.color}55`,
                opacity: s,
                transform: `translateY(${(1 - s) * 44}px) scale(${0.94 + s * 0.06})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span
                  style={{
                    fontFamily: FONT_SERIF,
                    fontWeight: 900,
                    fontSize: 70,
                    color: it.color,
                  }}
                >
                  <Counter value={it.n} />
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 24, color: C.dim }}>
                  {it.suffix}
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 23,
                  color: C.paper,
                  marginTop: 4,
                  letterSpacing: 3,
                }}
              >
                {it.label}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          ...handNote(28, C.dim),
          position: "absolute",
          bottom: 165,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [150, 165], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        教育集团核心校 · 管理互通 · 师资共享 · 研训联动 · 文化共建
      </div>
    </div>
  );
};

/* ============ S9 回答（收束 · 印章落定） 2158-2400 ============ */
export const Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 各场景色点向中心汇聚
  const orbitColors = [C.amber, C.gold, C.green, C.red, C.violet, C.pink];
  const converge = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  const chars = ["今", "日", "何", "成"];
  // 四字帧（踩拍：rel 32/53/88/109 → abs 2190/2211/2246/2267）
  const landAt = [32, 53, 88, 109];
  const fadeAll = interpolate(frame, [182, 216], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg, opacity: 1 }}>
      {/* 汇聚光点 */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {orbitColors.map((col, i) => {
          const ang = (i / orbitColors.length) * Math.PI * 2 + frame * 0.02;
          const r = 520 * (1 - converge) + 170;
          const x = 960 + Math.cos(ang) * r;
          const y = 430 + Math.sin(ang) * r * 0.6;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={6} fill={col} opacity={0.85} />
              <circle cx={x} cy={y} r={16} fill="none" stroke={col} strokeWidth={1} opacity={0.35} />
              <line
                x1={x}
                y1={y}
                x2={960 + Math.cos(ang) * 60}
                y2={430 + Math.sin(ang) * 36}
                stroke={col}
                strokeWidth={0.8}
                opacity={converge * 0.4}
              />
            </g>
          );
        })}
      </svg>

      <div style={{ opacity: fadeAll }}>
        {/* 最终校训（逐字踩拍） */}
        <div style={{ position: "absolute", top: 290, width: "100%", textAlign: "center" }}>
          {chars.map((ch, i) => {
            const s = spring({ frame: frame - landAt[i], fps, config: { damping: 11, stiffness: 180, mass: 0.8 } });
            return (
              <span
                key={i}
                style={{
                  fontFamily: FONT_SERIF,
                  fontWeight: 900,
                  fontSize: 192,
                  display: "inline-block",
                  margin: "0 14px",
                  color: C.paper,
                  transform: `scale(${s}) translateY(${(1 - s) * -36}px)`,
                  opacity: s,
                  textShadow: "0 14px 50px rgba(20,12,6,0.55)",
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <div
          style={{
            ...subLine(30),
            position: "absolute",
            top: 640,
            width: "100%",
            textAlign: "center",
            letterSpacing: 10,
            opacity: interpolate(frame, [115, 128], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          为每个学生的终身发展奠基
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 700,
            fontSize: 24,
            color: C.dim,
            letterSpacing: 12,
            position: "absolute",
            top: 740,
            width: "100%",
            textAlign: "center",
            opacity: interpolate(frame, [132, 145], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          江阴初级中学 · 澄江西路 248 号
        </div>
      </div>

      {/* 朱砂印章：最后一击（rel 157 → abs 2315） */}
      <Seal text="今日何成" size={130} delay={157} x={1410} y={560} rotate={-4} />

      {/* 黑场余问 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: C.bg,
          opacity: interpolate(frame, [190, 216], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontFamily: FONT_HAND,
            fontSize: 38,
            color: C.dim,
            letterSpacing: 10,
            position: "absolute",
            top: 490,
            width: "100%",
            textAlign: "center",
            opacity: interpolate(frame, [200, 218], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          明天，继续回答。
        </div>
      </div>
    </div>
  );
};
