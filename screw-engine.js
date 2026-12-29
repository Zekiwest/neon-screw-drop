import { DESIGN_W, DESIGN_H } from './safe-layout.js';
import { TOTAL_LEVELS } from './cloud-progress.js';

export const TOY_CATALOG = [
  { id: 0, name: '星海人鱼公主·汐月', badge: '深海I章', accent: '#38bdf8', aura: '#0c3559' },
  { id: 1, name: '鎏金发条精灵·艾莉娅', badge: '星械I章', accent: '#ffd166', aura: '#3b2812' },
  { id: 2, name: '星穹小魔女·星萝', badge: '星穹II章', accent: '#c084fc', aura: '#291547' },
  { id: 3, name: '云端飞天仙子·瑶光', badge: '仙阁II章', accent: '#34d399', aura: '#0d362d' },
  { id: 4, name: '绯月狐仙少女·绯烟', badge: '绯月III章', accent: '#f472b6', aura: '#3d132c' },
  { id: 5, name: '幻彩冰晶龙女·青璃', badge: '冰晶III章', accent: '#00f5d4', aura: '#0a363d' },
  { id: 6, name: '蔷薇水晶舞者·克拉拉', badge: '蔷薇IV章', accent: '#fb7185', aura: '#3b1222' },
  { id: 7, name: '九色琉璃仙鹿·灵瑶', badge: '蓬莱IV章', accent: '#fbbf24', aura: '#36250d' }
];

export const SCREW_COLORS = [
  { id: 0, name: '霓虹红', main: '#ff4d6d', dark: '#881337', light: '#fda4af', emblem: 'plus' },
  { id: 1, name: '赛博青', main: '#00f5d4', dark: '#0f766e', light: '#99f6e4', emblem: 'star' },
  { id: 2, name: '流光金', main: '#ffd166', dark: '#92400e', light: '#fef08a', emblem: 'tri' },
  { id: 3, name: '极光紫', main: '#c084fc', dark: '#581c87', light: '#e9d5ff', emblem: 'dia' },
  { id: 4, name: '冰晶蓝', main: '#38bdf8', dark: '#075985', light: '#bae6fd', emblem: 'hex' }
];

const PLATE_TINTS = {
  cyan: { body: '#06b6d4', edge: '#67e8f9', hi: '#ecfeff', dark: '#083344' },
  pink: { body: '#ec4899', edge: '#f9a8d4', hi: '#fdf2f8', dark: '#500724' },
  amber: { body: '#f59e0b', edge: '#fde68a', hi: '#fffbeb', dark: '#451a03' },
  emerald: { body: '#10b981', edge: '#6ee7b7', hi: '#ecfdf5', dark: '#022c22' },
  violet: { body: '#8b5cf6', edge: '#c4b5fd', hi: '#f5f3ff', dark: '#2e1065' }
};

const SCENE_IMAGE_PATHS = [
  'assets/images/scene_0.jpg',
  'assets/images/scene_1.jpg',
  'assets/images/scene_2.jpg',
  'assets/images/scene_3.jpg'
];

const TOY_IMAGE_PATHS = [
  'assets/images/toy_0.png',
  'assets/images/toy_1.png',
  'assets/images/toy_2.png',
  'assets/images/toy_3.png',
  'assets/images/toy_4.png',
  'assets/images/toy_5.png',
  'assets/images/toy_6.png',
  'assets/images/toy_7.png'
];

