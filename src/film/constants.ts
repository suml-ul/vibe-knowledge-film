// 影片常量：场景边界（帧）、字幕轨、SFX 时间点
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

// 九幕结构
export const SCENES: SceneDef[] = [
  { key: "opening", name: "一问", from: 0, to: 240 },       // 0-8s   冷开场提问
  { key: "history", name: "文脉", from: 240, to: 600 },     // 8-20s  三百年时间轴
  { key: "campus", name: "校园", from: 600, to: 840 },      // 20-28s 江南园林
  { key: "redboat", name: "渡江", from: 840, to: 1140 },    // 28-38s 渡江第一船中队
  { key: "motto", name: "校训", from: 1140, to: 1380 },     // 38-46s 今日何成
  { key: "chess", name: "棋道", from: 1380, to: 1620 },     // 46-54s 国际跳棋
  { key: "maker", name: "创客", from: 1620, to: 1860 },     // 54-62s 科技创客
  { key: "numbers", name: "足迹", from: 1860, to: 2160 },   // 62-72s 数据成就
  { key: "ending", name: "回答", from: 2160, to: 2400 },    // 72-80s 收束
];

export interface SubDef {
  from: number;
  to: number;
  text: string;
}

// 全片中文字幕（无配音，字幕讲清楚）
export const SUBTITLES: SubDef[] = [
  { from: 30, to: 110, text: "今天，你成了什么？" },
  { from: 118, to: 225, text: "有一所学校，把这个问题整整问了 287 年" },
  { from: 252, to: 320, text: "1738 年，澄江书院在江阴城东创立，这是它文脉的起点" },
  { from: 330, to: 395, text: "1758 年题名「暨阳书院」 · 1873 年更名「礼延书院」" },
  { from: 405, to: 470, text: "1903 年，书院改办新学，向近代学校转型" },
  { from: 480, to: 590, text: "2013 年 8 月，独立建制——江阴市教育局直属公办初中" },
  { from: 612, to: 680, text: "澄江西路 248 号，占地约 11.3 万平方米" },
  { from: 690, to: 830, text: "小桥流水，中西合璧——一座江南园林式的校园" },
  { from: 855, to: 935, text: "1949 年渡江战役，江阴船工王小弟驾船首登南岸" },
  { from: 940, to: 1015, text: "由此赢得「渡江第一船」的美名" },
  { from: 1025, to: 1130, text: "1984 年，「渡江第一船中队」在这里诞生，英雄队旗传到第 41 任" },
  { from: 1150, to: 1230, text: "校训「今日何成」——源自书院时代的「百年一问」" },
  { from: 1240, to: 1370, text: "从书院答问到问·辨课堂，这个问题每天都在被回答" },
  { from: 1395, to: 1465, text: "2018 年起，江苏省国际跳棋队六方联办入驻" },
  { from: 1475, to: 1610, text: "亚锦赛 5 金 · 全国赛 13 金 · 世青赛 2 银 4 铜" },
  { from: 1635, to: 1705, text: "「央馆人工智能课程」全国规模化应用试点校" },
  { from: 1715, to: 1850, text: "2025 年，承办江阴市首届校园创客大赛：99 所学校 · 700 余名选手" },
  { from: 1875, to: 1950, text: "75 个教学班 · 3957 名学生 · 120 名骨干教师" },
  { from: 1960, to: 2150, text: "近三年，学生获国家级荣誉 28 项、省级荣誉 378 项——但数字从来不是答案" },
  { from: 2170, to: 2260, text: "为每个学生的终身发展奠基" },
  { from: 2270, to: 2390, text: "今日何成？——江阴初级中学，每天都在回答" },
];

// 场景边界 whoosh + 白闪
export const TRANSITIONS = [240, 600, 840, 1140, 1380, 1620, 1860, 2160];
// 强拍点（BGM 分析得出，第二循环 60.15s 处为最强 drop）
export const BEAT_IMPACTS = [150, 1008, 1804, 2200];
export const RISER_AT = 1774; // 59.1s，drop 前 1 秒起 riser
