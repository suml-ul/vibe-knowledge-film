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
import { C, FONT_SANS, FONT_HAND } from "./theme";
import { SCENES, SUBTITLES, TRANSITIONS, BEAT_IMPACTS, RISERS } from "./constants";
import { Opening, History, Campus, Motto, RedBoat } from "./Scenes1";
import { Chess, Maker, Numbers, Ending } from "./Scenes2";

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

const CN_NUM = ["壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"];

/* ---------- 全局叠加：暖调胶片颗粒 + 棕褐暗角（无扫描线） ---------- */
const GrainVignette: React.FC = () => {
  const frame = useCurrentFrame();
  const dots = new Array(200).fill(0).map((_, i) => ({
    x: random(`gx${frame % 3}${i}`) * 1920,
    y: random(`gy${frame % 3}${i}`) * 1080,
    a: random(`ga${frame % 3}${i}`) * 0.05,
    r: 0.5 + random(`gr${frame % 3}${i}`) * 1.3,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* 棕褐暗角 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 52%, rgba(28,14,6,0.6) 100%)",
        }}
      />
      {/* 左上暖窗光，轻微呼吸 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 900px 600px at 14% 4%, rgba(224,164,88,0.07), transparent 70%)",
          opacity: 0.75 + 0.25 * Math.sin(frame / 55),
        }}
      />
      {/* 胶片颗粒 */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#f3e9d7" opacity={d.a} />
        ))}
      </svg>
    </div>
  );
};

/* ---------- 角标：左上竖排书签 + 右上幕数（手写楷体，无发光） ---------- */
const CornerMark: React.FC = () => {
  const frame = useCurrentFrame();
  const scene =
    SCENES.find((s) => frame >= s.from && frame < s.to) ?? SCENES[SCENES.length - 1];
  const idx = SCENES.indexOf(scene);
  const fade = interpolate(frame, [4, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: fade }}>
      {/* 左上：竖排书签 */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 56,
          writingMode: "vertical-rl",
          fontFamily: FONT_HAND,
          fontSize: 30,
          color: C.violet,
          letterSpacing: 12,
          opacity: 0.8,
          textShadow: "0 1px 8px rgba(20,12,6,0.6)",
        }}
      >
        今日何成
      </div>
      {/* 右上：幕数（手写） */}
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 60,
          fontFamily: FONT_HAND,
          fontSize: 30,
          color: "rgba(243,233,215,0.55)",
          letterSpacing: 6,
        }}
      >
        {CN_NUM[idx]} · {scene.name}
      </div>
      {/* 左下：出品小字 */}
      <div
        style={{
          position: "absolute",
          bottom: 118,
          left: 64,
          fontFamily: FONT_SANS,
          fontSize: 17,
          color: "rgba(243,233,215,0.4)",
          letterSpacing: 4,
        }}
      >
        vibe 知识大赏 · 江阴初级中学
      </div>
    </div>
  );
};

/* ---------- 中文字幕（暖底、更干净） ---------- */
const SubtitleTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const sub = SUBTITLES.find((s) => frame >= s.from && frame < s.to);
  if (!sub) return null;
  const fadeIn = interpolate(frame, [sub.from, sub.from + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [sub.to - 6, sub.to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 58,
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
          color: "rgba(246,239,226,0.96)",
          letterSpacing: 4,
          background: "rgba(24,15,9,0.52)",
          padding: "13px 34px",
          borderRadius: 10,
          opacity: Math.min(fadeIn, fadeOut),
          lineHeight: 1.5,
          display: "inline-block",
          maxWidth: 1600,
          textShadow: "0 2px 10px rgba(20,12,6,0.8)",
        }}
      >
        {sub.text}
      </span>
    </div>
  );
};

/* ---------- 幕间转场：胶片过曝白闪（暖纸白，非渐变彩条） ---------- */
const Flash: React.FC = () => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [0, 3, 12], [0, 0.62, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background: "#f3e9d7",
        opacity: a,
        mixBlendMode: "screen",
      }}
    />
  );
};

const TransitionFlashes: React.FC = () => (
  <>
    {TRANSITIONS.map((t, i) => (
      <Sequence key={i} from={t - 5} durationInFrames={12}>
        <Flash />
      </Sequence>
    ))}
  </>
);

/* ---------- SFX 轨（全部踩拍） ---------- */
const SfxTrack: React.FC = () => (
  <>
    {/* 场景切换 whoosh */}
    {TRANSITIONS.map((t, i) => (
      <Sequence key={"w" + i} from={t - 7} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
    ))}
    {/* 强拍打击 */}
    {BEAT_IMPACTS.map((t, i) => (
      <Sequence key={"i" + i} from={t} durationInFrames={50}>
        <Audio
          src={staticFile("sfx/impact.wav")}
          volume={t === 607 || t === 1805 ? 0.7 : 0.5}
        />
      </Sequence>
    ))}
    {/* drop 前上行 riser */}
    {RISERS.map((t, i) => (
      <Sequence key={"r" + i} from={t} durationInFrames={60}>
        <Audio src={staticFile("sfx/riser.wav")} volume={0.5} />
      </Sequence>
    ))}
    {/* 校训四字砸落（607/631/655/686 踩拍） */}
    {[607, 631, 655, 686].map((t, i) => (
      <Sequence key={"m" + i} from={t} durationInFrames={40}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.42 - i * 0.06} />
      </Sequence>
    ))}
    {/* 文脉时间轴节点 tick（v4 快节奏 95/115/135/157/181/205） */}
    {[95, 115, 135, 157, 181, 205].map((t, i) => (
      <Sequence key={"t" + i} from={t} durationInFrames={12}>
        <Audio src={staticFile("sfx/tick.wav")} volume={0.4} />
      </Sequence>
    ))}
    {/* 棋子落盘 tick（v4 连走 1222/1249/1276/1303/1330） */}
    {[1222, 1249, 1276, 1303, 1330].map((t, i) => (
      <Sequence key={"c" + i} from={t} durationInFrames={12}>
        <Audio src={staticFile("sfx/tick.wav")} volume={0.45} />
      </Sequence>
    ))}
    {/* 实拍照片切换 whoosh（480/960/1013/1575/1635） */}
    {[480, 960, 1013, 1575, 1635].map((t, i) => (
      <Sequence key={"p" + i} from={t - 6} durationInFrames={26}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.42} />
      </Sequence>
    ))}
    {/* 足迹数字 pop（1825/1850/1880/1915，首击由 1805 impact 负责） */}
    {[1825, 1850, 1880, 1915].map((t, i) => (
      <Sequence key={"n" + i} from={t} durationInFrames={12}>
        <Audio src={staticFile("sfx/tick.wav")} volume={0.38} />
      </Sequence>
    ))}
  </>
);

/* ---------- BGM（循环 + 结尾淡出） ---------- */
const BgmTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [2300, 2396], [1, 0], {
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
      <CornerMark />
      <SubtitleTrack />
      <BgmTrack />
      <SfxTrack />
    </AbsoluteFill>
  );
};