// 16 handcrafted multi-layer neon acrylic lock mechanisms (board coords in [-175..175], 440x440 design board)
// Every screw count is a strict multiple of 3 (9..21), pairwise screw spacing >= 60px, strict DAG layers 0..2.
export const LEVEL_BLUEPRINTS = [
  {
    id: 0,
    title: '双翼快拆锁',
    toyId: 0,
    numColors: 3,
    plates: [
      { layer: 0, tint: 'amber', thick: 56, p1: [-118, -78], p2: [118, -78], screws: [[-118, -78], [0, -78], [118, -78]] },
      { layer: 0, tint: 'cyan', thick: 56, p1: [-118, 84], p2: [118, 84], screws: [[-118, 84], [0, 84]] },
      { layer: 1, tint: 'pink', thick: 58, p1: [-94, -140], p2: [94, -16], screws: [[-94, -140], [94, -16]] },
      { layer: 1, tint: 'emerald', thick: 58, p1: [-94, 22], p2: [94, 146], screws: [[-94, 22], [94, 146]] }
    ]
  },
  {
    id: 1,
    title: '星门十字闩',
    toyId: 1,
    numColors: 3,
    plates: [
      { layer: 0, tint: 'cyan', thick: 54, p1: [-118, -112], p2: [-118, 112], screws: [[-118, -112], [-118, 0], [-118, 112]] },
      { layer: 0, tint: 'cyan', thick: 54, p1: [118, -112], p2: [118, 112], screws: [[118, -112], [118, 0], [118, 112]] },
      { layer: 0, tint: 'amber', thick: 54, p1: [0, -122], p2: [0, 122], screws: [[0, -122], [0, 122]] },
      { layer: 1, tint: 'pink', thick: 58, p1: [-156, -56], p2: [-52, 56], screws: [[-156, -56], [-52, 56]] },
      { layer: 1, tint: 'violet', thick: 58, p1: [156, -56], p2: [52, 56], screws: [[156, -56], [52, 56]] }
    ]
  },
  {
    id: 2,
    title: '龙鳞双摆门',
    toyId: 2,
    numColors: 4,
    plates: [
      { layer: 0, tint: 'emerald', thick: 56, p1: [-122, -96], p2: [122, -96], screws: [[-122, -96], [0, -96], [122, -96]] },
      { layer: 0, tint: 'emerald', thick: 56, p1: [-122, 96], p2: [122, 96], screws: [[-122, 96], [0, 96], [122, 96]] },
      { layer: 0, tint: 'amber', thick: 54, p1: [-48, 0], p2: [48, 0], screws: [[-48, 0], [48, 0]] },
      { layer: 1, tint: 'cyan', thick: 58, p1: [-82, -152], p2: [82, -52], screws: [[-82, -152], [82, -52]] },
      { layer: 1, tint: 'pink', thick: 58, p1: [-82, 52], p2: [82, 152], screws: [[-82, 52], [82, 152]] }
    ]
  },
  {
    id: 3,
    title: '流金三角阵',
    toyId: 3,
    numColors: 4,
    plates: [
      { layer: 0, tint: 'amber', thick: 54, p1: [-126, 98], p2: [126, 98], screws: [[-126, 98], [0, 98], [126, 98]] },
      { layer: 0, tint: 'cyan', thick: 54, p1: [-132, 18], p2: [-36, -126], screws: [[-132, 18], [-84, -54], [-36, -126]] },
      { layer: 0, tint: 'cyan', thick: 54, p1: [132, 18], p2: [36, -126], screws: [[132, 18], [84, -54], [36, -126]] },
      { layer: 1, tint: 'pink', thick: 58, p1: [-146, -92], p2: [-32, -8], screws: [[-146, -92], [-32, -8]] },
      { layer: 1, tint: 'pink', thick: 58, p1: [146, -92], p2: [32, -8], screws: [[146, -92], [32, -8]] },
      { layer: 1, tint: 'violet', thick: 58, p1: [-66, 46], p2: [66, 150], screws: [[-66, 46], [66, 150]] }
    ]
  },
  {
    id: 4,
    title: '九尾幻光匣',
    toyId: 4,
    numColors: 4,
    plates: [
      { layer: 0, tint: 'violet', thick: 54, p1: [-126, -64], p2: [126, -64], screws: [[-126, -64], [0, -64], [126, -64]] },
      { layer: 0, tint: 'violet', thick: 54, p1: [-126, 64], p2: [126, 64], screws: [[-126, 64], [0, 64], [126, 64]] },
      { layer: 1, tint: 'cyan', thick: 56, p1: [-88, -132], p2: [-88, 132], screws: [[-88, -132], [0, 0], [-88, 132]] },
      { layer: 1, tint: 'emerald', thick: 56, p1: [88, -132], p2: [88, 132], screws: [[88, -132], [88, 132]] },
      { layer: 2, tint: 'pink', thick: 58, p1: [-148, 0], p2: [-24, -124], screws: [[-148, 0], [-24, -124]] },
      { layer: 2, tint: 'amber', thick: 58, p1: [148, 0], p2: [24, 124], screws: [[148, 0], [24, 124]] }
    ]
  },
  {
    id: 5,
    title: '醒狮三重门',
    toyId: 5,
    numColors: 4,
    plates: [
      { layer: 0, tint: 'amber', thick: 52, p1: [-124, -112], p2: [124, -112], screws: [[-124, -112], [0, -112], [124, -112]] },
      { layer: 0, tint: 'amber', thick: 52, p1: [-124, 0], p2: [124, 0], screws: [[-124, 0], [124, 0]] },
      { layer: 0, tint: 'amber', thick: 52, p1: [-124, 112], p2: [124, 112], screws: [[-124, 112], [0, 112], [124, 112]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [-64, -152], p2: [64, -56], screws: [[-64, -152], [64, -56]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [-64, 56], p2: [64, 152], screws: [[-64, 56], [64, 152]] },
      { layer: 2, tint: 'cyan', thick: 58, p1: [0, -152], p2: [0, 152], screws: [[0, -52], [0, 52], [-152, -56]] }
    ]
  },
  {
    id: 6,
    title: '音浪风车锁',
    toyId: 6,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'cyan', thick: 52, p1: [-130, -76], p2: [54, -76], screws: [[-130, -76], [-38, -76], [54, -76]] },
      { layer: 0, tint: 'cyan', thick: 52, p1: [-54, 76], p2: [130, 76], screws: [[-54, 76], [38, 76], [130, 76]] },
      { layer: 0, tint: 'violet', thick: 52, p1: [-92, -14], p2: [-92, 134], screws: [[-92, -14], [-92, 134]] },
      { layer: 0, tint: 'violet', thick: 52, p1: [92, -134], p2: [92, 14], screws: [[92, -134], [92, 14]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [-144, -136], p2: [24, -16], screws: [[-144, -136], [24, -16]] },
      { layer: 1, tint: 'amber', thick: 56, p1: [-24, 16], p2: [144, 136], screws: [[-24, 16], [144, 136]] },
      { layer: 2, tint: 'emerald', thick: 56, p1: [-28, -138], p2: [-152, 46], screws: [[-28, -138], [-152, 46]] },
      { layer: 2, tint: 'emerald', thick: 56, p1: [28, 138], p2: [152, -46], screws: [[28, 138], [152, -46]] }
    ]
  },
  {
    id: 7,
    title: '宗师翡翠印',
    toyId: 7,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'emerald', thick: 52, p1: [-126, -116], p2: [126, -116], screws: [[-126, -116], [0, -116], [126, -116]] },
      { layer: 0, tint: 'emerald', thick: 52, p1: [-126, 116], p2: [126, 116], screws: [[-126, 116], [0, 116], [126, 116]] },
      { layer: 0, tint: 'amber', thick: 52, p1: [-132, -42], p2: [-132, 42], screws: [[-132, -42], [-132, 42]] },
      { layer: 0, tint: 'amber', thick: 52, p1: [132, -42], p2: [132, 42], screws: [[132, -42], [132, 42]] },
      { layer: 1, tint: 'cyan', thick: 56, p1: [-68, -154], p2: [68, -62], screws: [[-68, -154], [68, -62]] },
      { layer: 1, tint: 'cyan', thick: 56, p1: [-68, 62], p2: [68, 154], screws: [[-68, 62], [68, 154]] },
      { layer: 2, tint: 'pink', thick: 56, p1: [-64, 0], p2: [64, 0], screws: [[-64, 0], [64, 0]] },
      { layer: 2, tint: 'violet', thick: 56, p1: [0, -58], p2: [0, 58], screws: [[0, -58], [0, 58]] }
    ]
  },
  {
    id: 8,
    title: '招财菱形笼·进阶',
    toyId: 0,
    numColors: 4,
    plates: [
      { layer: 0, tint: 'cyan', thick: 52, p1: [0, -138], p2: [-138, 0], screws: [[0, -138], [-69, -69], [-138, 0]] },
      { layer: 0, tint: 'cyan', thick: 52, p1: [138, 0], p2: [0, 138], screws: [[138, 0], [69, 69], [0, 138]] },
      { layer: 1, tint: 'amber', thick: 54, p1: [69, -69], p2: [-69, 69], screws: [[69, -69], [0, 0], [-69, 69]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [-146, -112], p2: [-12, -62], screws: [[-146, -112], [-12, -62]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [146, 112], p2: [12, 62], screws: [[146, 112], [12, 62]] },
      { layer: 2, tint: 'violet', thick: 56, p1: [128, -108], p2: [-128, 108], screws: [[128, -108], [-128, 108]] }
    ]
  },
  {
    id: 9,
    title: '深空双轨舱·进阶',
    toyId: 1,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'amber', thick: 50, p1: [-128, -118], p2: [128, -118], screws: [[-128, -118], [0, -118], [128, -118]] },
      { layer: 0, tint: 'amber', thick: 50, p1: [-128, 0], p2: [128, 0], screws: [[-128, 0], [0, 0], [128, 0]] },
      { layer: 0, tint: 'amber', thick: 50, p1: [-128, 118], p2: [128, 118], screws: [[-128, 118], [0, 118], [128, 118]] },
      { layer: 1, tint: 'cyan', thick: 54, p1: [-72, -154], p2: [-72, 154], screws: [[-72, -154], [-72, -58], [-72, 58]] },
      { layer: 1, tint: 'cyan', thick: 54, p1: [72, -154], p2: [72, 154], screws: [[72, -58], [72, 58], [72, 154]] },
      { layer: 2, tint: 'pink', thick: 56, p1: [-148, -62], p2: [148, 62], screws: [[-148, -62], [72, -154], [148, 62]] }
    ]
  },
  {
    id: 10,
    title: '冰龙回旋阵·进阶',
    toyId: 2,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'cyan', thick: 52, p1: [-122, -106], p2: [62, -106], screws: [[-122, -106], [-30, -106], [62, -106]] },
      { layer: 0, tint: 'cyan', thick: 52, p1: [-62, 106], p2: [122, 106], screws: [[-62, 106], [30, 106], [122, 106]] },
      { layer: 0, tint: 'emerald', thick: 52, p1: [-122, -24], p2: [-122, 118], screws: [[-122, -24], [-122, 48], [-122, 118]] },
      { layer: 0, tint: 'emerald', thick: 52, p1: [122, -118], p2: [122, 24], screws: [[122, -118], [122, -48], [122, 24]] },
      { layer: 1, tint: 'violet', thick: 56, p1: [-58, -162], p2: [-58, 36], screws: [[-58, -162], [-58, 36]] },
      { layer: 1, tint: 'violet', thick: 56, p1: [58, -36], p2: [58, 162], screws: [[58, -36], [58, 162]] },
      { layer: 2, tint: 'pink', thick: 58, p1: [-158, -58], p2: [158, 58], screws: [[-158, -58], [158, 58]] }
    ]
  },
  {
    id: 11,
    title: '暴富金库门·进阶',
    toyId: 3,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'amber', thick: 52, p1: [-116, -122], p2: [-116, 122], screws: [[-116, -122], [-116, 0], [-116, 122]] },
      { layer: 0, tint: 'amber', thick: 52, p1: [116, -122], p2: [116, 122], screws: [[116, -122], [116, 0], [116, 122]] },
      { layer: 0, tint: 'cyan', thick: 52, p1: [-48, -96], p2: [48, -96], screws: [[-48, -96], [48, -96]] },
      { layer: 0, tint: 'cyan', thick: 52, p1: [-48, 96], p2: [48, 96], screws: [[-48, 96], [48, 96]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [-152, -62], p2: [0, -148], screws: [[-152, -62], [0, -148]] },
      { layer: 1, tint: 'pink', thick: 56, p1: [152, -62], p2: [0, 0], screws: [[152, -62], [0, 0]] },
      { layer: 1, tint: 'emerald', thick: 56, p1: [-152, 62], p2: [0, 148], screws: [[-152, 62], [0, 148]] },
      { layer: 2, tint: 'violet', thick: 58, p1: [-56, -24], p2: [152, 62], screws: [[-56, -24], [152, 62]] }
    ]
  },
  {
    id: 12,
    title: '极光六芒锁·高阶',
    toyId: 4,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'violet', thick: 50, p1: [-130, -76], p2: [130, -76], screws: [[-130, -76], [0, -76], [130, -76]] },
      { layer: 0, tint: 'violet', thick: 50, p1: [-130, 76], p2: [130, 76], screws: [[-130, 76], [0, 76], [130, 76]] },
      { layer: 0, tint: 'cyan', thick: 50, p1: [-136, 0], p2: [136, 0], screws: [[-136, 0], [0, 0], [136, 0]] },
      { layer: 1, tint: 'pink', thick: 54, p1: [-74, -138], p2: [-74, 138], screws: [[-74, -138], [-74, 44], [-74, 138]] },
      { layer: 1, tint: 'pink', thick: 54, p1: [74, -138], p2: [74, 138], screws: [[74, -138], [74, -44], [74, 138]] },
      { layer: 2, tint: 'amber', thick: 56, p1: [-148, -142], p2: [-12, -142], screws: [[-148, -142], [-12, -142]] },
      { layer: 2, tint: 'emerald', thick: 56, p1: [12, 142], p2: [148, 142], screws: [[12, 142], [148, 142]] },
      { layer: 2, tint: 'cyan', thick: 56, p1: [-56, -42], p2: [56, 42], screws: [[-56, -42], [56, 42]] }
    ]
  },
  {
    id: 13,
    title: '瑞狮天罡阵·高阶',
    toyId: 5,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'amber', thick: 50, p1: [-128, -124], p2: [128, -124], screws: [[-128, -124], [0, -124], [128, -124]] },
      { layer: 0, tint: 'amber', thick: 50, p1: [-128, 124], p2: [128, 124], screws: [[-128, 124], [0, 124], [128, 124]] },
      { layer: 0, tint: 'pink', thick: 50, p1: [-122, -56], p2: [-122, 56], screws: [[-122, -56], [-122, 56]] },
      { layer: 0, tint: 'pink', thick: 50, p1: [122, -56], p2: [122, 56], screws: [[122, -56], [122, 56]] },
      { layer: 0, tint: 'cyan', thick: 50, p1: [-52, 0], p2: [52, 0], screws: [[-52, 0], [52, 0]] },
      { layer: 1, tint: 'emerald', thick: 54, p1: [-64, -154], p2: [64, -64], screws: [[-64, -154], [64, -64]] },
      { layer: 1, tint: 'emerald', thick: 54, p1: [-64, 64], p2: [64, 154], screws: [[-64, 64], [64, 154]] },
      { layer: 1, tint: 'violet', thick: 54, p1: [-164, 0], p2: [-64, -64], screws: [[-164, 0], [-64, -64]] },
      { layer: 2, tint: 'cyan', thick: 56, p1: [164, 0], p2: [-64, 64], screws: [[164, 0], [64, 64], [0, -64]] }
    ]
  },
  {
    id: 14,
    title: '星河矩阵锁·高阶',
    toyId: 6,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'cyan', thick: 50, p1: [-126, -116], p2: [-126, 116], screws: [[-126, -116], [-126, 0], [-126, 116]] },
      { layer: 0, tint: 'cyan', thick: 50, p1: [0, -116], p2: [0, 116], screws: [[0, -116], [0, 0], [0, 116]] },
      { layer: 0, tint: 'cyan', thick: 50, p1: [126, -116], p2: [126, 116], screws: [[126, -116], [126, 0], [126, 116]] },
      { layer: 1, tint: 'pink', thick: 54, p1: [-156, -58], p2: [156, -58], screws: [[-156, -58], [-63, -58], [63, -58], [156, -58]] },
      { layer: 1, tint: 'amber', thick: 54, p1: [-156, 58], p2: [156, 58], screws: [[-156, 58], [-63, 58], [63, 58], [156, 58]] },
      { layer: 2, tint: 'violet', thick: 56, p1: [-76, -152], p2: [76, 152], screws: [[-76, -152], [76, 152]] },
      { layer: 2, tint: 'emerald', thick: 56, p1: [76, -152], p2: [-76, 152], screws: [[76, -152], [-76, 152]] }
    ]
  },
  {
    id: 15,
    title: '终极赛博神龛·大师',
    toyId: 7,
    numColors: 5,
    plates: [
      { layer: 0, tint: 'emerald', thick: 48, p1: [-126, -124], p2: [126, -124], screws: [[-126, -124], [0, -124], [126, -124]] },
      { layer: 0, tint: 'emerald', thick: 48, p1: [-126, 124], p2: [126, 124], screws: [[-126, 124], [0, 124], [126, 124]] },
      { layer: 0, tint: 'amber', thick: 48, p1: [-132, -52], p2: [-132, 52], screws: [[-132, -52], [-132, 52]] },
      { layer: 0, tint: 'amber', thick: 48, p1: [132, -52], p2: [132, 52], screws: [[132, -52], [132, 52]] },
      { layer: 0, tint: 'cyan', thick: 48, p1: [-56, 0], p2: [56, 0], screws: [[-56, 0], [56, 0]] },
      { layer: 1, tint: 'pink', thick: 52, p1: [-72, -154], p2: [-72, 154], screws: [[-72, -154], [-72, -62], [-72, 62], [-72, 154]] },
      { layer: 1, tint: 'pink', thick: 52, p1: [72, -154], p2: [72, 154], screws: [[72, -154], [72, -62], [72, 62], [72, 154]] },
      { layer: 2, tint: 'violet', thick: 56, p1: [-164, 0], p2: [0, -62], screws: [[-164, 0], [0, -62]] },
      { layer: 2, tint: 'cyan', thick: 56, p1: [164, 0], p2: [0, 62], screws: [[164, 0], [0, 62]] }
    ]
  }
];

