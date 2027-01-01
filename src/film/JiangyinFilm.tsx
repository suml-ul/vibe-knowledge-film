import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  interpolate,
  random,
} from "remotion";
import { C, FONT_SANS } from "./theme";
import { SCENES, SUBTITLES, TRANSITIONS, BEAT_IMPACTS, RISER_AT, DURATION } from "./constants";
import { Opening, History, Campus, RedBoat } from "./Scenes1";
import { Motto, Chess, Maker, Numbers, Ending } from "./Scenes2";

const SCENE_MAP: Record<string, React.FC> = {
  opening: Opening,
  history: History,
  campus: Campus,
  redboat: RedBoat,
  motto: Motto,
  chess: Chess,
  maker: Maker,
  numbers: Numbers,
  ending: Ending,
};

/* ---------- 全局叠加：暗角 + 噪点颗粒 ---------- */
const GrainVignette: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = new Array(220).fill(0).map((_, i) => ({
    x: random(`gx${frame % 3}${i}`) * 1920,
    y: random(`gy${frame % 3}${i}`) * 1080,
    a: random(`ga${frame % 3}${i}`) * 0.06,
    r: 0.5 + random(`gr${frame % 3}${i}`) * 1.4,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 4px)",
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#fff" opacity={d.a} />
        ))}
      </svg>
    </div>
  );
};

/* ---------- 顶部信息条 + 底部进度条 ---------- */
const HUD: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / DURATION;
  const scene = SCENES.find((s) => frame >= s.from && frame < s.to) ?? SCENES[SCENES.length - 1];
  const idx = SCENES.indexOf(scene) + 1;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 60,
          fontFamily: FONT_SANS,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 5,
          color: "rgba(248,250,252,0.65)",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: C.cyan,
            boxShadow: `0 0 12px ${C.cyan}`,
            display: "inline-block",
          }}
        />
        VIBE 知识大赏 · 江阴初级中学
      </div>
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 60,
          fontFamily: FONT_SANS,
          fontSize: 20,
          letterSpacing: 4,
          color: "rgba(248,250,252,0.5)",
        }}
      >
        第 {idx} 幕 · {scene.name}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 5,
          width: "100%",
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, ${C.cyan}, ${C.violet}, ${C.pink})`,
            boxShadow: "0 0 14px rgba(139,92,246,0.7)",
          }}
        />
      </div>
    </div>
  );
};

/* ---------- 中文字幕 ---------- */
const SubtitleTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const sub = SUBTITLES.find((s) => frame >= s.from && frame < s.to);
  if (!sub) return null;
  const fadeIn = interpolate(frame, [sub.from, sub.from + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [sub.to - 8, sub.to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        width: "100%",
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 400,
          fontSize: 34,
          color: "rgba(255,255,255,0.94)",
          letterSpacing: 4,
          background: "rgba(3,6,15,0.55)",
          padding: "14px 36px",
          borderRadius: 12,
          opacity: Math.min(fadeIn, fadeOut),
          lineHeight: 1.5,
          display: "inline-block",
          maxWidth: 1600,
          textShadow: "0 2px 12px rgba(0,0,0,0.8)",
        }}
      >
        {sub.text}
      </span>
    </div>
  );
};

/* ---------- 幕间转场：渐变白闪 ---------- */
const Flash: React.FC = () => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [0, 3, 14], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(120deg, ${C.cyan}, ${C.violet})`,
        opacity: a,
        mixBlendMode: "screen",
      }}
    />
  );
};

const TransitionFlashes: React.FC = () => (
  <>
    {TRANSITIONS.map((t, i) => (
      <Sequence key={i} from={t - 6} durationInFrames={14}>
        <Flash />
      </Sequence>
    ))}
  </>
);

/* ---------- SFX 轨 ---------- */
const SfxTrack: React.FC = () => (
  <>
    {TRANSITIONS.map((t, i) => (
      <Sequence key={"w" + i} from={t - 8} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
    ))}
    {BEAT_IMPACTS.map((t, i) => (
      <Sequence key={"i" + i} from={t} durationInFrames={50}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.55} />
      </Sequence>
    ))}
    <Sequence from={RISER_AT} durationInFrames={60}>
      <Audio src={staticFile("sfx/riser.wav")} volume={0.5} />
    </Sequence>
    {/* 校训四字落地 */}
    {[1148, 1162, 1176, 1190].map((t, i) => (
      <Sequence key={"m" + i} from={t} durationInFrames={40}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.32 - i * 0.05} />
      </Sequence>
    ))}
    {/* 时间轴节点 tick */}
    {[262, 292, 322, 352, 382, 412].map((t, i) => (
      <Sequence key={"t" + i} from={t} durationInFrames={12}>
        <Audio src={staticFile("sfx/tick.wav")} volume={0.4} />
      </Sequence>
    ))}
    {/* 实拍照片切换点 whoosh */}
    {[990, 1065, 1740, 1800].map((t, i) => (
      <Sequence key={"p" + i} from={t - 6} durationInFrames={26}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.4} />
      </Sequence>
    ))}
  </>
);

/* ---------- BGM（循环 + 结尾淡出） ---------- */
const BgmTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [2300, 2398], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <Audio src={staticFile("bgm-main.mp3")} loop volume={0.85 * fadeOut} />;
};

/* ---------- 主合成 ---------- */
export const JiangyinFilm: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {SCENES.map((s) => {
        const Scene = SCENE_MAP[s.key];
        return (
          <Sequence key={s.key} from={s.from} durationInFrames={s.to - s.from}>
            <Scene />
          </Sequence>
        );
      })}
      <TransitionFlashes />
      <GrainVignette />
      <HUD />
      <SubtitleTrack />
      <BgmTrack />
      <SfxTrack />
    </AbsoluteFill>
  );
};
