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

// 九幕结构（v4：文脉压缩、校园双镜头；大拍锚点 95/607/1198/1805/2315 不变）
export const SCENES: SceneDef[] = [
  { key: "opening", name: "一问", from: 0, to: 95 },        // 0-3.2s   冷开场快问
  { key: "history", name: "文脉", from: 95, to: 380 },      // 3.2-12.7s 时间轴快铺
  { key: "campus", name: "校园", from: 380, to: 607 },      // 12.7-20.2s 园林→夜景双镜头蓄力
  { key: "motto", name: "校训", from: 607, to: 862 },       // 20.2-28.7s DROP1 四字砸落
  { key: "redboat", name: "渡江", from: 862, to: 1198 },    // 28.7-39.9s 实拍快切
  { key: "chess", name: "棋道", from: 1198, to: 1445 },     // 39.9-48.2s loop2 连走快棋
  { key: "maker", name: "创客", from: 1445, to: 1805 },     // 48.2-60.2s 快切蓄向 DROP2
  { key: "numbers", name: "足迹", from: 1805, to: 2158 },   // 60.2-72s  DROP2 数字密集爆发
  { key: "ending", name: "回答", from: 2158, to: 2400 },    // 72-80s    收束 + 印章
];

export interface SubDef {
  from: number;
  to: number;
  text: string;
}

// 全片中文字幕（v4 快节奏：每条 ≤ 2.5s，无空窗；仅 DROP 段落给足停留）
export const SUBTITLES: SubDef[] = [
  { from: 12, to: 85, text: "今天，你成了什么？" },
  { from: 100, to: 155, text: "1738 · 澄江书院创立" },
  { from: 160, to: 215, text: "暨阳 · 礼延，百年弦歌不辍" },
  { from: 220, to: 280, text: "1903 · 书院改办新学" },
  { from: 285, to: 345, text: "2000 · 初高中分离" },
  { from: 350, to: 412, text: "2013 · 独立建制 · 市教育局直属" },
  { from: 490, to: 552, text: "澄江西路 248 号 · 一座会呼吸的园林" },
  { from: 557, to: 602, text: "11.3 万㎡ · 泮池 · 文脉公园" },
  { from: 692, to: 780, text: "「今日何成」——源自书院时代的百年一问" },
  { from: 790, to: 856, text: "问·辨课堂 · 合·成课程，每天都在回答" },
  { from: 868, to: 948, text: "1949 · 船工王小弟，驾船首登南岸" },
  { from: 960, to: 1008, text: "「渡江第一船」，由此得名" },
  { from: 1016, to: 1072, text: "模拟渡江 · 第 41 任授旗现场" },
  { from: 1080, to: 1140, text: "1984 中队诞生 · 英雄旗传递至今" },
  { from: 1206, to: 1268, text: "2018 · 江苏省国际跳棋队入驻" },
  { from: 1274, to: 1336, text: "亚锦赛 5 金 · 全国赛 13 金" },
  { from: 1342, to: 1436, text: "世青赛 2 银 4 铜 · 步步为赢" },
  { from: 1452, to: 1516, text: "央馆 AI 课程 · 全国试点校" },
  { from: 1522, to: 1598, text: "2025 · 承办全市首届创客大赛" },
  { from: 1608, to: 1680, text: "99 所学校 · 700 余名选手" },
  { from: 1688, to: 1790, text: "全城少年，正在这里造未来" },
  { from: 1815, to: 1888, text: "75 个教学班 · 3957 名学生" },
  { from: 1898, to: 1972, text: "120 名市级以上骨干教师" },
  { from: 1988, to: 2090, text: "近三年 · 国家级 28 项 · 省级 378 项" },
  { from: 2168, to: 2255, text: "为每个学生的终身发展奠基" },
  { from: 2272, to: 2362, text: "今日何成？——每天都在回答" },
];

// 场景边界（大拍锚点不变，中间边界服务节奏）
export const TRANSITIONS = [95, 380, 607, 862, 1198, 1445, 1805, 2158];
// 强拍打击点：f95 首击 · f607 DROP1 · f1198 循环起点 · f1805 DROP2 · f2315 印章
export const BEAT_IMPACTS = [95, 607, 1198, 1805, 2315];
// drop 前起 riser（各提前 2 秒）
export const RISERS = [547, 1745];