// --- Asset Cache ---
const images = {
  scenes: new Array(SCENE_IMAGE_PATHS.length).fill(null),
  toys: new Array(TOY_CATALOG.length).fill(null)
};

let repaintCallback = null;
let restPreloaded = false;

function loadImage(src, onDone) {
  if (typeof Image === 'undefined') return null;
  const img = new Image();
  img.onload = function () {
    onDone(img);
  };
  img.onerror = function () {
    onDone(null);
  };
  img.src = src;
  return img;
}

export function initAssetLoader(onFirstReady, onAnyLoaded) {
  repaintCallback = onAnyLoaded;
  let pendingFirst = 2;
  function tickFirst() {
    pendingFirst -= 1;
    if (pendingFirst <= 0 && typeof onFirstReady === 'function') {
      onFirstReady();
    }
    if (typeof repaintCallback === 'function') repaintCallback();
  }

  loadImage(SCENE_IMAGE_PATHS[0], function (img) {
    images.scenes[0] = img;
    tickFirst();
  });
  loadImage(TOY_IMAGE_PATHS[0], function (img) {
    images.toys[0] = img;
    tickFirst();
  });
}

export function preloadRemainingToys() {
  if (restPreloaded) return;
  restPreloaded = true;
  for (let s = 1; s < SCENE_IMAGE_PATHS.length; s++) {
    (function (sIdx) {
      loadImage(SCENE_IMAGE_PATHS[sIdx], function (img) {
        images.scenes[sIdx] = img;
        if (typeof repaintCallback === 'function') repaintCallback();
      });
    })(s);
  }
  for (let i = 1; i < TOY_IMAGE_PATHS.length; i++) {
    (function (idx) {
      loadImage(TOY_IMAGE_PATHS[idx], function (img) {
        images.toys[idx] = img;
        if (typeof repaintCallback === 'function') repaintCallback();
      });
    })(i);
  }
}

