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

/* ============ S5 校训（今日何成） 1140-1380 ============ */
export const Motto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = ["今", "日", "何", "成"];
  const cards = [
    { t: "问·辨课堂", d: "以问启学 · 以辨明理" },
    { t: "书院答问", d: "每个班级的问与答文化栏" },
    { t: "合·成课程", d: "无锡市教学成果一等奖" },
    { t: "三学课堂", d: "学思知行的日常实践" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg }}>
      <AuroraBg colors={["#4c1d95", "#0e7490"]} intensity={0.4} />
      <ParticleField count={70} color={C.violet} seed="mo" speed={0.8} size={2.5} />

      {/* 巨型四字 */}
      <div
        style={{
          position: "absolute",
          top: 240,
          width: "100%",
          textAlign: "center",
        }}
      >
        {chars.map((ch, i) => {
          const s = spring({
            frame: frame - 8 - i * 14,
            fps,
            config: { damping: 10, stiffness: 130, mass: 0.9 },
          });
          const glow = 0.4 + 0.6 * Math.abs(Math.sin(frame / 22 + i));
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT_SERIF,
                fontWeight: 900,
                fontSize: 220,
                display: "inline-block",
                margin: "0 18px",
                color: i === 3 ? C.violet : C.white,
                transform: `scale(${s}) rotate(${(1 - s) * 8}deg)`,
                opacity: s,
                textShadow: `0 0 ${40 + glow * 50}px ${
                  i === 3 ? "rgba(139,92,246,0.7)" : "rgba(255,255,255,0.25)"
                }`,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* 百年一问 */}
      <div
        style={{
          ...subLine(30),
          position: "absolute",
          top: 610,
          width: "100%",
          textAlign: "center",
          letterSpacing: 14,
          opacity: interpolate(frame, [70, 95], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        —— 源自书院时代的「百年一问」
      </div>

      {/* 四卡片 */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 160,
          display: "flex",
          gap: 24,
        }}
      >
        {cards.map((c, i) => {
          const s = spring({ frame: frame - 85 - i * 14, fps, config: { damping: 14 } });
          return (
            <div
              key={i}
              style={{
                width: 390,
                padding: "24px 30px",
                borderRadius: 18,
                background: "linear-gradient(145deg, rgba(139,92,246,0.14), rgba(34,211,238,0.08))",
                border: "1px solid rgba(139,92,246,0.4)",
                opacity: s,
                transform: `translateY(${(1 - s) * 40}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 30,
                  color: C.cyan,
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

/* ============ S6 棋道（国际跳棋） 1380-1620 ============ */
export const Chess: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { n: 5, label: "亚洲锦标赛", unit: "金牌", color: C.gold },
    { n: 13, label: "全国青少年赛", unit: "金牌", color: C.cyan },
    { n: 2, label: "世界青少赛", unit: "银牌", color: "#c0c8d8" },
    { n: 4, label: "世界青少赛", unit: "铜牌", color: "#cd7f32" },
  ];

  // 棋盘 8x8
  const cells = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) cells.push({ r, c });

  // 走子动画：2 枚棋子沿路径跳动
  const moves = [
    { from: [1, 2], to: [3, 4], t0: 40, t1: 75 },
    { from: [6, 5], to: [4, 3], t0: 85, t1: 120 },
    { from: [3, 4], to: [5, 6], t0: 130, t1: 165 },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#04121a 0%,#071c2a 100%)" }}>
      <AuroraBg colors={["#155e75", "#312e81"]} intensity={0.35} />
      <ParticleField count={45} color={C.cyan} seed="ch" speed={0.7} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.cyan)}>棋道</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          黑白之间，<span style={{ color: C.cyan }}>步步为赢</span>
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
        const boardS = spring({ frame: frame - 15, fps, config: { damping: 14 } });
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
                frame: frame - 20 - (r * 8 + c) * 1.1,
                fps,
                config: { damping: 15 },
              });
              return (
                <rect
                  key={i}
                  x={bx + c * S}
                  y={by + r * S}
                  width={S}
                  height={S}
                  fill={(r + c) % 2 === 0 ? "rgba(34,211,238,0.1)" : "rgba(8,20,30,0.6)"}
                  stroke="rgba(34,211,238,0.22)"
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
                  fill={r < 4 ? C.cyan : C.violet}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth={2}
                  opacity={spring({ frame: frame - 60 + i * 8, fps, config: { damping: 12 } })}
                />
              );
            })}
            {/* 移动中的棋子 + 拖尾 */}
            {piecePos && lastMove && (
              <g>
                {[0.25, 0.5, 0.75].map((back, k) => {
                  const t = Math.max(0, Math.min(1, (frame - back * 6 - lastMove.t0) / (lastMove.t1 - lastMove.t0)));
                  const e = Easing.inOut(Easing.cubic)(t);
                  return (
                    <circle
                      key={k}
                      cx={bx + (lastMove.from[1] + (lastMove.to[1] - lastMove.from[1]) * e) * S + S / 2}
                      cy={by + (lastMove.from[0] + (lastMove.to[0] - lastMove.from[0]) * e) * S + S / 2}
                      r={S * 0.36 * (1 - k * 0.2)}
                      fill={C.cyan}
                      opacity={0.25 - k * 0.06}
                    />
                  );
                })}
              </g>
            )}
          </svg>
        );
      })()}

      {/* 战绩卡 */}
      <div
        style={{
          position: "absolute",
          right: 170,
          top: 400,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {stats.map((s, i) => {
          const sp = spring({ frame: frame - 90 - i * 20, fps, config: { damping: 14 } });
          return (
            <div
              key={i}
              style={{
                width: 520,
                padding: "22px 36px",
                borderRadius: 18,
                background: "rgba(255,255,255,0.045)",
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
                  textShadow: `0 0 26px ${s.color}77`,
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

/* ============ S7 创客（科技） 1620-1860 ============ */
export const Maker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 电路节点网络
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
    { t: "央馆 AI 课程", d: "全国规模化应用试点校", x: 200, y: 260, c: C.cyan },
    { t: "首届创客大赛", d: "2025 · 全市承办校", x: 1180, y: 220, c: C.violet },
    { t: "99 所学校", d: "700 余名选手同场竞技", x: 620, y: 800, c: C.green },
    { t: "创客教室 · 精工木工坊", d: "三期现代化学习空间", x: 1380, y: 760, c: C.amber },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "#030712" }}>
      <AuroraBg colors={["#0e7490", "#5b21b6"]} intensity={0.3} />

      {/* 电路网络 */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {links.map(([a, b], i) => {
          const grow = interpolate(frame, [i * 0.8, i * 0.8 + 40], [0, 1], {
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
              stroke="rgba(34,211,238,0.25)"
              strokeWidth={1.4}
              strokeDasharray={800}
              strokeDashoffset={800 * (1 - grow)}
            />
          );
        })}
        {nodes.map((n, i) => {
          const pop = spring({ frame: frame - 10 - i * 3, fps, config: { damping: 15 } });
          const pulse = 0.6 + 0.4 * Math.sin(frame * 0.09 + i);
          return (
            <g key={i} opacity={pop}>
              <circle cx={n.x} cy={n.y} r={5 + pulse * 2} fill={C.cyan} opacity={0.7} />
              <circle cx={n.x} cy={n.y} r={12 + pulse * 6} fill="none" stroke={C.cyan} strokeWidth={1} opacity={0.3} />
            </g>
          );
        })}
        {/* 电流脉冲 */}
        {links.slice(0, 24).map(([a, b], i) => {
          const t = ((frame * 1.6 + i * 37) % 120) / 120;
          const x = nodes[a].x + (nodes[b].x - nodes[a].x) * t;
          const y = nodes[a].y + (nodes[b].y - nodes[a].y) * t;
          return <circle key={"z" + i} cx={x} cy={y} r={3} fill={C.white} opacity={0.8} />;
        })}
      </svg>

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.cyan)}>创客</span>
        <h1 style={{ ...headline(96), marginTop: 28, color: C.white }}>
          把未来<span style={{ color: C.cyan }}>造</span>出来
        </h1>
      </div>

      {/* 悬浮标签卡（前段展示，照片段淡出） */}
      {labels.map((l, i) => {
        const s = spring({ frame: frame - 70 - i * 18, fps, config: { damping: 13 } });
        const float = Math.sin(frame / 30 + i * 1.3) * 8;
        const fade = interpolate(frame, [105, 120], [1, 0], {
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
              borderRadius: 16,
              background: "rgba(3,7,18,0.72)",
              border: `1px solid ${l.c}66`,
              boxShadow: `0 0 30px ${l.c}22`,
              opacity: s * fade,
              transform: `translateY(${(1 - s) * 40 + float}px)`,
              backdropFilter: "blur(6px)",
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

      {/* 实拍影像段：首届创客大赛 · 承办校致辞 + 大赛现场 */}
      <Sequence from={120} durationInFrames={60}>
        <KenBurnsPhoto src="photos/maker-speech.jpg" zoomDir="in" panX={-14} dim={0.4} fadeIn={8} />
        <PhotoChip text="江阴市首届校园创客大赛 · 承办校致辞" color={C.violet} delay={12} />
      </Sequence>
      <Sequence from={180} durationInFrames={60}>
        <KenBurnsPhoto src="photos/maker-scene.jpg" zoomDir="out" panX={14} dim={0.4} fadeIn={8} />
        <PhotoChip text="99 所学校 · 700 余名选手同场竞技" color={C.cyan} delay={12} />
      </Sequence>
    </div>
  );
};

/* ============ S8 足迹（数据） 1860-2160 ============ */
export const Numbers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { n: 75, label: "教学班", suffix: "个", color: C.cyan },
    { n: 3957, label: "在校学生", suffix: "名", color: C.violet },
    { n: 120, label: "市级以上骨干教师", suffix: "人", color: C.green },
    { n: 28, label: "近三年国家级荣誉", suffix: "项", color: C.gold },
    { n: 378, label: "近三年省级荣誉", suffix: "项", color: C.pink },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg2 }}>
      <AuroraBg colors={["#1e3a8a", "#701a75"]} intensity={0.35} />
      <ParticleField count={50} color={C.pink} seed="nm" speed={0.6} size={2} />

      <div style={{ position: "absolute", top: 110, left: 160 }}>
        <span style={tagStyle(C.pink)}>足迹</span>
        <h1 style={{ ...headline(96), marginTop: 28 }}>
          数字，是<span style={{ color: C.pink }}>「成」</span>的脚印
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
          const s = spring({ frame: frame - 30 - i * 16, fps, config: { damping: 14 } });
          return (
            <div
              key={i}
              style={{
                width: 515,
                padding: "18px 34px",
                borderRadius: 20,
                background: `linear-gradient(140deg, ${it.color}18, rgba(255,255,255,0.03))`,
                border: `1px solid ${it.color}55`,
                opacity: s,
                transform: `translateY(${(1 - s) * 46}px) scale(${0.95 + s * 0.05})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span
                  style={{
                    fontFamily: FONT_SERIF,
                    fontWeight: 900,
                    fontSize: 70,
                    color: it.color,
                    textShadow: `0 0 30px ${it.color}66`,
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
                  color: C.white,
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
          ...subLine(24),
          position: "absolute",
          bottom: 170,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [150, 180], [0, 1], {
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

/* ============ S9 回答（收束） 2160-2400 ============ */
export const Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 各场景色点向中心汇聚
  const orbitColors = [C.cyan, C.gold, C.green, C.red, C.violet, C.pink];
  const converge = interpolate(frame, [10, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  const chars = ["今", "日", "何", "成"];
  const fadeAll = interpolate(frame, [200, 236], [1, 0], {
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
        {/* 最终校训 */}
        <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center" }}>
          {chars.map((ch, i) => {
            const s = spring({ frame: frame - 70 - i * 10, fps, config: { damping: 11, stiffness: 120 } });
            return (
              <span
                key={i}
                style={{
                  fontFamily: FONT_SERIF,
                  fontWeight: 900,
                  fontSize: 190,
                  display: "inline-block",
                  margin: "0 14px",
                  color: C.white,
                  transform: `scale(${s})`,
                  opacity: s,
                  textShadow: "0 0 70px rgba(139,92,246,0.5)",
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
            opacity: interpolate(frame, [110, 135], [0, 1], {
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
            opacity: interpolate(frame, [130, 155], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          江阴初级中学 · 澄江西路 248 号
        </div>
      </div>

      {/* 黑场余问 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: C.bg,
          opacity: interpolate(frame, [215, 238], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontWeight: 600,
            fontSize: 34,
            color: C.dim,
            letterSpacing: 8,
            position: "absolute",
            top: 500,
            width: "100%",
            textAlign: "center",
            opacity: interpolate(frame, [228, 245], [0, 1], {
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
