// 影片常量：场景边界（帧）、字幕轨、SFX 时间点
// v3：全片节拍卡点 —— 所有剪切点均落在 BGM onset 结构重拍上
// BGM 时长 39.9412s = 1198.24 帧；loop2 起点 ≈ f1198
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 2400; // 80s

export interface SceneDef {
  key: string;
  name: string;
  from: number;
  to: number;
}

// 九幕结构（顺序调整：校训提到渡江前，踩 DROP1）
export const SCENES: SceneDef[] = [
  { key: "opening", name: "一问", from: 0, to: 95 },        // 0-3.2s   冷开场快问
  { key: "history", name: "文脉", from: 95, to: 479 },      // 3.2-16s  时间轴踩拍
  { key: "campus", name: "校园", from: 479, to: 607 },      // 16-20.2s 园林影像蓄力
  { key: "motto", name: "校训", from: 607, to: 862 },       // 20.2-28.7s DROP1 四字砸落
  { key: "redboat", name: "渡江", from: 862, to: 1198 },    // 28.7-39.9s 实拍快切
  { key: "chess", name: "棋道", from: 1198, to: 1445 },     // 39.9-48.2s loop2 静场起
  { key: "maker", name: "创客", from: 1445, to: 1805 },     // 48.2-60.2s 蓄向 DROP2
  { key: "numbers", name: "足迹", from: 1805, to: 2158 },   // 60.2-72s  DROP2 数字爆发
  { key: "ending", name: "回答", from: 2158, to: 2400 },    // 72-80s    收束 + 印章
];

export interface SubDef {
  from: number;
  to: number;
  text: string;
}

// 全片中文字幕（短促有力，进出踩拍）
export const SUBTITLES: SubDef[] = [
  { from: 12, to: 90, text: "今天，你成了什么？" },
  { from: 100, to: 160, text: "1738 · 澄江书院创立，文脉由此开始" },
  { from: 165, to: 238, text: "暨阳书院 · 礼延书院，百年弦歌不辍" },
  { from: 245, to: 312, text: "1903 · 书院改办新学，走出书院时代" },
  { from: 428, to: 474, text: "2013 · 独立建制，江阴市教育局直属公办初中" },
  { from: 488, to: 600, text: "澄江西路 248 号 · 一座 11.3 万㎡的园林式校园" },
  { from: 692, to: 780, text: "「今日何成」——源自书院时代的百年一问" },
  { from: 790, to: 856, text: "问·辨课堂 · 合·成课程 · 三学课堂，每天都在回答" },
  { from: 868, to: 954, text: "1949 · 渡江战役，船工王小弟驾船首登南岸" },
  { from: 1020, to: 1062, text: "「渡江第一船」，由此得名" },
  { from: 1078, to: 1190, text: "1984 年中队诞生，英雄队旗已传到第 41 任" },
  { from: 1206, to: 1288, text: "2018 年起，江苏省国际跳棋队联办入驻" },
  { from: 1300, to: 1438, text: "亚锦赛 5 金 · 全国赛 13 金 · 世青赛 2 银 4 铜" },
  { from: 1452, to: 1538, text: "央馆人工智能课程 · 全国规模化应用试点校" },
  { from: 1550, to: 1616, text: "2025 年，承办江阴市首届校园创客大赛" },
  { from: 1690, to: 1798, text: "99 所学校 · 700 余名选手同场竞技" },
  { from: 1815, to: 1900, text: "75 个教学班 · 3957 名在校学生" },
  { from: 1910, to: 2000, text: "120 名市级以上骨干教师" },
  { from: 2020, to: 2150, text: "近三年，国家级荣誉 28 项 · 省级荣誉 378 项" },
  { from: 2168, to: 2260, text: "为每个学生的终身发展奠基" },
  { from: 2272, to: 2362, text: "今日何成？——每天都在回答" },
];

// 场景边界（全部踩 BGM 结构 onset）
export const TRANSITIONS = [95, 479, 607, 862, 1198, 1445, 1805, 2158];
// 强拍打击点：f95 首击 · f607 DROP1 · f1198 循环起点 · f1805 DROP2 · f2315 印章
export const BEAT_IMPACTS = [95, 607, 1198, 1805, 2315];
// drop 前起 riser（各提前 2 秒）
export const RISERS = [547, 1745];