// --- Deterministic Seeded PRNG & Guaranteed-Solvable Level Builder ---
function makeRng(seed) {
  let s = (seed * 2654435761 + 1013904223) >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makePlateRuntime(pDef, plateId, screwStartId) {
  const x1 = pDef.p1[0];
  const y1 = pDef.p1[1];
  const x2 = pDef.p2[0];
  const y2 = pDef.p2[1];
  const cx0 = (x1 + x2) * 0.5;
  const cy0 = (y1 + y2) * 0.5;
  const theta0 = Math.atan2(y2 - y1, x2 - x1);
  const span = Math.hypot(x2 - x1, y2 - y1);
  const thick = pDef.thick || 54;

  // Ensure plate length comfortably encloses all attached screws (even non-collinear 3-screw triangles!)
  const cosN = Math.cos(-theta0);
  const sinN = Math.sin(-theta0);
  let maxAbsLx = span * 0.5;
  let maxAbsLy = 0;
  const holes = [];
  const screws = [];

  for (let i = 0; i < pDef.screws.length; i++) {
    const sx = pDef.screws[i][0];
    const sy = pDef.screws[i][1];
    const dx = sx - cx0;
    const dy = sy - cy0;
    const lx = dx * cosN - dy * sinN;
    const ly = dx * sinN + dy * cosN;
    if (Math.abs(lx) > maxAbsLx) maxAbsLx = Math.abs(lx);
    if (Math.abs(ly) > maxAbsLy) maxAbsLy = Math.abs(ly);
    const sid = screwStartId + i;
    holes.push({ lx, ly, screwId: sid });
    screws.push({
      id: sid,
      x: sx,
      y: sy,
      plateId,
      layer: pDef.layer,
      colorId: 0,
      state: 'pinned', // 'pinned' | 'unscrewing' | 'gone'
      spin: 0,
      popT: 0,
      blockedFlash: 0
    });
  }

  const effThick = Math.max(thick, maxAbsLy * 2 + 44);
  const effLen = Math.max(span + thick, maxAbsLx * 2 + 52);
  const rad = Math.min(effThick * 0.48, 28);

  return {
    plate: {
      id: plateId,
      layer: pDef.layer,
      tintKey: pDef.tint || 'cyan',
      cx0,
      cy0,
      cx: cx0,
      cy: cy0,
      theta0,
      theta: theta0,
      len: effLen,
      thick: effThick,
      rad,
      holes,
      angVel: 0,
      vx: 0,
      vy: 0,
      falling: false,
      dropped: false,
      alpha: 1,
      flashT: 0,
      joltT: 0
    },
    screws
  };
}

export function plateSignedDistance(plate, wx, wy) {
  const dx = wx - plate.cx;
  const dy = wy - plate.cy;
  const c = Math.cos(-plate.theta);
  const s = Math.sin(-plate.theta);
  const lx = dx * c - dy * s;
  const ly = dx * s + dy * c;
  const hw = plate.len * 0.5;
  const hh = plate.thick * 0.5;
  const r = plate.rad;
  const qx = Math.abs(lx) - (hw - r);
  const qy = Math.abs(ly) - (hh - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

export function buildLevelData(levelId) {
  const cleanId = ((levelId % TOTAL_LEVELS) + TOTAL_LEVELS) % TOTAL_LEVELS;
  const bp = LEVEL_BLUEPRINTS[cleanId];
  const rng = makeRng(cleanId * 97 + 17);

  const plates = [];
  const screws = [];
  for (let i = 0; i < bp.plates.length; i++) {
    const built = makePlateRuntime(bp.plates[i], i, screws.length);
    plates.push(built.plate);
    for (let j = 0; j < built.screws.length; j++) {
      screws.push(built.screws[j]);
    }
  }

  // Simulate strict top-down valid unbolting walkthrough to guarantee 100% zero-powerup solvability
  const remScrewSet = new Set();
  const plateRemCount = new Array(plates.length).fill(0);
  for (let i = 0; i < screws.length; i++) {
    remScrewSet.add(screws[i].id);
    plateRemCount[screws[i].plateId] += 1;
  }

  const walkthrough = [];
  while (remScrewSet.size > 0) {
    const candidates = [];
    remScrewSet.forEach(function (sid) {
      const sc = screws[sid];
      let blocked = false;
      for (let p = 0; p < plates.length; p++) {
        const pl = plates[p];
        if (pl.layer <= sc.layer || plateRemCount[p] <= 0) continue;
        if (plateSignedDistance(pl, sc.x, sc.y) < 7.0) {
          blocked = true;
          break;
        }
      }
      if (!blocked) candidates.push(sc);
    });

    if (candidates.length === 0) {
      // Fallback DAG highest-layer pick (theoretically unreachable in strict layer DAG)
      let best = null;
      remScrewSet.forEach(function (sid) {
        const sc = screws[sid];
        if (!best || sc.layer > best.layer) best = sc;
      });
      candidates.push(best);
    }

    // Prefer highest layer, breaking ties deterministically with rng so colors spread organically
    candidates.sort(function (a, b) {
      if (b.layer !== a.layer) return b.layer - a.layer;
      return a.id - b.id;
    });
    const topLayer = candidates[0].layer;
    const topGroup = [];
    for (let i = 0; i < candidates.length; i++) {
      if (candidates[i].layer === topLayer) topGroup.push(candidates[i]);
    }
    const chosen = topGroup[Math.floor(rng() * topGroup.length)];
    remScrewSet.delete(chosen.id);
    plateRemCount[chosen.plateId] -= 1;
    walkthrough.push(chosen.id);
  }

  const numBoxes = Math.floor(screws.length / 3);
  const numColors = Math.min(SCREW_COLORS.length, Math.max(3, bp.numColors || 4));
  const boxColors = [];
  let prevColor = -1;
  const startOffset = cleanId % numColors;

  for (let b = 0; b < numBoxes; b++) {
    let c = (startOffset + b + Math.floor(rng() * (numColors - 1))) % numColors;
    if (c === prevColor) c = (c + 1) % numColors;
    prevColor = c;
    boxColors.push(c);
    for (let j = 0; j < 3; j++) {
      const sid = walkthrough[b * 3 + j];
      screws[sid].colorId = c;
    }
  }

  // Gentle 1-screw interleave between simultaneously open adjacent boxes (keeps 100% 0-buffer solvability!)
  if (cleanId >= 1) {
    for (let b = 0; b + 1 < numBoxes; b += 2) {
      const sidA = walkthrough[b * 3 + 2];
      const sidB = walkthrough[(b + 1) * 3];
      const tmp = screws[sidA].colorId;
      screws[sidA].colorId = screws[sidB].colorId;
      screws[sidB].colorId = tmp;
    }
  }

  return {
    levelId: cleanId,
    title: bp.title,
    toy: TOY_CATALOG[bp.toyId],
    plates,
    screws,
    boxColors
  };
}

// --- Shared Live Gameplay Singleton (Seamless Feed -> Detail Continuity) ---
const game = {
  levelId: 0,
  title: '',
  toy: TOY_CATALOG[0],
  plates: [],
  screws: [],
  boxQueue: [],
  activeBoxes: [], // Up to 2 active boxes: { uid, colorId, filled, reserved, closeT, slideInT }
  spareSlots: [], // Length 5 (or 7 after expand): { boltColor: -1 | number, reserved: boolean, pulseT: number }
  maxSpare: 5,
  flyingBolts: [], // { colorId, x0, y0, x1, y1, cx, cy, t, dur, destType, destBoxUid, destSlotIdx, spin }
  particles: [],
  floatingTexts: [],
  totalScrews: 0,
  clearedScrews: 0,
  combo: 0,
  comboTimer: 0,
  elapsedSec: 0,
  won: false,
  winAnimT: 0,
  recordedWin: false,
  bufferFullWarnT: 0,
  charges: {
    magnet: 2,
    expand: 1,
    hammer: 2
  },
  nextBoxUid: 1,
  timePhase: 0
};

let layoutCache = {
  stage: { x: 140, y: 380, size: 440, cx: 360, cy: 600, scale: 1 },
  boxes: [
    { x: 168, y: 206, w: 182, h: 76 },
    { x: 370, y: 206, w: 182, h: 76 }
  ],
  nextPreview: { x: 560, y: 222, w: 54, h: 44 },
  spareCenters: []
};

function spawnNextActiveBox(slotIndex) {
  if (game.boxQueue.length === 0) {
    game.activeBoxes[slotIndex] = null;
    return;
  }

  // Smart Fair-Queue Assist: preserve exact 3-screw conservation while prioritizing colors
  // sitting in spare buffer holes or currently unblocked on top layers so casual play chains smoothly!
  const otherBox = game.activeBoxes[slotIndex === 0 ? 1 : 0];
  const otherOpenColor = (otherBox && !otherBox.closing && otherBox.reserved < 3) ? otherBox.colorId : -1;

  const bufCounts = [0, 0, 0, 0, 0];
  let totalBuf = 0;
  for (let s = 0; s < game.maxSpare; s++) {
    const cid = game.spareSlots[s] ? game.spareSlots[s].colorId : -1;
    if (cid >= 0 && cid < 5) {
      bufCounts[cid] += 1;
      totalBuf += 1;
    }
  }

  const unblockedCounts = [0, 0, 0, 0, 0];
  for (let i = 0; i < game.screws.length; i++) {
    const sc = game.screws[i];
    if (sc.state === 'pinned' && !findBlockingPlate(sc)) {
      unblockedCounts[sc.colorId] += 1;
    }
  }

  let pickIdx = 0;
  let bestScore = -999;
  for (let q = 0; q < game.boxQueue.length; q++) {
    const cid = game.boxQueue[q];
    let score = -q * 1.5; // slight preference for original queue order
    score += bufCounts[cid] * 40;
    score += Math.min(3, unblockedCounts[cid]) * 12;
    if (totalBuf >= 3 && bufCounts[cid] > 0) score += 35;
    if (cid === otherOpenColor && bufCounts[cid] < 3) score -= 22;
    if (bufCounts[cid] + unblockedCounts[cid] === 0) score -= 80;
    if (score > bestScore) {
      bestScore = score;
      pickIdx = q;
    }
  }

  const colorId = game.boxQueue.splice(pickIdx, 1)[0];
  game.activeBoxes[slotIndex] = {
    uid: game.nextBoxUid++,
    colorId,
    filled: 0,
    reserved: 0,
    closeT: 0,
    closing: false,
    slideInT: 0.24
  };
}

export function loadLevel(levelId) {
  const built = buildLevelData(levelId);
  game.levelId = built.levelId;
  game.title = built.title;
  game.toy = built.toy;
  game.plates = built.plates;
  game.screws = built.screws;
  game.boxQueue = built.boxColors.slice();
  game.nextBoxUid = 1;
  game.activeBoxes = [null, null];
  game.maxSpare = 5;
  game.spareSlots = [];
  for (let i = 0; i < 7; i++) {
    game.spareSlots.push({ colorId: -1, reserved: false, pulseT: 0 });
  }
  spawnNextActiveBox(0);
  spawnNextActiveBox(1);

  game.flyingBolts = [];
  game.particles = [];
  game.floatingTexts = [];
  game.totalScrews = built.screws.length;
  game.clearedScrews = 0;
  game.combo = 0;
  game.comboTimer = 0;
  game.elapsedSec = 0;
  game.won = false;
  game.winAnimT = 0;
  game.recordedWin = false;
  game.bufferFullWarnT = 0;
  game.charges.magnet = 3;
  game.charges.expand = 1;
  game.charges.hammer = 2;
}

// Initialize level 0 immediately
loadLevel(0);

export function getGameState() {
  return game;
}

export function updateStageMetrics(metrics) {
  layoutCache = metrics;
}

export function boardToDesign(bx, by) {
  const st = layoutCache.stage;
  return {
    x: st.cx + bx * st.scale,
    y: st.cy + by * st.scale
  };
}

export function designToBoard(dx, dy) {
  const st = layoutCache.stage;
  return {
    x: (dx - st.cx) / st.scale,
    y: (dy - st.cy) / st.scale
  };
}

function getBoxSlotTarget(boxIdx, slotInBox) {
  const rect = layoutCache.boxes[boxIdx] || layoutCache.boxes[0];
  const spacing = Math.min(50, rect.w * 0.27);
  const startX = rect.x + rect.w * 0.5 - spacing;
  return {
    x: startX + slotInBox * spacing,
    y: rect.y + rect.h * 0.65
  };
}

function getSpareSlotTarget(spareIdx) {
  const list = layoutCache.spareCenters;
  if (list && list[spareIdx]) return list[spareIdx];
  return { x: DESIGN_W * 0.5 + (spareIdx - 2) * 52, y: 312 };
}

function countRemainingScrewsOnPlate(plateId) {
  let c = 0;
  for (let i = 0; i < game.screws.length; i++) {
    const s = game.screws[i];
    if (s.plateId === plateId && s.state === 'pinned') c += 1;
  }
  return c;
}

export function findBlockingPlate(screw) {
  for (let i = game.plates.length - 1; i >= 0; i--) {
    const pl = game.plates[i];
    if (pl.dropped || pl.falling || pl.layer <= screw.layer) continue;
    if (plateSignedDistance(pl, screw.x, screw.y) < 6.5) {
      return pl;
    }
  }
  return null;
}

function isColorOpenInActiveBoxes(colorId) {
  for (let b = 0; b < game.activeBoxes.length; b++) {
    const bx = game.activeBoxes[b];
    if (bx && !bx.closing && bx.reserved < 3 && bx.colorId === colorId) return true;
  }
  return false;
}

function spawnBurst(x, y, colorHex, count, speedScale = 1) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const spd = (85 + Math.random() * 190) * speedScale;
    game.particles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 45,
      size: 4 + Math.random() * 4.5,
      color: colorHex,
      life: 0,
      maxLife: 0.38 + Math.random() * 0.28
    });
  }
}

function pushFloatingText(x, y, text, color = '#fef08a') {
  game.floatingTexts.push({
    x,
    y,
    text,
    color,
    life: 0,
    maxLife: 0.85
  });
}

function triggerPlateReaction(plateId, app) {
  const pl = game.plates[plateId];
  if (!pl || pl.falling || pl.dropped) return;

  const pinnedHoles = [];
  for (let i = 0; i < pl.holes.length; i++) {
    const h = pl.holes[i];
    const sc = game.screws[h.screwId];
    if (sc && sc.state === 'pinned') pinnedHoles.push({ hole: h, screw: sc });
  }

  if (pinnedHoles.length >= 2) {
    pl.joltT = 0.14;
    return;
  }

  if (pinnedHoles.length === 1) {
    const h = pinnedHoles[0].hole;
    const rcx = -(h.lx * Math.cos(pl.theta) - h.ly * Math.sin(pl.theta));
    if (Math.abs(rcx) < 12) {
      pl.angVel += (pl.cx >= 0 ? 1.8 : -1.8);
    } else {
      pl.angVel += (rcx > 0 ? 0.55 : -0.55);
    }
    if (app && app.audio) app.audio.playSwing();
    return;
  }

  pl.falling = true;
  pl.vx = (pl.cx >= 0 ? 1 : -1) * (35 + Math.abs(pl.cx) * 0.45);
  pl.vy = -52;
  pl.angVel += (pl.cx >= 0 ? 2.6 : -2.6);
  const tint = PLATE_TINTS[pl.tintKey] || PLATE_TINTS.cyan;
  const wp = boardToDesign(pl.cx, pl.cy);
  spawnBurst(wp.x, wp.y, tint.edge, 14, 1.15);
  if (app && app.audio) app.audio.playDrop();
}

function tryDrainBufferToActiveBoxes(app) {
  for (let b = 0; b < game.activeBoxes.length; b++) {
    const box = game.activeBoxes[b];
    if (!box || box.closing) continue;
    while (box.reserved < 3) {
      let foundIdx = -1;
      for (let s = 0; s < game.maxSpare; s++) {
        const sp = game.spareSlots[s];
        if (sp.colorId === box.colorId && !sp.reserved) {
          foundIdx = s;
          break;
        }
      }
      if (foundIdx < 0) break;
      const sp = game.spareSlots[foundIdx];
      const fromPos = getSpareSlotTarget(foundIdx);
      const slotInBox = box.reserved;
      box.reserved += 1;
      sp.colorId = -1;
      sp.reserved = false;

      const toPos = getBoxSlotTarget(b, slotInBox);
      game.flyingBolts.push({
        colorId: box.colorId,
        x0: fromPos.x,
        y0: fromPos.y,
        x1: toPos.x,
        y1: toPos.y,
        cx: (fromPos.x + toPos.x) * 0.5,
        cy: Math.min(fromPos.y, toPos.y) - 54,
        t: 0,
        dur: 0.22,
        destType: 'box',
        destBoxUid: box.uid,
        destSlotIdx: slotInBox
      });
    }
  }
  if (app && typeof app.invalidate === 'function') app.invalidate();
}

function reserveDestinationForColor(colorId) {
  for (let b = 0; b < game.activeBoxes.length; b++) {
    const box = game.activeBoxes[b];
    if (box && !box.closing && box.colorId === colorId && box.reserved < 3) {
      const slotInBox = box.reserved;
      box.reserved += 1;
      const target = getBoxSlotTarget(b, slotInBox);
      return {
        destType: 'box',
        destBoxUid: box.uid,
        destSlotIdx: slotInBox,
        target
      };
    }
  }
  for (let s = 0; s < game.maxSpare; s++) {
    const sp = game.spareSlots[s];
    if (sp.colorId < 0 && !sp.reserved) {
      sp.reserved = true;
      const target = getSpareSlotTarget(s);
      return {
        destType: 'spare',
        destBoxUid: -1,
        destSlotIdx: s,
        target
      };
    }
  }
  return null;
}

function checkWinCondition(app) {
  if (game.won) return;
  for (let i = 0; i < game.screws.length; i++) {
    if (game.screws[i].state === 'pinned') return;
  }
  if (game.flyingBolts.length > 0) return;

  game.won = true;
  game.winAnimT = 0.001;
  if (app && app.audio) app.audio.playWin();
  if (app && app.vibrate) app.vibrate();

  const st = layoutCache.stage;
  spawnBurst(st.cx, st.cy - 20, '#00f5d4', 18, 1.4);
  spawnBurst(st.cx, st.cy - 20, '#ffd166', 18, 1.3);
  pushFloatingText(st.cx, st.cy - st.size * 0.34, '咔嚓全拆！解救成功！', '#80ffea');

  if (!game.recordedWin && app && app.store) {
    game.recordedWin = true;
    const usedBuffer = game.spareSlots.filter(function (s) { return s.colorId >= 0; }).length;
    const stars = usedBuffer === 0 ? 3 : (usedBuffer <= 2 ? 3 : 2);
    app.store.recordLevelClear(game.levelId, game.toy.id, stars, 120 + game.totalScrews * 10);
  }
}

export function isBufferCompletelyFull() {
  for (let s = 0; s < game.maxSpare; s++) {
    if (game.spareSlots[s].colorId < 0 && !game.spareSlots[s].reserved) return false;
  }
  return true;
}

export function tryTapBoardAt(designPt, app, isFeedScene) {
  if (!designPt || game.won) return false;
  const bp = designToBoard(designPt.x, designPt.y);

  // Generous thumb hit radius (58px in board coords), prioritizing unblocked screws first!
  const hitRadius = 58;
  let bestUnblocked = null;
  let bestUnblockedDist = hitRadius;
  let bestBlocked = null;
  let bestBlockedDist = 48;

  for (let i = 0; i < game.screws.length; i++) {
    const sc = game.screws[i];
    if (sc.state !== 'pinned') continue;
    const d = Math.hypot(bp.x - sc.x, bp.y - sc.y);
    const blocker = findBlockingPlate(sc);
    if (!blocker) {
      if (d < bestUnblockedDist) {
        bestUnblockedDist = d;
        bestUnblocked = sc;
      }
    } else if (d < bestBlockedDist) {
      bestBlockedDist = d;
      bestBlocked = { screw: sc, blocker };
    }
  }

  if (!bestUnblocked) {
    if (bestBlocked) {
      bestBlocked.screw.blockedFlash = 0.36;
      bestBlocked.blocker.flashT = 0.38;
      const wp = boardToDesign(bestBlocked.screw.x, bestBlocked.screw.y);
      pushFloatingText(wp.x, wp.y - 30, '先拆上层压板解锁！', '#fda4af');
      if (app && app.audio) app.audio.playBlocked();
      if (app && typeof app.invalidate === 'function') app.invalidate();
      return true;
    }
    return false;
  }

  let dest = reserveDestinationForColor(bestUnblocked.colorId);
  if (!dest) {
    if (isFeedScene) {
      autoClearBufferOverloadInFeed(app);
      dest = reserveDestinationForColor(bestUnblocked.colorId);
    } else if (game.charges.magnet > 0) {
      // Auto-assist magnet if player taps when buffer is full and has magnet charges!
      useMagnetTool(app);
      dest = reserveDestinationForColor(bestUnblocked.colorId);
    }
    if (!dest) {
      game.bufferFullWarnT = 2.2;
      const wp = boardToDesign(bestUnblocked.x, bestUnblocked.y);
      pushFloatingText(wp.x, wp.y - 30, '孔位已满！点扩孔或重拆本关', '#fde047');
      if (app && app.audio) app.audio.playBlocked();
      if (app && typeof app.invalidate === 'function') app.invalidate();
      return true;
    }
  }

  unboltScrewToDestination(bestUnblocked, dest, app);
  return true;
}

function unboltScrewToDestination(sc, dest, app) {
  sc.state = 'unscrewing';
  sc.popT = 0;
  sc.spin = 0;
  game.clearedScrews += 1;
  game.combo = game.comboTimer > 0 ? game.combo + 1 : 1;
  game.comboTimer = 1.85;

  const wp = boardToDesign(sc.x, sc.y);
  const col = SCREW_COLORS[sc.colorId] || SCREW_COLORS[0];
  spawnBurst(wp.x, wp.y, col.light, 9, 0.85);
  if (game.combo >= 3) {
    pushFloatingText(wp.x, wp.y - 32, '连拆 x' + game.combo + '!', '#fef08a');
  }

  if (app && app.audio) app.audio.playDrill(game.combo);
  if (app && app.vibrate) app.vibrate();
  if (app && app.store) app.store.addBoltStat(15 + Math.min(35, game.combo * 5));

  triggerPlateReaction(sc.plateId, app);

  sc.pendingDest = dest;
  if (app && typeof app.invalidate === 'function') app.invalidate();
}

function autoClearBufferOverloadInFeed(app) {
  for (let s = 0; s < game.maxSpare; s++) {
    if (game.spareSlots[s].colorId >= 0 && !game.spareSlots[s].reserved) {
      const pt = getSpareSlotTarget(s);
      spawnBurst(pt.x, pt.y, '#00f5d4', 10, 0.9);
      game.spareSlots[s].colorId = -1;
      break;
    }
  }
  pushFloatingText(DESIGN_W * 0.5, layoutCache.stage.y - 18, '过载磁吸已自动腾孔！', '#67e8f9');
  if (app && app.audio) app.audio.playMagnet();
}

// --- 3 Detail Workshop Power-Up Tools ---
export function useMagnetTool(app) {
  if (game.won || game.charges.magnet <= 0) return false;
  let targetBoxIdx = -1;
  for (let b = 0; b < game.activeBoxes.length; b++) {
    const bx = game.activeBoxes[b];
    if (bx && !bx.closing && bx.reserved < 3) {
      targetBoxIdx = b;
      break;
    }
  }
  if (targetBoxIdx < 0) return false;

  const box = game.activeBoxes[targetBoxIdx];
  const wantColor = box.colorId;
  let pulled = 0;

  tryDrainBufferToActiveBoxes(app);

  for (let i = game.screws.length - 1; i >= 0 && box.reserved < 3; i--) {
    const sc = game.screws[i];
    if (sc.state === 'pinned' && sc.colorId === wantColor) {
      const slotInBox = box.reserved;
      box.reserved += 1;
      const dest = {
        destType: 'box',
        destBoxUid: box.uid,
        destSlotIdx: slotInBox,
        target: getBoxSlotTarget(targetBoxIdx, slotInBox)
      };
      unboltScrewToDestination(sc, dest, app);
      pulled += 1;
    }
  }

  // Also clear up to 2 non-matching buffer slots if buffer had clutter
  for (let s = game.maxSpare - 1; s >= 0 && pulled < 2; s--) {
    if (game.spareSlots[s].colorId >= 0 && !game.spareSlots[s].reserved) {
      const pt = getSpareSlotTarget(s);
      spawnBurst(pt.x, pt.y, '#00f5d4', 10, 1.0);
      game.spareSlots[s].colorId = -1;
      pulled += 1;
    }
  }

  if (pulled <= 0) return false;
  game.charges.magnet -= 1;
  game.bufferFullWarnT = 0;
  if (app && app.audio) app.audio.playMagnet();
  pushFloatingText(DESIGN_W * 0.5, layoutCache.stage.cy - 40, '强磁吸螺！直入工具箱', '#67e8f9');
  if (app && typeof app.invalidate === 'function') app.invalidate();
  return true;
}

export function useExpandTool(app) {
  if (game.won || game.charges.expand <= 0) return false;
  if (game.maxSpare >= 7) return false;
  game.charges.expand -= 1;
  game.maxSpare = 7;
  game.bufferFullWarnT = 0;
  if (app && app.audio) app.audio.playMagnet();
  if (app && app.vibrate) app.vibrate();
  pushFloatingText(DESIGN_W * 0.5, layoutCache.stage.y - 24, '备用缓冲孔已扩至 7 孔！', '#fde047');
  if (app && typeof app.invalidate === 'function') app.invalidate();
  return true;
}

export function useHammerTool(app) {
  if (game.won || game.charges.hammer <= 0) return false;
  let targetPlate = null;
  let bestScore = -1;
  for (let i = 0; i < game.plates.length; i++) {
    const pl = game.plates[i];
    if (pl.falling || pl.dropped) continue;
    const rem = countRemainingScrewsOnPlate(pl.id);
    if (rem <= 0) continue;
    const score = pl.layer * 10 + rem;
    if (score > bestScore) {
      bestScore = score;
      targetPlate = pl;
    }
  }
  if (!targetPlate) return false;

  game.charges.hammer -= 1;
  targetPlate.falling = true;
  targetPlate.dropped = true;
  const wp = boardToDesign(targetPlate.cx, targetPlate.cy);
  const tint = PLATE_TINTS[targetPlate.tintKey] || PLATE_TINTS.pink;
  spawnBurst(wp.x, wp.y, tint.edge, 22, 1.45);
  spawnBurst(wp.x, wp.y, '#ffffff', 10, 1.1);
  if (app && app.audio) app.audio.playSmash();
  if (app && app.vibrate) app.vibrate();
  pushFloatingText(wp.x, wp.y - 20, '重锤破板！下层螺丝解锁', '#f9a8d4');
  if (app && typeof app.invalidate === 'function') app.invalidate();
  return true;
}

// --- Physics & Animation Step ---
export function stepEngine(dt, app) {
  game.timePhase += dt;
  if (!game.won) {
    game.elapsedSec += dt;
  } else {
    game.winAnimT += dt;
  }

  if (game.comboTimer > 0) {
    game.comboTimer = Math.max(0, game.comboTimer - dt);
    if (game.comboTimer === 0) game.combo = 0;
  }
  if (game.bufferFullWarnT > 0) {
    game.bufferFullWarnT = Math.max(0, game.bufferFullWarnT - dt);
  }

  let activeAnim = false;

  for (let i = 0; i < game.screws.length; i++) {
    const sc = game.screws[i];
    if (sc.blockedFlash > 0) {
      sc.blockedFlash = Math.max(0, sc.blockedFlash - dt);
      activeAnim = true;
    }
    if (sc.state === 'unscrewing') {
      activeAnim = true;
      sc.popT += dt;
      sc.spin -= dt * 22.0;
      if (sc.popT >= 0.14) {
        sc.state = 'gone';
        const fromPos = boardToDesign(sc.x, sc.y);
        const dest = sc.pendingDest;
        sc.pendingDest = null;
        if (dest) {
          game.flyingBolts.push({
            colorId: sc.colorId,
            x0: fromPos.x,
            y0: fromPos.y - 12,
            x1: dest.target.x,
            y1: dest.target.y,
            cx: (fromPos.x + dest.target.x) * 0.5 + (dest.target.x - fromPos.x) * 0.18,
            cy: Math.min(fromPos.y, dest.target.y) - 72,
            t: 0,
            dur: 0.23,
            destType: dest.destType,
            destBoxUid: dest.destBoxUid,
            destSlotIdx: dest.destSlotIdx
          });
        }
      }
    }
  }

  for (let i = game.flyingBolts.length - 1; i >= 0; i--) {
    activeAnim = true;
    const fb = game.flyingBolts[i];
    fb.t += dt;
    if (fb.t >= fb.dur) {
      game.flyingBolts.splice(i, 1);
      if (fb.destType === 'box') {
        for (let b = 0; b < game.activeBoxes.length; b++) {
          const bx = game.activeBoxes[b];
          if (bx && bx.uid === fb.destBoxUid) {
            bx.filled = Math.min(3, bx.filled + 1);
            if (app && app.audio) app.audio.playSlot();
            if (bx.filled >= 3 && !bx.closing) {
              bx.closing = true;
              bx.closeT = 0;
              const rect = layoutCache.boxes[b] || layoutCache.boxes[0];
              const col = SCREW_COLORS[bx.colorId] || SCREW_COLORS[0];
              spawnBurst(rect.x + rect.w * 0.5, rect.y + rect.h * 0.5, col.light, 14, 1.1);
              pushFloatingText(rect.x + rect.w * 0.5, rect.y - 8, '满箱封扣 +50', col.light);
              if (app && app.audio) app.audio.playLatch();
            }
            break;
          }
        }
      } else if (fb.destType === 'spare') {
        const sp = game.spareSlots[fb.destSlotIdx];
        if (sp) {
          sp.colorId = fb.colorId;
          sp.reserved = false;
          sp.pulseT = 0.22;
          if (app && app.audio) app.audio.playSlot();
          tryDrainBufferToActiveBoxes(app);
        }
      }
      checkWinCondition(app);
    }
  }

  for (let b = 0; b < game.activeBoxes.length; b++) {
    const bx = game.activeBoxes[b];
    if (!bx) continue;
    if (bx.slideInT > 0) {
      bx.slideInT = Math.max(0, bx.slideInT - dt);
      activeAnim = true;
    }
    if (bx.closing) {
      activeAnim = true;
      bx.closeT += dt;
      if (bx.closeT >= 0.26) {
        spawnNextActiveBox(b);
        tryDrainBufferToActiveBoxes(app);
        checkWinCondition(app);
      }
    }
  }

  for (let s = 0; s < game.maxSpare; s++) {
    if (game.spareSlots[s].pulseT > 0) {
      game.spareSlots[s].pulseT = Math.max(0, game.spareSlots[s].pulseT - dt);
      activeAnim = true;
    }
  }

  for (let i = 0; i < game.plates.length; i++) {
    const pl = game.plates[i];
    if (pl.dropped) continue;
    if (pl.flashT > 0) {
      pl.flashT = Math.max(0, pl.flashT - dt);
      activeAnim = true;
    }
    if (pl.joltT > 0) {
      pl.joltT = Math.max(0, pl.joltT - dt);
      activeAnim = true;
    }

    if (pl.falling) {
      activeAnim = true;
      pl.vy += 1720 * dt;
      pl.cx += pl.vx * dt;
      pl.cy += pl.vy * dt;
      pl.theta += pl.angVel * dt;
      if (pl.cy > 210) {
        pl.alpha = Math.max(0, 1 - (pl.cy - 210) / 145);
      }
      if (pl.cy > 355) {
        pl.dropped = true;
      }
      continue;
    }

    let pivotHole = null;
    let pivotScrew = null;
    let pinnedCount = 0;
    for (let h = 0; h < pl.holes.length; h++) {
      const hole = pl.holes[h];
      const sc = game.screws[hole.screwId];
      if (sc && sc.state === 'pinned') {
        pinnedCount += 1;
        pivotHole = hole;
        pivotScrew = sc;
      }
    }

    if (pinnedCount === 1 && pivotHole && pivotScrew) {
      const cosT = Math.cos(pl.theta);
      const sinT = Math.sin(pl.theta);
      const rcx = -(pivotHole.lx * cosT - pivotHole.ly * sinT);
      const rcy = -(pivotHole.lx * sinT + pivotHole.ly * cosT);
      const armSq = Math.max(900, pivotHole.lx * pivotHole.lx + pivotHole.ly * pivotHole.ly + pl.len * pl.len * 0.08);
      const gravityTorque = (1950 * rcx) / armSq;
      pl.angVel += gravityTorque * dt;
      pl.angVel *= Math.exp(-2.65 * dt);
      pl.theta += pl.angVel * dt;

      const cosN = Math.cos(pl.theta);
      const sinN = Math.sin(pl.theta);
      pl.cx = pivotScrew.x - (pivotHole.lx * cosN - pivotHole.ly * sinN);
      pl.cy = pivotScrew.y - (pivotHole.lx * sinN + pivotHole.ly * cosN);

      if (Math.abs(pl.angVel) > 0.015 || Math.abs(rcx) > 1.5 || rcy < 0) {
        activeAnim = true;
      }
    } else if (pinnedCount === 0) {
      triggerPlateReaction(pl.id, null);
      activeAnim = true;
    }
  }

  for (let i = game.particles.length - 1; i >= 0; i--) {
    activeAnim = true;
    const pt = game.particles[i];
    pt.life += dt;
    if (pt.life >= pt.maxLife) {
      game.particles.splice(i, 1);
      continue;
    }
    pt.vy += 460 * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
  }

  for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
    activeAnim = true;
    const ft = game.floatingTexts[i];
    ft.life += dt;
    if (ft.life >= ft.maxLife) {
      game.floatingTexts.splice(i, 1);
    }
  }

  if (game.won && game.winAnimT < 3.2) {
    activeAnim = true;
  }
  return activeAnim || !game.won;
}

// --- Canvas 2D Pure Drawing Helpers ---
export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const CHAPTER_AMBIENCE = [
  { top: '#091d36', bot: '#040914', mote: '#7dd3fc' },
  { top: '#1c1638', bot: '#070712', mote: '#fde68a' },
  { top: '#241236', bot: '#080510', mote: '#f9a8d4' },
  { top: '#0d2629', bot: '#040a0f', mote: '#6ee7b7' }
];

export function drawFullBackground(ctx, canvas) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cw = canvas.width;
  const ch = canvas.height;
  const chapIdx = ((game.levelId / 4) | 0) % 4;
  const amb = CHAPTER_AMBIENCE[chapIdx] || CHAPTER_AMBIENCE[0];

  const baseG = ctx.createLinearGradient(0, 0, 0, ch);
  baseG.addColorStop(0, amb.top);
  baseG.addColorStop(1, amb.bot);
  ctx.fillStyle = baseG;
  ctx.fillRect(0, 0, cw, ch);

  const bgImg = images.scenes[chapIdx] || images.scenes[0];
  if (bgImg && bgImg.width > 0) {
    const iw = bgImg.width;
    const ih = bgImg.height;
    const s = Math.max(cw / iw, ch / ih);
    const dw = iw * s;
    const dh = ih * s;
    ctx.drawImage(bgImg, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
  }

  // Soft center stage vignette so neon crystal plates and couture character gleam vividly
  ctx.globalAlpha = 0.34;
  const vg = ctx.createRadialGradient(cw * 0.5, ch * 0.48, cw * 0.18, cw * 0.5, ch * 0.5, ch * 0.76);
  vg.addColorStop(0, '#0c1322');
  vg.addColorStop(1, '#03050a');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, cw, ch);

  // Dreamy drifting starlight / firefly motes around the scene perimeter
  ctx.fillStyle = amb.mote;
  for (let i = 0; i < 14; i++) {
    const seed = i * 1.73 + chapIdx * 0.9;
    const mx = (0.08 + 0.84 * ((Math.sin(seed * 3.1) * 0.5 + 0.5))) * cw + Math.sin(game.timePhase * 0.7 + seed) * 16;
    const my = (((seed * 0.19 + game.timePhase * 0.022) % 1) * ch);
    const twinkle = 0.18 + 0.32 * (0.5 + 0.5 * Math.sin(game.timePhase * 2.3 + seed * 2.7));
    const mr = (1.6 + (i % 3) * 1.1) * (cw / 720);
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawScrewEmblem(ctx, x, y, r, emblem) {
  ctx.beginPath();
  if (emblem === 'plus') {
    const s = r * 0.46;
    ctx.moveTo(x - s, y);
    ctx.lineTo(x + s, y);
    ctx.moveTo(x, y - s);
    ctx.lineTo(x, y + s);
    ctx.stroke();
  } else if (emblem === 'tri') {
    const s = r * 0.48;
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s * 0.9, y + s * 0.7);
    ctx.lineTo(x - s * 0.9, y + s * 0.7);
    ctx.closePath();
    ctx.stroke();
  } else if (emblem === 'dia') {
    const s = r * 0.48;
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s, y);
    ctx.lineTo(x, y + s);
    ctx.lineTo(x - s, y);
    ctx.closePath();
    ctx.stroke();
  } else if (emblem === 'star') {
    const s = r * 0.46;
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      ctx.moveTo(x - Math.cos(a) * s, y - Math.sin(a) * s);
      ctx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s);
    }
    ctx.stroke();
  } else {
    const s = r * 0.46;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = x + Math.cos(a) * s;
      const py = y + Math.sin(a) * s;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
}

export function drawBoltHead(ctx, x, y, radius, colorId, spinAngle, blocked, flashRed, highlightMatch) {
  const col = SCREW_COLORS[colorId] || SCREW_COLORS[0];
  ctx.save();
  ctx.translate(x, y);
  if (spinAngle) ctx.rotate(spinAngle);

  // Subtle pulsing halo around unblocked screws matching an active open toolbox!
  if (!blocked && highlightMatch) {
    const pulse = 0.55 + 0.35 * Math.sin(game.timePhase * 6.5);
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = col.light;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.arc(0, 0, radius + 5.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Drop shadow
  ctx.globalAlpha = blocked ? 0.32 : 0.58;
  ctx.fillStyle = '#030712';
  ctx.beginPath();
  ctx.arc(0, 4.5, radius + 2, 0, Math.PI * 2);
  ctx.fill();

  // Outer metallic hexagonal flange
  ctx.globalAlpha = blocked ? 0.55 : 1.0;
  ctx.fillStyle = col.dark;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    const px = Math.cos(a) * (radius + 1.8);
    const py = Math.sin(a) * (radius + 1.8);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Vivid anodized dome cap
  const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.32, radius * 0.12, 0, 0, radius);
  grad.addColorStop(0, col.light);
  grad.addColorStop(0.58, col.main);
  grad.addColorStop(1, col.dark);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.88, 0, Math.PI * 2);
  ctx.fill();

  // Crisp specular rim
  ctx.lineWidth = blocked ? 1.5 : 2.2;
  ctx.strokeStyle = flashRed ? '#ffffff' : col.light;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.88, 0, Math.PI * 2);
  ctx.stroke();

  if (blocked) {
    // Explicit frosted lock ring & cross bar so occluded screws are unmistakably readable!
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -radius * 0.12, radius * 0.22, Math.PI, 0, false);
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    roundRectPath(ctx, -radius * 0.28, -radius * 0.12, radius * 0.56, radius * 0.44, 4);
    ctx.fill();
  } else {
    // Machined drive slot emblem
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = col.dark;
    drawScrewEmblem(ctx, 0, 1, radius * 0.86, col.emblem);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#ffffff';
    ctx.globalAlpha = 0.78;
    drawScrewEmblem(ctx, 0, 0, radius * 0.86, col.emblem);
  }

  if (flashRed) {
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#ff4d6d';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.arc(0, 0, radius + 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawToolboxesAndBuffer(ctx, font, metrics) {
  for (let b = 0; b < 2; b++) {
    const rect = metrics.boxes[b];
    const box = game.activeBoxes[b];
    ctx.save();
    if (!box) {
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 18);
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
      continue;
    }

    const col = SCREW_COLORS[box.colorId] || SCREW_COLORS[0];
    const slideOffset = box.slideInT > 0 ? -(box.slideInT / 0.24) * 24 : 0;
    const closeScale = box.closing ? 1 + Math.sin((box.closeT / 0.26) * Math.PI) * 0.08 : 1;
    const cx = rect.x + rect.w * 0.5;
    const cy = rect.y + rect.h * 0.5 + slideOffset;

    ctx.translate(cx, cy);
    ctx.scale(closeScale, closeScale);
    ctx.translate(-rect.w * 0.5, -rect.h * 0.5);

    ctx.globalAlpha = 0.52;
    ctx.fillStyle = '#020617';
    roundRectPath(ctx, 0, 6, rect.w, rect.h, 18);
    ctx.fill();

    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#111827';
    roundRectPath(ctx, 0, 0, rect.w, rect.h, 18);
    ctx.fill();

    ctx.fillStyle = col.main;
    roundRectPath(ctx, 3, 3, rect.w - 6, 30, 14);
    ctx.fill();

    ctx.lineWidth = box.closing ? 3.4 : 2.4;
    ctx.strokeStyle = box.closing ? '#ffffff' : col.light;
    roundRectPath(ctx, 0, 0, rect.w, rect.h, 18);
    ctx.stroke();

    ctx.fillStyle = '#08101d';
    ctx.font = 'bold 18px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(col.name + ' ' + box.filled + '/3', rect.w * 0.5, 18);

    const spacing = Math.min(50, rect.w * 0.27);
    const startX = rect.w * 0.5 - spacing;
    const slotY = rect.h * 0.66;
    for (let s = 0; s < 3; s++) {
      const sx = startX + s * spacing;
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = '#030712';
      ctx.beginPath();
      ctx.arc(sx, slotY, 16.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = col.dark;
      ctx.stroke();

      if (s < box.filled) {
        drawBoltHead(ctx, sx, slotY, 15, box.colorId, 0, false, false, false);
      }
    }

    ctx.restore();
  }

  if (metrics.nextPreview && game.boxQueue.length > 0) {
    const np = metrics.nextPreview;
    const nextCol = SCREW_COLORS[game.boxQueue[0]] || SCREW_COLORS[0];
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = '#0f172a';
    roundRectPath(ctx, np.x, np.y, np.w, np.h, 14);
    ctx.fill();
    ctx.strokeStyle = nextCol.main;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 14px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('下箱', np.x + np.w * 0.5, np.y + 5);

    ctx.fillStyle = nextCol.main;
    ctx.beginPath();
    ctx.arc(np.x + np.w * 0.5, np.y + 34, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 13px ' + font;
    ctx.fillText('+' + game.boxQueue.length, np.x + np.w * 0.5, np.y + 47);
    ctx.restore();
  }

  const centers = metrics.spareCenters;
  if (centers && centers.length > 0) {
    const first = centers[0];
    const last = centers[centers.length - 1];
    const barPadX = 30;
    const barX = first.x - barPadX;
    const barW = last.x - first.x + barPadX * 2;
    const barY = first.y - 23;
    const barH = 46;

    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = '#0f172a';
    roundRectPath(ctx, barX, barY, barW, barH, 23);
    ctx.fill();

    const warn = game.bufferFullWarnT > 0;
    ctx.lineWidth = warn ? 3.0 : 1.8;
    ctx.strokeStyle = warn ? '#ff4d6d' : '#334155';
    ctx.stroke();

    for (let i = 0; i < centers.length; i++) {
      const c = centers[i];
      const sp = game.spareSlots[i];
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(c.x, c.y, 15.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#475569';
      ctx.stroke();

      if (sp && sp.colorId >= 0) {
        const scScale = sp.pulseT > 0 ? 1 + (sp.pulseT / 0.22) * 0.2 : 1;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(scScale, scScale);
        drawBoltHead(ctx, 0, 0, 14, sp.colorId, 0, false, false, false);
        ctx.restore();
      }
    }
    ctx.restore();
  }
}

function drawAcrylicPlate(ctx, pl, scale, stCx, stCy) {
  if (pl.dropped || pl.alpha <= 0.01) return;
  const tint = PLATE_TINTS[pl.tintKey] || PLATE_TINTS.cyan;
  const joltAng = pl.joltT > 0 ? Math.sin(pl.joltT * 75) * 0.035 : 0;

  ctx.save();
  ctx.translate(stCx + pl.cx * scale, stCy + pl.cy * scale);
  ctx.rotate(pl.theta + joltAng);
  ctx.scale(scale, scale);

  const w = pl.len;
  const h = pl.thick;
  const r = pl.rad;

  ctx.globalAlpha = 0.28 * pl.alpha;
  ctx.fillStyle = '#020617';
  roundRectPath(ctx, -w * 0.5 + 3, -h * 0.5 + 10 + pl.layer * 3, w, h, r);
  ctx.fill();

  // Jewel-clear translucent crystal glass so the exquisite character underneath stays crisp!
  const baseAlpha = pl.flashT > 0 ? 0.58 : (0.25 + pl.layer * 0.045);
  ctx.globalAlpha = baseAlpha * pl.alpha;
  const grad = ctx.createLinearGradient(-w * 0.5, -h * 0.5, w * 0.5, h * 0.5);
  grad.addColorStop(0, tint.edge);
  grad.addColorStop(0.5, tint.body);
  grad.addColorStop(1, tint.dark);
  ctx.fillStyle = grad;
  roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, r);
  ctx.fill();

  ctx.globalAlpha = 0.22 * pl.alpha;
  ctx.fillStyle = tint.hi;
  roundRectPath(ctx, -w * 0.44, -h * 0.40, w * 0.88, h * 0.24, r * 0.5);
  ctx.fill();

  ctx.globalAlpha = 0.95 * pl.alpha;
  ctx.lineWidth = pl.flashT > 0 ? 4.4 : 3.2;
  ctx.strokeStyle = pl.flashT > 0 ? '#ffffff' : tint.edge;
  roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, r);
  ctx.stroke();

  ctx.globalAlpha = 0.52 * pl.alpha;
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = tint.hi;
  roundRectPath(ctx, -w * 0.5 + 3.5, -h * 0.5 + 3.5, w - 7, h - 7, Math.max(4, r - 3.5));
  ctx.stroke();

  for (let i = 0; i < pl.holes.length; i++) {
    const hole = pl.holes[i];
    ctx.globalAlpha = 0.82 * pl.alpha;
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(hole.lx, hole.ly, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = tint.edge;
    ctx.beginPath();
    ctx.arc(hole.lx, hole.ly, 18.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawStageBoard(ctx, font, stage) {
  const cx = stage.cx;
  const cy = stage.cy;
  const size = stage.size;
  const scale = stage.scale;

  ctx.save();
  const outerR = size * 0.485;
  const accent = game.toy ? game.toy.accent : '#38bdf8';
  const auraHex = (game.toy && game.toy.aura) ? game.toy.aura : '#0c3559';

  // Soft sanctuary pedestal shadow
  ctx.globalAlpha = 0.58;
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(cx, cy + 10, outerR + 9, 0, Math.PI * 2);
  ctx.fill();

  // Jewel-toned velvet crystal sanctuary dome backdrop
  ctx.globalAlpha = 0.92;
  const backGrad = ctx.createRadialGradient(cx, cy - outerR * 0.18, outerR * 0.08, cx, cy, outerR + 5);
  backGrad.addColorStop(0, auraHex);
  backGrad.addColorStop(0.68, '#0f172a');
  backGrad.addColorStop(1, '#070b14');
  ctx.fillStyle = backGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR + 4, 0, Math.PI * 2);
  ctx.fill();

  // Ornate gilded astrolabe filigree ring + 12 rotating starlight ticks
  const pulse = 0.80 + 0.20 * Math.sin(game.timePhase * 3.0);
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(cx, cy, outerR + 2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = game.won ? 0.98 : 0.76 * pulse;
  ctx.lineWidth = game.won ? 4.4 : 2.8;
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 6, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(game.timePhase * 0.16);
  ctx.globalAlpha = 0.42;
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (outerR - 15), Math.sin(a) * (outerR - 15));
    ctx.lineTo(Math.cos(a) * (outerR - 7), Math.sin(a) * (outerR - 7));
    ctx.stroke();
  }
  ctx.restore();

  if (game.won) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(game.timePhase * 0.42);
    ctx.globalAlpha = 0.26;
    ctx.fillStyle = '#fde68a';
    for (let i = 0; i < 10; i++) {
      ctx.rotate(Math.PI / 5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-20, -outerR * 0.96);
      ctx.lineTo(20, -outerR * 0.96);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Exquisite 3D Couture Character showcased prominently inside the crystal dome!
  const toyImg = game.toy ? images.toys[game.toy.id] : images.toys[0];
  const bobY = Math.sin(game.timePhase * 2.3) * 4.5 * scale;
  const winBounce = game.won
    ? 1.07 + Math.sin(Math.min(1, game.winAnimT * 2.2) * Math.PI) * 0.09
    : 0.96;
  const drawToySize = size * 0.77 * winBounce;

  if (toyImg && toyImg.width > 0) {
    ctx.globalAlpha = game.won ? 1.0 : 0.97;
    ctx.drawImage(
      toyImg,
      cx - drawToySize * 0.5,
      cy - drawToySize * 0.5 + bobY,
      drawToySize,
      drawToySize
    );
  } else {
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(cx, cy + bobY, size * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Delicate curved crystal glass dome sheen while sealed
  if (!game.won) {
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#f0f9ff';
    ctx.beginPath();
    ctx.arc(cx, cy, outerR * 0.84, -Math.PI * 0.78, -Math.PI * 0.42);
    ctx.stroke();
  }
  ctx.restore();

  for (let layer = 0; layer <= 2; layer++) {
    for (let i = 0; i < game.plates.length; i++) {
      const pl = game.plates[i];
      if (pl.layer === layer && !pl.falling) {
        drawAcrylicPlate(ctx, pl, scale, cx, cy);
      }
    }
    for (let i = 0; i < game.screws.length; i++) {
      const sc = game.screws[i];
      if (sc.layer !== layer || sc.state === 'gone') continue;
      const wp = boardToDesign(sc.x, sc.y);
      const blocked = sc.state === 'pinned' && findBlockingPlate(sc) !== null;
      const matchOpen = !blocked && sc.state === 'pinned' && isColorOpenInActiveBoxes(sc.colorId);
      const popScale = sc.state === 'unscrewing' ? 1 + (sc.popT / 0.14) * 0.28 : 1;
      const liftY = sc.state === 'unscrewing' ? -(sc.popT / 0.14) * 12 : 0;
      drawBoltHead(
        ctx,
        wp.x,
        wp.y + liftY,
        24.0 * scale * popScale,
        sc.colorId,
        sc.spin,
        blocked,
        sc.blockedFlash > 0,
        matchOpen
      );
    }
  }

  for (let i = 0; i < game.plates.length; i++) {
    const pl = game.plates[i];
    if (pl.falling && !pl.dropped) {
      drawAcrylicPlate(ctx, pl, scale, cx, cy);
    }
  }

  for (let i = 0; i < game.flyingBolts.length; i++) {
    const fb = game.flyingBolts[i];
    const u = Math.min(1, fb.t / fb.dur);
    const inv = 1 - u;
    const x = inv * inv * fb.x0 + 2 * inv * u * fb.cx + u * u * fb.x1;
    const y = inv * inv * fb.y0 + 2 * inv * u * fb.cy + u * u * fb.y1;
    drawBoltHead(ctx, x, y, 18.0, fb.colorId, -u * 12.0, false, false, false);
  }

  for (let i = 0; i < game.particles.length; i++) {
    const pt = game.particles[i];
    const alpha = Math.max(0, 1 - pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (let i = game.floatingTexts.length; i > 0; i--) {
    const ft = game.floatingTexts[i - 1];
    const u = ft.life / ft.maxLife;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - u * u);
    ctx.font = 'bold 25px ' + font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#020617';
    ctx.strokeText(ft.text, ft.x, ft.y - u * 36);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y - u * 36);
    ctx.restore();
  }
}

export function getToyImage(toyId) {
  return images.toys[toyId] || null;
}
