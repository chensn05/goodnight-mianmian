// 梦境关卡：手绘素材组件化的平台跳跃
import { P, rr, circle, ellipse, drawAntelope, star4, star5 } from './draw.js'
import mmIdleUrl from './assets/sprites/mm_idle.png'
import mmRun1Url from './assets/sprites/mm_run1.png'
import mmRun2Url from './assets/sprites/mm_run2.png'
import mmJumpUrl from './assets/sprites/mm_jump.png'
import cloudUrl from './assets/sprites/cloud.png'
import islandUrl from './assets/sprites/island.png'
import starBigUrl from './assets/sprites/star_big.png'
import starSmallUrl from './assets/sprites/star_small.png'

// 素材加载
const SPR = {}
function loadSpr(key, url) {
  const img = new Image()
  img.onload = () => { SPR[key] = img }
  img.src = url
}
loadSpr('idle', mmIdleUrl)
loadSpr('run1', mmRun1Url)
loadSpr('run2', mmRun2Url)
loadSpr('jump', mmJumpUrl)
loadSpr('cloud', cloudUrl)
loadSpr('island', islandUrl)
loadSpr('starBig', starBigUrl)
loadSpr('starSmall', starSmallUrl)

const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'
const GRAV = 2200, JUMP_V = -760, MOVE_V = 200, DOUBLE = 0.82

// 关卡主题：配色 + 天气
const THEMES = {
  night:  { sky: ['#2A2450', '#4A3F7A', '#6B5A96'], cloudFilter: 'none',                    weather: null,   starAlpha: 1 },
  dusk:   { sky: ['#3D3565', '#8B6B9E', '#D99BA8'], cloudFilter: 'hue-rotate(-8deg)',        weather: null,   starAlpha: 0.85 },
  rain:   { sky: ['#232040', '#3A3555', '#4A4668'], cloudFilter: 'brightness(0.88)',         weather: 'rain', starAlpha: 0.45 },
  snow:   { sky: ['#2E2A4A', '#55507E', '#7A76A0'], cloudFilter: 'brightness(1.06)',         weather: 'snow', starAlpha: 0.9 },
  storm:  { sky: ['#1E1A33', '#2E2A4A', '#403A5C'], cloudFilter: 'brightness(0.82)',         weather: 'rain', starAlpha: 0.3 },
  aurora: { sky: ['#1F2440', '#2E3A5C', '#4A5A80'], cloudFilter: 'hue-rotate(14deg)',        weather: null,   starAlpha: 1 },
  dawn:   { sky: ['#5A4E85', '#D98CA0', '#F5C896'], cloudFilter: 'none',                     weather: null,   starAlpha: 0.65 },
}
// 每关的主题
const LEVEL_THEME = {
  1: 'night', 2: 'night', 3: 'aurora', 4: 'dusk', 5: 'night',
  6: 'rain', 7: 'storm', 8: 'snow', 9: 'aurora', 10: 'dawn',
  11: 'rain', 12: 'dusk', 13: 'storm', 14: 'snow', 15: 'aurora',
  16: 'rain', 17: 'storm', 18: 'snow', 19: 'aurora', 20: 'dawn',
}

// 关卡定义：难度逐级递增
const LEVELS = [
  {
    name: '云间小径',
    goalX: 2530, levelW: 2700,
    platforms: [
      { x: -60, y: 500, w: 560, h: 110, type: 'island' },
      { x: 570, y: 460, w: 120, h: 22, type: 'cloud' },
      { x: 760, y: 415, w: 120, h: 22, type: 'cloud' },
      { x: 950, y: 460, w: 140, h: 22, type: 'cloud' },
      { x: 1160, y: 400, w: 120, h: 22, type: 'cloud' },
      { x: 1350, y: 350, w: 130, h: 22, type: 'cloud' },
      { x: 1540, y: 430, w: 220, h: 100, type: 'island' },
      { x: 1820, y: 385, w: 120, h: 22, type: 'cloud' },
      { x: 2000, y: 335, w: 120, h: 22, type: 'cloud' },
      { x: 2180, y: 385, w: 110, h: 22, type: 'cloud' },
      { x: 2350, y: 460, w: 340, h: 130, type: 'island' },
    ],
    stars: [
      [150, 440], [220, 430], [290, 440],
      [530, 400], [600, 375], [705, 370], [790, 360],
      [905, 390], [975, 395], [1115, 360], [1220, 330],
      [1350, 300], [1440, 290], [1415, 240],
      [1600, 370], [1680, 360], [1750, 370],
      [1870, 330], [1990, 300], [2060, 290], [2150, 330],
      [2330, 400], [2410, 390], [2490, 370], [2530, 315],
    ],
    bonusStars: [[80, 380], [330, 380], [650, 330], [860, 320], [1050, 380], [1300, 270], [1580, 300], [1780, 320], [2100, 250], [2260, 320]],
  },
  {
    name: '星河拾光',
    goalX: 3300, levelW: 3450,
    platforms: [
      { x: -60, y: 500, w: 540, h: 110, type: 'island' },
      { x: 560, y: 455, w: 95, h: 22, type: 'cloud' },
      { x: 735, y: 405, w: 95, h: 22, type: 'cloud' },
      { x: 905, y: 450, w: 105, h: 22, type: 'cloud' },
      { x: 1085, y: 390, w: 90, h: 22, type: 'cloud' },
      { x: 1250, y: 340, w: 90, h: 22, type: 'cloud' },
      { x: 1415, y: 390, w: 95, h: 22, type: 'cloud' },
      { x: 1570, y: 420, w: 190, h: 100, type: 'island' },
      { x: 1830, y: 370, w: 90, h: 22, type: 'cloud' },
      { x: 1990, y: 320, w: 90, h: 22, type: 'cloud' },
      { x: 2150, y: 365, w: 95, h: 22, type: 'cloud' },
      { x: 2310, y: 320, w: 90, h: 22, type: 'cloud' },
      { x: 2460, y: 440, w: 160, h: 90, type: 'island' },
      { x: 2690, y: 400, w: 100, h: 22, type: 'cloud' },
      { x: 2860, y: 360, w: 100, h: 22, type: 'cloud' },
      { x: 3020, y: 460, w: 380, h: 130, type: 'island' },
    ],
    stars: [
      [140, 440], [210, 430], [280, 440],
      [520, 395], [590, 370], [700, 360], [790, 355],
      [870, 395], [950, 400], [1040, 350], [1120, 330],
      [1210, 300], [1290, 295], [1380, 330], [1460, 340],
      [1465, 235],
      [1620, 360], [1690, 350], [1800, 320],
      [1875, 305], [1955, 280], [2035, 275], [2115, 310],
      [2195, 320], [2275, 280], [2355, 275],
      [2520, 380], [2590, 370], [2740, 350], [2910, 310],
      [3080, 400], [3160, 390], [3240, 380], [3300, 320],
    ],
    bonusStars: [[60, 380], [350, 380], [630, 320], [830, 330], [1000, 370], [1170, 280], [1340, 280], [1530, 320], [1760, 300], [2070, 230], [2230, 270], [2430, 270], [2660, 340], [2990, 330]],
  },
  {
    name: '风之回廊',
    goalX: 3500, levelW: 3650,
    platforms: [
      { x: -60, y: 500, w: 520, h: 110, type: 'island' },
      { x: 550, y: 450, w: 85, h: 22, type: 'cloud' },
      { x: 710, y: 395, w: 80, h: 22, type: 'cloud' },
      { x: 870, y: 440, w: 85, h: 22, type: 'cloud' },
      { x: 1040, y: 380, w: 90, h: 22, type: 'cloud', moveAmp: 55, moveSpeed: 0.9, movePh: 0 },
      { x: 1210, y: 330, w: 80, h: 22, type: 'cloud' },
      { x: 1370, y: 375, w: 85, h: 22, type: 'cloud' },
      { x: 1520, y: 425, w: 170, h: 95, type: 'island' },
      { x: 1760, y: 370, w: 85, h: 22, type: 'cloud', moveAmp: 60, moveSpeed: 1.1, movePh: 2 },
      { x: 1920, y: 315, w: 80, h: 22, type: 'cloud' },
      { x: 2080, y: 360, w: 85, h: 22, type: 'cloud' },
      { x: 2240, y: 305, w: 85, h: 22, type: 'cloud' },
      { x: 2400, y: 350, w: 85, h: 22, type: 'cloud' },
      { x: 2550, y: 435, w: 170, h: 95, type: 'island' },
      { x: 2790, y: 390, w: 85, h: 22, type: 'cloud' },
      { x: 2950, y: 340, w: 80, h: 22, type: 'cloud' },
      { x: 3110, y: 385, w: 85, h: 22, type: 'cloud' },
      { x: 3260, y: 460, w: 360, h: 130, type: 'island' },
    ],
    stars: [
      [130, 440], [200, 430], [270, 440],
      [510, 395], [580, 365], [680, 345], [750, 340],
      [840, 380], [910, 390], [1000, 330], [1085, 320],
      [1170, 285], [1250, 280], [1330, 320], [1410, 330],
      [1375, 230],
      [1570, 365], [1640, 355], [1730, 320],
      [1805, 300], [1890, 270], [1965, 265], [2045, 305],
      [2125, 315], [2205, 265], [2285, 260], [2365, 300],
      [2445, 310], [2600, 375], [2670, 365],
      [2830, 335], [2990, 290], [3150, 335],
      [3320, 400], [3400, 390], [3480, 380], [3500, 315],
    ],
    bonusStars: [[60, 375], [330, 375], [620, 315], [800, 320], [950, 360], [1130, 270], [1290, 250], [1450, 300], [1600, 300], [1700, 300], [2000, 240], [2160, 260], [2320, 240], [2480, 290], [2760, 340], [3030, 280], [3190, 330]],
  },
  {
    name: '消散之云',
    goalX: 3400, levelW: 3560,
    platforms: [
      { x: -60, y: 500, w: 520, h: 110, type: 'island' },
      { x: 540, y: 450, w: 92, h: 22, type: 'fade' },
      { x: 700, y: 400, w: 92, h: 22, type: 'cloud' },
      { x: 860, y: 440, w: 92, h: 22, type: 'fade' },
      { x: 1020, y: 385, w: 96, h: 22, type: 'cloud' },
      { x: 1180, y: 340, w: 86, h: 22, type: 'fade' },
      { x: 1330, y: 395, w: 96, h: 22, type: 'spring' },
      { x: 1490, y: 235, w: 96, h: 22, type: 'cloud' },
      { x: 1650, y: 420, w: 180, h: 95, type: 'island' },
      { x: 1900, y: 370, w: 86, h: 22, type: 'fade' },
      { x: 2050, y: 320, w: 86, h: 22, type: 'cloud' },
      { x: 2200, y: 372, w: 86, h: 22, type: 'fade' },
      { x: 2350, y: 300, w: 96, h: 22, type: 'spring' },
      { x: 2510, y: 175, w: 96, h: 22, type: 'cloud' },
      { x: 2670, y: 430, w: 170, h: 95, type: 'island' },
      { x: 2900, y: 380, w: 86, h: 22, type: 'fade' },
      { x: 3050, y: 330, w: 86, h: 22, type: 'cloud' },
      { x: 3200, y: 460, w: 350, h: 130, type: 'island' },
    ],
    windZones: [{ x: 1880, w: 520, force: 115 }],
    stars: [
      [140, 440], [250, 430], [360, 440],
      [500, 400], [590, 355], [660, 350], [760, 345],
      [830, 390], [930, 385], [1010, 335], [1100, 300],
      [1200, 290], [1290, 340], [1400, 330], [1470, 185],
      [1560, 200], [1700, 360], [1780, 350],
      [1950, 320], [2030, 270], [2130, 300], [2260, 320],
      [2400, 250], [2480, 130], [2570, 145],
      [2720, 370], [2800, 360], [2950, 330], [3090, 280],
      [3260, 400], [3350, 390], [3400, 320],
    ],
    bonusStars: [[60, 380], [420, 380], [700, 320], [880, 330], [1150, 250], [1350, 250], [1620, 320], [1850, 300], [2100, 220], [2300, 240], [2620, 200], [2860, 320], [3150, 300]],
  },
  {
    name: '牵挂的尽头',
    goalX: 3800, levelW: 3960,
    platforms: [
      { x: -60, y: 500, w: 480, h: 110, type: 'island' },
      { x: 500, y: 445, w: 82, h: 22, type: 'fade' },
      { x: 645, y: 390, w: 82, h: 22, type: 'cloud', moveAmp: 45, moveSpeed: 1.0, movePh: 0 },
      { x: 790, y: 435, w: 82, h: 22, type: 'fade' },
      { x: 935, y: 380, w: 88, h: 22, type: 'spring' },
      { x: 1090, y: 230, w: 84, h: 22, type: 'cloud' },
      { x: 1240, y: 300, w: 82, h: 22, type: 'fade' },
      { x: 1390, y: 365, w: 84, h: 22, type: 'cloud', moveAmp: 55, moveSpeed: 1.2, movePh: 1.5 },
      { x: 1540, y: 420, w: 165, h: 95, type: 'island' },
      { x: 1780, y: 370, w: 80, h: 22, type: 'fade' },
      { x: 1920, y: 315, w: 80, h: 22, type: 'cloud' },
      { x: 2060, y: 370, w: 86, h: 22, type: 'spring' },
      { x: 2210, y: 215, w: 84, h: 22, type: 'cloud' },
      { x: 2360, y: 285, w: 80, h: 22, type: 'fade' },
      { x: 2500, y: 350, w: 84, h: 22, type: 'cloud', moveAmp: 60, moveSpeed: 1.1, movePh: 3 },
      { x: 2650, y: 425, w: 165, h: 95, type: 'island' },
      { x: 2890, y: 375, w: 80, h: 22, type: 'fade' },
      { x: 3030, y: 320, w: 80, h: 22, type: 'cloud' },
      { x: 3170, y: 375, w: 86, h: 22, type: 'spring' },
      { x: 3320, y: 230, w: 84, h: 22, type: 'cloud' },
      { x: 3470, y: 340, w: 82, h: 22, type: 'fade' },
      { x: 3610, y: 460, w: 350, h: 130, type: 'island' },
    ],
    windZones: [{ x: 760, w: 560, force: 145 }, { x: 2180, w: 680, force: 165 }],
    stars: [
      [130, 440], [240, 430], [350, 440],
      [470, 395], [540, 350], [610, 345], [700, 340],
      [770, 385], [860, 380], [930, 330],
      [1010, 190], [1090, 175], [1170, 250],
      [1270, 255], [1350, 315], [1440, 320],
      [1600, 360], [1690, 350],
      [1830, 320], [1900, 265], [1990, 320],
      [2130, 170], [2210, 160], [2300, 235],
      [2410, 240], [2540, 300],
      [2700, 370], [2790, 360],
      [2940, 325], [3070, 270], [3200, 325],
      [3260, 180], [3350, 170], [3430, 250], [3520, 290],
      [3680, 400], [3770, 390], [3800, 315],
    ],
    bonusStars: [[60, 380], [400, 380], [660, 300], [850, 320], [1130, 120], [1310, 210], [1500, 300], [1750, 300], [2050, 220], [2250, 110], [2450, 200], [2600, 280], [2860, 300], [3120, 220], [3400, 130], [3560, 300]],
  },
]

// ==== 6-10 关：参数化生成（保证可达，难度递增）====
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

const LV_NAMES = {
  6: '荆棘星丛', 7: '影鸟之谷', 8: '逆风长廊',
  9: '星门之上', 10: '自由的最后一里',
  11: '雾夜低语', 12: '星尘浅滩', 13: '流云断崖',
  14: '月光瀑布', 15: '风语回廊', 16: '荆棘深处',
  17: '影羽风暴', 18: '星门之后', 19: '银河尽头',
  20: '自由之上',
}

function genLevel(n) {
  const d = Math.min(1.15, (n - 5) / 12)  // 6关≈0.08 平缓起步 → 20关拉满
  const rng = mulberry32(9000 + n * 137)
  const platforms = [{ x: -60, y: 500, w: 450, h: 110, type: 'island' }]
  const stars = []
  const birds = []
  const windZones = []
  const gates = []
  let x = 460, y = 470
  const maxGap = 96 + d * 62
  const maxRise = 66 + d * 86
  const count = 17 + Math.round(d * 11)

  for (let i = 0; i < count; i++) {
    const gap = 58 + rng() * maxGap
    x += gap
    const rise = (rng() - 0.44) * maxRise * 2
    y = Math.max(175, Math.min(500, y - rise))
    const w = Math.round(98 - d * 28 + rng() * 20)
    const r = rng()
    let type = 'cloud'
    if (r < 0.18 + d * 0.16) type = 'fade'
    else if (r < 0.28 + d * 0.2) type = 'spring'
    else if (r < 0.36 + d * 0.2) type = 'thorn'
    const p = { x: Math.round(x), y: Math.round(y), w, h: 22, type }
    if (rng() < 0.12 + d * 0.2) {
      p.moveAmp = 38 + rng() * 34
      p.moveSpeed = 0.8 + rng() * 0.7
      p.movePh = rng() * 6
    }
    platforms.push(p)
    // 星星：平台上方 + 空隙中
    stars.push([Math.round(x + w / 2), Math.round(y - 48)])
    if (rng() < 0.55) stars.push([Math.round(x - gap / 2), Math.round(y - 96 - rng() * 46)])
    x += w
    // 每 7 块插一个中途岛（喱口）
    if (i > 0 && i % 7 === 0) {
      x += 120
      y = Math.min(470, y + 46)
      platforms.push({ x: Math.round(x), y: Math.round(y), w: 170, h: 95, type: 'island' })
      stars.push([Math.round(x + 85), Math.round(y - 52)])
      x += 170
    }
  }

  const goalX = Math.round(x + 210)
  platforms.push({ x: Math.round(x + 50), y: 460, w: 340, h: 130, type: 'island' })
  stars.push([goalX - 96, 402], [goalX - 30, 336], [goalX, 300])

  // 逆风区
  const wCount = 1 + Math.round(d * 2)
  for (let i = 0; i < wCount; i++) {
    const wx = 620 + (goalX - 1300) * (i + 0.4) / wCount
    windZones.push({
      x: Math.round(wx), w: 400 + Math.round(rng() * 240),
      force: 112 + Math.round(d * 92),
    })
  }
  // 影鸟
  const bCount = 1 + Math.round(d * 4)
  for (let i = 0; i < bCount; i++) {
    const bx = 720 + (goalX - 1200) * (i + 0.35) / bCount
    const span = 120 + rng() * 130
    birds.push({
      x1: Math.round(bx), x2: Math.round(bx + span),
      y: Math.round(215 + rng() * 205),
      speed: 0.45 + rng() * 0.55, ph: rng() * 6,
    })
  }
  // 星门（第 9 / 10 关）
  if (n >= 9) {
    gates.push({ x: Math.round(goalX * 0.64), need: Math.round(stars.length * 0.42) })
  }

  const bonusStars = stars
    .filter((_, i) => i % 3 === 0)
    .map(([sx, sy]) => [sx + 28, Math.max(120, sy - 62)])

  return { name: LV_NAMES[n], goalX, levelW: goalX + 180, platforms, stars, bonusStars, windZones, birds, gates }
}

for (let i = 6; i <= 20; i++) LEVELS.push(genLevel(i))

export class Dream {
  constructor(game) {
    this.g = game
    this.reset()
  }

  reset() {
    this.t = 0
    // 玩家（py = 脚底位置）
    this.px = 80; this.py = 500; this.vx = 0; this.vy = 0
    this.faceR = true
    this.onGround = true; this.jumps = 0; this.coyote = 0
    this.phase = 0
    this.camX = 0
    this.stars = 0; this.dist = 0
    this.lastSafe = { x: 80, y: 500 }
    this.moveL = false; this.moveR = false
    this.pointers = new Map()
    this.gustT = 14; this.gust = 0
    this.ending = false; this.endT = 0
    this.particles = []
    this.respawnT = 0
    // 灵魂线（牵挂）
    this.tether = 0
    this.looking = 0
    this.pulled = 0
    this.falls = 0
    // 道具加成
    const props = (this.g.inventory && this.g.inventory.props) || []
    this.magnetR = props.includes('magnet') ? 70 : 0
    this.gravFallMul = props.includes('feather') ? 1.18 : 1.4
    this.tetherRateDiv = props.includes('calm_bell') ? 34 : 26
    this.fadeTime = props.includes('cloud_shoes') ? 1.3 : 0.85
    this.starBonus = props.includes('dreamcatcher') ? 1.2 : 1
    this.buildLevel()

    this.bgStars = []
    for (let i = 0; i < 110; i++) this.bgStars.push({ x: Math.random() * 1100, y: Math.random() * 360, r: 0.5 + Math.random() * 1.8, ph: Math.random() * 6.28 })
    this.farClouds = []
    for (let i = 0; i < 10; i++) this.farClouds.push({ x: i * 300 + Math.random() * 120, y: 500 + Math.random() * 80, s: 0.6 + Math.random() * 0.8 })
  }

  // 设置主题（配色 + 天气）
  applyTheme(themeKey) {
    this.theme = THEMES[themeKey] || THEMES.night
    this.themeKey = themeKey
    this.weatherParts = []
    if (this.theme.weather) {
      for (let i = 0; i < (this.theme.weather === 'rain' ? 70 : 45); i++) {
        this.weatherParts.push({
          x: Math.random() * 1100, y: Math.random() * 620,
          v: this.theme.weather === 'rain' ? 380 + Math.random() * 200 : 26 + Math.random() * 40,
          drift: Math.random() * 6.28, len: 10 + Math.random() * 12,
        })
      }
    }
    // 环境音随天气
    if (this.g.audio && this.g.audio.setAmbient) {
      this.g.audio.setAmbient(this.theme.weather === 'rain' ? 'rain' : (this.theme.weather === 'snow' ? 'snow' : 'none'))
    }
  }

  buildLevel() {
    // 无尽模式：程序化无限生成（第 21 关）
    if ((this.g.level || 1) >= 21) {
      this.endless = true
      this.levelName = '无尽星河'
      this.levelNum = '∞'
      this.goalX = Infinity
      this.levelW = Infinity
      this.platforms = [{ x: -60, y: 500, w: 560, h: 110, type: 'island', cx: -60 }]
      this.starItems = []
      this.windZones = []
      this.birds = []
      this.gates = []
      this.genX = 500
      this.genY = 470
      this.genDiff = 0.35
      this.maxDist = 0
      this.lastIsland = { x: 80, y: 500 }
      this.appendChunk()
      this.appendChunk()
      this.starTotal = 0
      this.applyTheme('night')
      return
    }
    this.endless = false
    this.levelDef = Math.max(0, Math.min((this.g.level || 1) - 1, LEVELS.length - 1))
    const def = LEVELS[this.levelDef]
    this.levelName = def.name
    this.levelNum = this.levelDef + 1
    this.goalX = def.goalX
    this.levelW = def.levelW
    this.platforms = def.platforms.map(p => ({
      ...p, cx: p.x,
      state: p.type === 'fade' ? 'idle' : null,
      fadeT: 0, respawnT: 0, squash: 0,
    }))
    this.windZones = def.windZones || []
    // 影鸟（手工关卡从第 3 关开始自动补几只）
    let birdDefs = def.birds
    if (!birdDefs && this.levelNum >= 3) {
      const cnt = this.levelNum - 2
      birdDefs = []
      for (let i = 0; i < cnt; i++) {
        const bx = 800 + (def.goalX - 1400) * (i + 0.4) / cnt
        birdDefs.push({ x1: bx, x2: bx + 150, y: 250 + (i % 3) * 70, speed: 0.5 + i * 0.12, ph: i * 1.7 })
      }
    }
    this.birds = (birdDefs || []).map(b => ({ ...b, x: b.x1, hitCool: 0, patrolY: b.y, diveT: 0, cool: 0, diveFromX: 0, diveToX: 0 }))
    this.gates = (def.gates || []).map(g => ({ ...g, open: false }))
    this.invuln = 0
    const starPts = [...def.stars]
    if (this.g.flags.starLamp) starPts.push(...def.bonusStars)
    this.starItems = starPts.map(([x, y]) => ({ x, y, got: false, r: 10 }))
    this.starTotal = this.starItems.length
    // 关卡主题
    this.applyTheme(LEVEL_THEME[this.levelNum] || 'night')
  }

  // 提前松开跳跃键：小跳
  jumpCut() {
    if (this.vy < -300) this.vy *= 0.45
  }

  // 无尽模式：向后追加一段（5 块平台 + 1 岛屿检查点）
  appendChunk() {
    const rng = mulberry32(Math.floor(this.genX * 7 + 31))
    const d = Math.min(1, this.genDiff)
    const maxGap = 96 + d * 62
    const maxRise = 66 + d * 86
    for (let i = 0; i < 5; i++) {
      const gap = 58 + rng() * maxGap
      this.genX += gap
      const rise = (rng() - 0.44) * maxRise * 2
      this.genY = Math.max(175, Math.min(500, this.genY - rise))
      const w = Math.round(98 - d * 28 + rng() * 20)
      const r = rng()
      let type = 'cloud'
      if (r < 0.18 + d * 0.16) type = 'fade'
      else if (r < 0.28 + d * 0.2) type = 'spring'
      else if (r < 0.36 + d * 0.2) type = 'thorn'
      const p = { x: Math.round(this.genX), y: Math.round(this.genY), w, h: 22, type }
      if (rng() < 0.12 + d * 0.2) { p.moveAmp = 38 + rng() * 34; p.moveSpeed = 0.8 + rng() * 0.7; p.movePh = rng() * 6 }
      p.cx = p.x
      p.state = p.type === 'fade' ? 'idle' : null
      p.fadeT = 0; p.respawnT = 0; p.squash = 0
      this.platforms.push(p)
      this.starItems.push({ x: Math.round(this.genX + w / 2), y: Math.round(this.genY - 48), got: false, r: 10 })
      if (rng() < 0.55) this.starItems.push({ x: Math.round(this.genX - gap / 2), y: Math.round(this.genY - 96 - rng() * 46), got: false, r: 10 })
      this.genX += w
    }
    // 中途岛检查点
    this.genX += 120
    this.genY = Math.min(470, this.genY + 46)
    this.platforms.push({ x: Math.round(this.genX), y: Math.round(this.genY), w: 170, h: 95, type: 'island', cx: Math.round(this.genX), state: null, fadeT: 0, respawnT: 0, squash: 0, isCheckpoint: true })
    this.starItems.push({ x: Math.round(this.genX + 85), y: Math.round(this.genY - 52), got: false, r: 10 })
    this.genX += 170
    if (rng() < 0.6) {
      const bx = this.genX - 350
      const byy = 220 + rng() * 180
      this.birds.push({ x1: bx, x2: bx + 140 + rng() * 100, y: byy, speed: 0.5 + rng() * 0.5, ph: rng() * 6, x: bx, face: 1, patrolY: byy, diveT: 0, cool: 0, diveFromX: 0, diveToX: 0 })
    }
    if (this.genDiff > 0.5 && rng() < 0.5) {
      this.windZones.push({ x: Math.round(this.genX - 600), w: 380 + Math.round(rng() * 200), force: 112 + Math.round(d * 92) })
    }
    this.genDiff = Math.min(1, this.genDiff + 0.07)
  }

  // 回望：松开灵魂线
  lookBack() {
    if (this.ending || this.respawnT > 0) return
    if (this.looking > 0.2) return
    this.looking = 0.55
    this.g.audio.pluck()
    for (let i = 0; i < 4; i++) {
      this.particles.push({
        x: this.px - 20, y: this.py - 50 - Math.random() * 20,
        vx: -30 - Math.random() * 30, vy: -20 - Math.random() * 20,
        life: 0.7, col: P.sakura,
      })
    }
  }

  // === 输入 ===
  setMove(dir, on) { if (dir < 0) this.moveL = on; else this.moveR = on }

  jump() {
    if (this.ending || this.respawnT > 0) return
    if (this.onGround || this.coyote > 0 || this.jumps < 2) {
      this.vy = (this.onGround || this.coyote > 0) ? JUMP_V : JUMP_V * DOUBLE
      if (this.jumps === 0 && !this.onGround && this.coyote <= 0) this.jumps = 1
      this.jumps++
      this.coyote = 0
      this.onGround = false
      this.g.audio.whoosh()
    }
  }

  pointerDown(id, x, y) {
    if (this.ending) return
    let zone = 'jump'
    if (y > 460) {
      if (x < 150) zone = 'left'
      else if (x < 300) zone = 'right'
      else if (x > 420 && x < 560) zone = 'look'
      else if (x > 770) zone = 'jump'
    }
    this.pointers.set(id, zone)
    this.syncPointers()
    if (zone === 'jump') this.jump()
    if (zone === 'look') this.lookBack()
  }

  pointerUp(id) {
    const zone = this.pointers.get(id)
    this.pointers.delete(id)
    this.syncPointers()
    if (zone === 'jump') this.jumpCut()
  }

  syncPointers() {
    const zones = [...this.pointers.values()]
    this.moveL = zones.includes('left')
    this.moveR = zones.includes('right')
  }

  update(dt) {
    this.t += dt
    if (this.ending) {
      this.endT += dt
      this.vx = 0
      this.phase += dt * 5
      return null
    }

    // 灵魂线：牵挂累积 / 回望释放
    if (this.looking > 0) {
      this.looking -= dt
      this.tether = Math.max(0, this.tether - dt * 1.15)
      this.faceR = false
    } else if (this.px > 90) {
      this.tether = Math.min(1, this.tether + dt / this.tetherRateDiv)
    }
    if (this.pulled > 0) this.pulled -= dt
    if (this.tether >= 1 && this.pulled <= 0) {
      if (this.endless) {
        // 牵挂满 = 梦醒了：无尽模式结束
        this.ending = true; this.endT = 0; this.g.audio.dawn()
        this.rating = 0
        return null
      }
      this.px = Math.max(60, this.px - 175)
      this.vy = -280
      this.tether = 0.48
      this.pulled = 0.55
      this.g.audio.thud()
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          x: this.px, y: this.py - 40, vx: -80 - Math.random() * 80,
          vy: -50 - Math.random() * 50, life: 0.7, col: P.lavender,
        })
      }
    }

    // 移动输入（回望时定住）
    const target = this.looking > 0 ? 0 : ((this.moveR ? 1 : 0) - (this.moveL ? 1 : 0))
    const speedMul = this.gust > 0 ? 1.35 : 1
    const tvx = target * MOVE_V * speedMul
    this.vx += (tvx - this.vx) * Math.min(1, dt * 10)
    if (target !== 0) this.faceR = target > 0

    // 逆风区
    this.inWind = false
    for (const wz of this.windZones) {
      if (this.px > wz.x && this.px < wz.x + wz.w) {
        this.inWind = true
        this.vx -= wz.force * dt
      }
    }

    // 顺风（风铃增益）
    if (this.g.flags.windChime) {
      this.gustT -= dt
      if (this.gustT <= 0 && this.gust <= 0) { this.gust = 3.5; this.gustT = 12 + Math.random() * 4 }
      if (this.gust > 0) this.gust = Math.max(0, this.gust - dt)
    }

    // 移动平台 + 消散云状态机
    for (const p of this.platforms) {
      if (p.moveAmp) {
        p.cx = p.x + Math.sin(this.t * p.moveSpeed + (p.movePh || 0)) * p.moveAmp
      }
      if (p.type === 'fade') {
        if (p.state === 'fading') {
          p.fadeT -= dt
          if (p.fadeT <= 0) { p.state = 'gone'; p.respawnT = 2.8 }
        } else if (p.state === 'gone') {
          p.respawnT -= dt
          if (p.respawnT <= 0) { p.state = 'idle'; p.fadeT = 0 }
        }
      }
      if (p.squash > 0) p.squash = Math.max(0, p.squash - dt * 2.5)
    }

    // 物理（下坠比重力上升更快，跳跃更利落）
    const prevFeet = this.py
    this.vy += (this.vy > 0 ? GRAV * this.gravFallMul : GRAV) * dt
    this.px += this.vx * dt
    this.py += this.vy * dt
    this.px = Math.max(10, Math.min(this.levelW - 20, this.px))
    this.dist += Math.abs(this.vx * dt) * 0.4

    this.coyote = Math.max(0, this.coyote - dt)
    this.onGround = false
    // 平台着陆（只检测从上往下落）
    if (this.vy >= 0) {
      for (const p of this.platforms) {
        if (p.type === 'fade' && p.state === 'gone') continue
        const px0 = p.cx !== undefined ? p.cx : p.x
        if (this.px + 16 > px0 && this.px - 16 < px0 + p.w) {
          if (prevFeet <= p.y + 2 && this.py >= p.y) {
            this.py = p.y; this.vy = 0
            this.onGround = true; this.jumps = 0; this.coyote = 0.12
            // 安全点只记实体平台（消散云/荆棘云不算）
            if (p.type === 'island' || p.type === 'cloud' || p.type === 'spring') {
              this.lastSafe = { x: this.px, y: this.py }
            }
            // 无尽模式：踩到检查点岛屿就记住
            if (this.endless && p.isCheckpoint) {
              this.lastIsland = { x: this.px, y: this.py }
            }
            if (p.type === 'fade' && p.state === 'idle') {
              p.state = 'fading'; p.fadeT = this.fadeTime
              // 连锁消散：附近的消散云也接连开始化
              for (const q of this.platforms) {
                if (q !== p && q.type === 'fade' && q.state === 'idle') {
                  const dx = Math.abs((q.cx !== undefined ? q.cx : q.x) - (p.cx !== undefined ? p.cx : p.x))
                  if (dx < 300) { q.state = 'fading'; q.fadeT = this.fadeTime + dx * 0.0012 }
                }
              }
            }
            if (p.type === 'thorn') {
              // 荆棘云：弹开 + 牵挂加重
              this.vy = -540
              this.onGround = false
              this.tether = Math.min(1, this.tether + 0.2)
              this.g.audio.thud()
              for (let i = 0; i < 7; i++) {
                this.particles.push({ x: this.px, y: this.py, vx: (Math.random() - 0.5) * 110, vy: -30 - Math.random() * 50, life: 0.55, col: '#8E7BA8' })
              }
            }
            if (p.type === 'spring') {
              this.vy = -1150; this.onGround = false; this.jumps = 1
              p.squash = 0.4
              this.g.audio.whoosh()
              for (let i = 0; i < 6; i++) {
                this.particles.push({ x: this.px, y: this.py, vx: (Math.random() - 0.5) * 90, vy: 40 + Math.random() * 40, life: 0.5, col: P.mint })
              }
            }
          }
        }
      }
    }

    // 奔跑相位
    if (this.onGround && Math.abs(this.vx) > 10) this.phase += Math.abs(this.vx) * dt * 0.06
    else if (!this.onGround) this.phase += dt * 4

    // 奔跑扬尘
    if (Math.abs(this.vx) > 60 && this.onGround && Math.random() < dt * 18) {
      this.particles.push({ x: this.px - 20, y: this.py - 6, vx: -this.vx * 0.2, vy: -20 - Math.random() * 20, life: 0.5, col: P.gold })
    }

    // 星星
    const magnetR = Math.max(this.magnetR || 0, this.gust > 0 ? 150 : 0)
    for (const s of this.starItems) {
      if (s.got) continue
      const dx = s.x - this.px, dy = s.y - (this.py - 40)
      const d = Math.hypot(dx, dy)
      if (magnetR && d < magnetR) { s.x += (this.px - s.x) * dt * 3; s.y += (this.py - 40 - s.y) * dt * 3 }
      if (d < 38) {
        s.got = true; this.stars++; this.g.audio.ding()
        this.tether = Math.max(0, this.tether - 0.1)
        for (let i = 0; i < 5; i++) this.particles.push({ x: s.x, y: s.y, vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 30, life: 0.6, col: P.gold })
      }
    }

    // 影鸟：巡逻 + 发现玩家从下方经过时俯冲
    if (this.invuln > 0) this.invuln -= dt
    for (const b of this.birds) {
      if (b.cool > 0) b.cool -= dt
      if (b.diveT > 0) {
        b.diveT -= dt
        const dk = 1 - Math.max(0, b.diveT) / 0.9
        b.x = b.diveFromX + (b.diveToX - b.diveFromX) * Math.min(1, dk * 2)
        b.y = b.patrolY + Math.sin(Math.min(1, dk) * Math.PI) * 140
        b.face = (b.diveToX - b.diveFromX) >= 0 ? 1 : -1
        if (b.diveT <= 0) { b.cool = 1.6; b.y = b.patrolY }
      } else {
        const k2 = 0.5 + 0.5 * Math.sin(this.t * b.speed + b.ph)
        b.x = b.x1 + (b.x2 - b.x1) * k2
        b.face = Math.cos(this.t * b.speed + b.ph) > 0 ? 1 : -1
        // 发现玩家在下方活动 → 俯冲
        if (!this.ending && b.cool <= 0 && Math.abs(this.px - b.x) < 145 && this.py > b.y + 40 && this.py < b.y + 330) {
          b.diveT = 0.9; b.diveFromX = b.x; b.diveToX = this.px
          this.g.audio.whoosh()
        }
      }
      if (this.invuln <= 0 && Math.abs(b.x - this.px) < 34 && Math.abs(b.y - (this.py - 46)) < 42) {
        this.invuln = 1.1
        this.tether = Math.min(1, this.tether + 0.26)
        this.vx = -180
        this.vy = -260
        this.g.audio.thud()
        for (let i = 0; i < 8; i++) {
          this.particles.push({ x: b.x, y: b.y, vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 90, life: 0.6, col: '#7A6890' })
        }
      }
    }

    // 星门：星星不够就过不去
    for (const gt of this.gates) {
      if (!gt.open && this.stars >= gt.need) { gt.open = true; this.g.audio.sparkle() }
      if (!gt.open && this.px > gt.x - 18) {
        this.px = gt.x - 18
        if (this.vx > 0) this.vx = 0
        this.gateBlocked = 1
      }
    }
    if (this.gateBlocked > 0) this.gateBlocked -= dt

    // 掉落 → 回到关卡原点
    if (this.py > 720 && this.respawnT <= 0) {
      this.respawnT = 0.9
      this.falls++
      // 坠落代价：掉 2 颗星 + 牵挂加重
      const lost = Math.min(2, this.stars)
      this.stars -= lost
      this.lostStars = lost
      this.tether = Math.min(1, this.tether + 0.15)
      this.fallNote = 1.8
      this.g.audio.thud()
      for (let i = 0; i < 10; i++) this.particles.push({ x: this.px, y: 690, vx: (Math.random() - 0.5) * 120, vy: -60 - Math.random() * 40, life: 0.6, col: P.lavender })
    }
    if (this.respawnT > 0) {
      this.respawnT -= dt
      if (this.respawnT <= 0) {
        if (this.endless) {
          // 无尽：回最近的检查点岛屿
          this.px = this.lastIsland.x; this.py = this.lastIsland.y - 10
          this.vx = 0; this.vy = 0
        } else {
          // 回到关卡原点
          this.px = 80; this.py = 500; this.vx = 0; this.vy = 0
          this.camX = 0
          for (const p of this.platforms) {
            if (p.type === 'fade') { p.state = 'idle'; p.fadeT = 0; p.respawnT = 0 }
          }
        }
      }
    }
    if (this.fallNote > 0) this.fallNote -= dt

    // 无尽：追加生成 + 清理身后
    if (this.endless) {
      if (this.px > this.genX - 1000) this.appendChunk()
      this.maxDist = Math.max(this.maxDist, this.px)
      // 无尽模式：主题随距离轮换
      const themeCycle = ['night', 'dusk', 'rain', 'aurora', 'snow', 'storm', 'dawn']
      const themeIdx = Math.floor(this.px / 1800) % themeCycle.length
      if (themeCycle[themeIdx] !== this.themeKey) this.applyTheme(themeCycle[themeIdx])
      const cutoff = Math.min(this.camX, this.lastIsland.x) - 600
      if (cutoff > 600) {
        this.platforms = this.platforms.filter(p => (p.cx !== undefined ? p.cx : p.x) + p.w > cutoff)
        this.starItems = this.starItems.filter(s => !s.got || s.x > cutoff)
        this.birds = this.birds.filter(b => b.x2 > cutoff)
      }
    }

    // 粒子
    for (const p of this.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 180 * dt; p.life -= dt }
    this.particles = this.particles.filter(p => p.life > 0)

    // 相机跟随
    const targetCam = Math.max(0, Math.min(this.levelW - 960, this.px - 380))
    this.camX += (targetCam - this.camX) * Math.min(1, dt * 5)

    // 天气粒子
    if (this.weatherParts && this.weatherParts.length) {
      for (const wp of this.weatherParts) {
        wp.y += wp.v * dt
        if (this.theme.weather === 'snow') wp.x += Math.sin(t * 1.2 + wp.drift) * 18 * dt
        else wp.x -= wp.v * 0.28 * dt
        if (wp.y > 620) { wp.y = -20; wp.x = Math.random() * 1100 }
        if (wp.x < -30) wp.x = 1100
        if (wp.x > 1130) wp.x = -20
      }
    }

    // 到达终点
    if (this.px >= this.goalX - 14 && !this.ending) {
      this.ending = true; this.endT = 0; this.g.audio.dawn()
      let rating = 1
      if (this.stars >= Math.ceil(this.starTotal * 0.7)) rating++
      if (this.falls === 0) rating++
      this.rating = rating
    }
    return null
  }

  draw(ctx) {
    const t = this.t
    const cam = this.camX
    const k = this.ending ? Math.min(1, this.endT / 2.6) : 0
    const W = 960, H = 600

    // 天空：主题配色渐变
    const th = this.theme || THEMES.night
    let g = vgrad(ctx, 0, 0, 0, H, [[0, mix(th.sky[0], P.dawn0, k)], [0.55, mix(th.sky[1], P.peach, k * 0.6)], [1, mix(th.sky[2], '#E8B090', k * 0.45)]])
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)

    // 银河带
    if (k < 0.85) {
      ctx.save(); ctx.translate(480 - cam * 0.05, 150); ctx.rotate(-0.32); ctx.globalAlpha = 0.10 * (1 - k)
      for (let i = 0; i < 18; i++) {
        const x = -420 + i * 50, y = (i % 3 - 1) * 22
        ctx.fillStyle = i % 2 ? P.lavender : '#E8DCF5'
        circle(ctx, x, y, 34 + (i % 4) * 16); ctx.fill()
      }
      ctx.restore()
    }

    // 背景星星（受主题影响）
    const starAlpha = th.starAlpha ?? 1
    for (const s of this.bgStars) {
      const sx = ((s.x - cam * 0.12) % 1100 + 1100) % 1100 - 70
      const a = (0.4 + 0.55 * Math.abs(Math.sin(t * 1.5 + s.ph))) * (1 - k * 0.7) * starAlpha
      ctx.fillStyle = `rgba(255,246,224,${a.toFixed(3)})`
      circle(ctx, sx, s.y, s.r); ctx.fill()
    }

    // 小星星素材点缀（慢速视差）
    if (SPR.starSmall) {
      for (let i = 0; i < 7; i++) {
        const bx = ((i * 260 - cam * 0.18) % 1820 + 1820) % 1820 - 120
        const by = 60 + (i * 71) % 300
        const sc = 0.28 + (i % 3) * 0.08
        ctx.globalAlpha = (0.5 + 0.3 * Math.sin(t * 1.2 + i)) * (1 - k * 0.6)
        ctx.drawImage(SPR.starSmall, bx, by, SPR.starSmall.width * sc, SPR.starSmall.height * sc)
      }
      ctx.globalAlpha = 1
    }

    // 大星星素材（IP 锚点，视差 0.2）
    if (SPR.starBig) {
      const bsx = 780 - cam * 0.2
      const pulse = 1 + Math.sin(t * 2) * 0.06
      const bw = 78 * pulse, bh = SPR.starBig.height / SPR.starBig.width * bw
      const gl = ctx.createRadialGradient(bsx, 118, 4, bsx, 118, 78)
      gl.addColorStop(0, `rgba(255,228,168,${(0.42 * (1 - k * 0.6)).toFixed(3)})`)
      gl.addColorStop(1, 'rgba(255,228,168,0)')
      ctx.fillStyle = gl; circle(ctx, bsx, 118, 78); ctx.fill()
      ctx.globalAlpha = 1 - k * 0.5
      ctx.drawImage(SPR.starBig, bsx - bw / 2, 118 - bh / 2, bw, bh)
      ctx.globalAlpha = 1
    }

    // 远景云朵素材（视差 0.35，淡粉）
    if (SPR.cloud) {
      for (let i = 0; i < 6; i++) {
        const cwid = 340 + (i % 3) * 90
        const chgt = SPR.cloud.height / SPR.cloud.width * cwid
        const cx2 = ((i * 420 - cam * 0.35) % 2520 + 2520) % 2520 - 300
        const cy2 = 250 + (i % 4) * 55 + Math.sin(t * 0.4 + i) * 8
        ctx.globalAlpha = 0.32 * (1 - k * 0.3)
        ctx.drawImage(SPR.cloud, cx2, cy2, cwid, chgt)
      }
      ctx.globalAlpha = 1
    }

    // 下方云海（视差 0.6，更实）
    if (SPR.cloud) {
      for (const c of this.farClouds) {
        const cwid = 300 * c.s
        const chgt = SPR.cloud.height / SPR.cloud.width * cwid
        const cx2 = ((c.x - cam * 0.6) % 3000 + 3000) % 3000 - 320
        const cy2 = c.y - 40 + Math.sin(t * 0.5 + c.x) * 6
        ctx.globalAlpha = 0.62 * (1 - k * 0.25)
        ctx.drawImage(SPR.cloud, cx2, cy2, cwid, chgt)
      }
      ctx.globalAlpha = 1
    }

    // 平台
    for (const p of this.platforms) {
      const px0 = p.cx !== undefined ? p.cx : p.x
      const sx = px0 - cam
      if (sx + p.w < -80 || sx > 1040) continue
      if (p.type === 'fade' && p.state === 'gone') {
        // 消散后的鬼影轮廓
        ctx.strokeStyle = 'rgba(255,249,241,0.22)'
        ctx.setLineDash([7, 7]); ctx.lineWidth = 2
        rr(ctx, sx, p.y - 6, p.w, 16, 8); ctx.stroke()
        ctx.setLineDash([])
        continue
      }
      let alpha = 1
      if (p.type === 'fade' && p.state === 'fading') {
        alpha = 0.35 + 0.65 * (p.fadeT / 1.4)
      }
      ctx.globalAlpha = alpha
      if (p.type === 'island') this.drawIsland(ctx, sx, p.y, p.w, p.h, k)
      else if (p.type === 'thorn') this.drawThorn(ctx, sx, p.y, p.w, t)
      else this.drawCloud(ctx, sx, p.y, p.w, t, k, p)
      ctx.globalAlpha = 1
      // 弹簧云标识
      if (p.type === 'spring') {
        const sq = p.squash
        ctx.fillStyle = `rgba(159,214,168,${(0.85 - sq).toFixed(3)})`
        for (let i = 0; i < 3; i++) {
          const ax = sx + p.w * (0.28 + i * 0.22)
          star4(ctx, ax, p.y - 16 - Math.sin(t * 4 + i) * 4, 6, t); ctx.fill()
        }
      }
      // 消散云计时提示
      if (p.type === 'fade' && p.state === 'fading') {
        const w2 = p.w * (p.fadeT / 0.85)
        ctx.fillStyle = 'rgba(232,146,168,0.75)'
        rr(ctx, sx, p.y - 12, Math.max(0, w2), 4, 2); ctx.fill()
      }
    }

    // 星星收集物（手绘素材）
    for (const s of this.starItems) {
      if (s.got) continue
      const sx = s.x - cam
      if (sx < -50 || sx > 1010) continue
      const bob = Math.sin(t * 2 + s.x * 0.05) * 4
      if (SPR.starBig) {
        const sw = 46 + Math.sin(t * 3 + s.x * 0.1) * 3
        const sh = SPR.starBig.height / SPR.starBig.width * sw
        ctx.drawImage(SPR.starBig, sx - sw / 2, s.y + bob - sh / 2, sw, sh)
      } else {
        const a = 0.8 + 0.2 * Math.sin(t * 3 + s.x * 0.1)
        ctx.fillStyle = `rgba(245,200,150,${a.toFixed(3)})`
        star5(ctx, sx, s.y + bob, s.r, t * 0.8); ctx.fill()
      }
    }

    // 终点：星星的怀抱
    this.drawGoal(ctx, cam, t, k)

    // 粒子
    for (const p of this.particles) {
      ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, p.life)
      circle(ctx, p.x - cam, p.y, 3.6 * p.life); ctx.fill()
    }
    ctx.globalAlpha = 1

    // 星门
    for (const gt of this.gates) {
      const gsx = gt.x - cam
      if (gsx < -80 || gsx > 1040) continue
      const open = gt.open
      ctx.strokeStyle = open ? 'rgba(191,221,190,0.5)' : `rgba(232,146,168,${(0.6 + 0.25 * Math.sin(t * 4)).toFixed(3)})`
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(gsx, 520); ctx.lineTo(gsx, 200)
      ctx.arc(gsx + 40, 200, 40, Math.PI, 0)
      ctx.lineTo(gsx + 80, 520)
      ctx.stroke()
      if (!open) {
        ctx.fillStyle = 'rgba(232,146,168,0.13)'
        ctx.fillRect(gsx, 160, 80, 360)
        drawText(ctx, `✦ ${this.stars}/${gt.need}`, gsx + 40, 175, 18, P.cream, 700)
        if (this.gateBlocked > 0) drawText(ctx, '星星不够，星门不开', gsx + 40, 130, 16, P.sakura, 600)
      } else {
        drawText(ctx, '星门已开', gsx + 40, 175, 16, P.mint, 600)
      }
    }

    // 影鸟
    for (const b of this.birds) {
      const bsx = b.x - cam
      if (bsx < -60 || bsx > 1020) continue
      const flap = Math.sin(t * 8 + b.ph) * 0.5
      ctx.save()
      ctx.translate(bsx, b.y)
      ctx.scale(b.face || 1, 1)
      // 身体
      ctx.fillStyle = 'rgba(74,63,106,0.92)'
      ellipse(ctx, 0, 0, 17, 10); ctx.fill()
      // 头
      circle(ctx, 13, -5, 7); ctx.fill()
      // 尖嘴
      ctx.beginPath(); ctx.moveTo(19, -5); ctx.lineTo(28, -3); ctx.lineTo(19, -1); ctx.closePath(); ctx.fill()
      // 翅膀
      ctx.beginPath()
      ctx.moveTo(-2, -3)
      ctx.quadraticCurveTo(-14, -22 - flap * 14, -30, -6 - flap * 8)
      ctx.quadraticCurveTo(-14, -4, -2, 2)
      ctx.closePath(); ctx.fill()
      // 眼睛
      ctx.fillStyle = 'rgba(245,200,150,0.95)'
      circle(ctx, 15, -6, 1.8); ctx.fill()
      ctx.restore()
    }

    // 风风（手绘素材帧）
    const alpha = this.respawnT > 0 ? 0.45 + 0.3 * Math.sin(t * 20) : 1
    let frame = SPR.idle
    if (!this.onGround) frame = SPR.jump
    else if (Math.abs(this.vx) > 25) frame = (Math.floor(this.phase * 0.6) % 2) ? SPR.run2 : SPR.run1
    if (frame) {
      const fh = 122
      const fw = frame.width / frame.height * fh
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(this.px - cam, this.py + 4)
      if (!this.faceR) ctx.scale(-1, 1)
      ctx.drawImage(frame, -fw * 0.5, -fh, fw, fh)
      ctx.restore()
    } else {
      ctx.save()
      ctx.translate(this.px - cam, this.py - 30)
      if (!this.faceR) ctx.scale(-1, 1)
      drawAntelope(ctx, 0, 0, 1.15, { phase: this.phase, alpha, glow: true })
      ctx.restore()
    }

    // 顺风条纹
    if (this.gust > 0) {
      ctx.strokeStyle = 'rgba(245,200,150,0.28)'; ctx.lineWidth = 2
      for (let i = 0; i < 10; i++) {
        const x = (i * 120 - (t * 400) % 1200 + 1200) % 1200
        const y = 100 + (i * 47) % 360
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 60, y); ctx.stroke()
      }
      drawText(ctx, '顺风！', 480, 180, 32, P.gold, 700)
    }

    // 逆风区提示
    if (this.inWind && !this.ending) {
      ctx.strokeStyle = 'rgba(201,185,223,0.4)'; ctx.lineWidth = 2
      for (let i = 0; i < 12; i++) {
        const wx = ((i * 110 + t * 260) % 1200)
        const wy = 90 + (i * 53) % 380
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 52, wy + 5); ctx.stroke()
      }
      drawText(ctx, '逆风', 480, 145, 22, 'rgba(201,185,223,0.9)', 700)
    }

    // 天气（雨/雪）
    if (this.weatherParts && this.weatherParts.length && !this.ending) {
      if (this.theme.weather === 'rain') {
        ctx.strokeStyle = 'rgba(200,215,240,0.35)'
        ctx.lineWidth = 1.2
        for (const wp of this.weatherParts) {
          ctx.beginPath(); ctx.moveTo(wp.x, wp.y); ctx.lineTo(wp.x - 4, wp.y + wp.len); ctx.stroke()
        }
      } else {
        ctx.fillStyle = 'rgba(255,250,245,0.75)'
        for (const wp of this.weatherParts) {
          circle(ctx, wp.x, wp.y, 1.6 + (wp.len % 3) * 0.5); ctx.fill()
        }
      }
    }

    // 坠落提示文案
    if (this.fallNote > 0) {
      const fa = Math.min(1, this.fallNote / 0.5)
      const msg = this.lostStars > 0 ? `风把你送回了起点 · 掉了 ${this.lostStars} 颗星` : '风把你送回了起点'
      drawText(ctx, msg, 480, 200, 24, `rgba(255,246,224,${(fa * 0.95).toFixed(3)})`, 700)
    }

    // 灵魂线：城市里的身体 ↔ 草原上的灵魂
    if (!this.ending) {
      const tth = this.tether
      const ax = -30, ay = 300
      const pxs = this.px - cam, pys = this.py - 62
      const jitter = tth > 0.7 ? Math.sin(t * 34) * (tth - 0.7) * 12 : 0
      const sag = 130 * (1 - tth) + jitter
      const cr = Math.round(245 + (232 - 245) * Math.max(0, tth - 0.5) * 2)
      const cg = Math.round(200 + (146 - 200) * Math.max(0, tth - 0.5) * 2)
      const cb = Math.round(150 + (168 - 150) * Math.max(0, tth - 0.5) * 2)
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},${(0.35 + tth * 0.5).toFixed(3)})`
      ctx.lineWidth = 2 + tth * 2.2
      ctx.beginPath()
      ctx.moveTo(ax, ay)
      ctx.quadraticCurveTo((ax + pxs) / 2, (ay + pys) / 2 + sag, pxs, pys)
      ctx.stroke()
      const beat = (t * (0.6 + tth * 1.8)) % 1
      const bx = ax + (pxs - ax) * beat
      const by = ay + (pys - ay) * beat + Math.sin(Math.PI * beat) * sag
      ctx.fillStyle = `rgba(255,240,210,${(0.5 + tth * 0.5).toFixed(3)})`
      circle(ctx, bx, by, 3 + tth * 2); ctx.fill()
      if (tth > 0.82) {
        const wa = 0.12 + 0.14 * Math.sin(t * 12)
        ctx.fillStyle = `rgba(232,146,168,${wa.toFixed(3)})`
        ctx.fillRect(0, 0, 960, 600)
        drawText(ctx, '牵挂快绷不住了——回望一下', 480, 215, 24, P.cream, 700)
      }
    }

    // 黎明覆盖
    if (this.ending) {
      ctx.fillStyle = `rgba(255,249,241,${(k * 0.6).toFixed(3)})`
      ctx.fillRect(0, 0, 960, 600)
      if (k > 0.3) {
        drawText(ctx, '风风到了星星的怀里', 480, 268, 34, P.gold, 700)
        const rt = this.rating || 1
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i < rt ? P.gold : 'rgba(85,68,87,0.25)'
          star5(ctx, 424 + i * 56, 322, 20, 0); ctx.fill()
        }
      }
    }

    // === HUD ===
    drawText(ctx, `✦ ${this.stars}/${this.starTotal}`, 78, 40, 23, P.gold, 700)
    // 牵挂条
    ctx.fillStyle = 'rgba(255,249,241,0.22)'; rr(ctx, 24, 58, 128, 9, 5); ctx.fill()
    const tcol = this.tether < 0.5 ? P.gold : (this.tether < 0.82 ? '#F0A878' : '#E8929F')
    ctx.fillStyle = tcol; rr(ctx, 24, 58, 128 * this.tether, 9, 5); ctx.fill()
    drawText(ctx, '牵挂', 24, 84, 13, 'rgba(245,200,150,0.85)', 500, 'left')
    // 关卡名
    drawText(ctx, this.endless ? '无尽星河' : `第 ${this.levelNum} 关 · ${this.levelName}`, 480, 60, 15, 'rgba(245,200,150,0.75)', 500)
    // 进度条 / 无尽距离
    if (this.endless) {
      drawText(ctx, `${Math.floor(this.maxDist * 0.4)} m`, 480, 40, 26, P.gold, 700)
      if (this.g.endlessBest) drawText(ctx, `最佳 ${this.g.endlessBest} m`, 480, 80, 13, 'rgba(245,200,150,0.6)', 500)
    } else {
      const prog = Math.max(0, Math.min(1, this.px / this.goalX))
      ctx.fillStyle = 'rgba(255,249,241,0.25)'; rr(ctx, 330, 28, 300, 10, 5); ctx.fill()
      ctx.fillStyle = P.gold; rr(ctx, 330, 28, 300 * prog, 10, 5); ctx.fill()
      ctx.fillStyle = P.gold; star4(ctx, 640, 33, 8, t); ctx.fill()
    }
    // 操作按钮（半透明）
    this.drawButtons(ctx)
    // 提示
    if (t < 6 && !this.ending) {
      drawText(ctx, '◀ ▶ 移动 · 空格跳跃（可二段）· ↓ 回望松开牵挂', 480, 566, 16, `rgba(245,200,150,${Math.max(0, 1 - t / 7).toFixed(3)})`)
    }
  }

  drawIsland(ctx, x, y, w, h, k) {
    if (SPR.island) {
      const iw = w * 1.12
      const ih = SPR.island.height / SPR.island.width * iw
      ctx.globalAlpha = 1 - k * 0.25
      ctx.drawImage(SPR.island, x - (iw - w) / 2, y - ih * 0.22, iw, ih)
      ctx.globalAlpha = 1
      return
    }
    // 素材未加载时的兜底
    ctx.fillStyle = mix('#FFF9F1', '#8A6848', k * 0.5)
    rr(ctx, x, y, w, h, 20); ctx.fill()
    ctx.fillStyle = mix(P.mint, '#B89060', k * 0.5)
    rr(ctx, x, y, w, 16, 8); ctx.fill()
  }

  drawThorn(ctx, x, y, w, t) {
    // 荆棘云：深紫云 + 尖刺
    const bob = Math.sin(t * 1.1 + x * 0.02) * 2
    const cy = y + bob
    ctx.fillStyle = 'rgba(96,80,132,0.95)'
    ellipse(ctx, x + w * 0.3, cy + 6, w * 0.32, 16); ctx.fill()
    ellipse(ctx, x + w * 0.62, cy + 2, w * 0.34, 18); ctx.fill()
    ellipse(ctx, x + w * 0.86, cy + 6, w * 0.26, 14); ctx.fill()
    // 尖刺
    ctx.fillStyle = 'rgba(150,120,180,0.95)'
    const n = Math.max(3, Math.floor(w / 22))
    for (let i = 0; i < n; i++) {
      const tx = x + 10 + i * (w - 20) / (n - 1)
      ctx.beginPath()
      ctx.moveTo(tx - 6, cy - 2)
      ctx.lineTo(tx, cy - 16 - (i % 2) * 4)
      ctx.lineTo(tx + 6, cy - 2)
      ctx.closePath(); ctx.fill()
    }
  }

  drawCloud(ctx, x, y, w, t, k, p = null) {
    const bob = Math.sin(t * 1.2 + x * 0.02) * 3
    const squash = p && p.squash ? p.squash : 0
    if (SPR.cloud) {
      const cw = w * 1.42
      const ch = SPR.cloud.height / SPR.cloud.width * cw * (1 - squash * 0.5)
      const filter = (this.theme && this.theme.cloudFilter) || 'none'
      if (filter !== 'none') ctx.filter = filter
      ctx.globalAlpha = ctx.globalAlpha * (1 - k * 0.2)
      ctx.drawImage(SPR.cloud, x - (cw - w) / 2, y + bob - ch * 0.40 + squash * 14, cw, ch)
      if (filter !== 'none') ctx.filter = 'none'
      ctx.globalAlpha = 1
      return
    }
    const cy = y + bob
    ctx.fillStyle = `rgba(255,249,241,${(0.95 - k * 0.2).toFixed(3)})`
    ellipse(ctx, x + w * 0.3, cy, w * 0.32, 18); ctx.fill()
    ellipse(ctx, x + w * 0.6, cy - 8, w * 0.36, 20); ctx.fill()
    ellipse(ctx, x + w * 0.85, cy, w * 0.28, 15); ctx.fill()
  }

  drawGoal(ctx, cam, t, k) {
    const gx = this.goalX - cam
    if (gx < -120 || gx > 1080) return
    // 光柱
    const beam = ctx.createLinearGradient(0, 120, 0, 460)
    beam.addColorStop(0, 'rgba(255,228,168,0)')
    beam.addColorStop(1, `rgba(255,228,168,${(0.28 + 0.1 * Math.sin(t * 2)).toFixed(3)})`)
    ctx.fillStyle = beam
    ctx.beginPath()
    ctx.moveTo(gx - 45, 460); ctx.lineTo(gx - 14, 130); ctx.lineTo(gx + 14, 130); ctx.lineTo(gx + 45, 460)
    ctx.closePath(); ctx.fill()
    // 光晕
    const pulse = 1 + Math.sin(t * 2.5) * 0.08
    const glow = ctx.createRadialGradient(gx, 330, 6, gx, 330, 96)
    glow.addColorStop(0, 'rgba(255,228,168,0.6)'); glow.addColorStop(1, 'rgba(255,228,168,0)')
    ctx.fillStyle = glow; circle(ctx, gx, 330, 96); ctx.fill()
    // 终点大星星（手绘素材）
    if (SPR.starBig) {
      const sw = 112 * pulse
      const sh = SPR.starBig.height / SPR.starBig.width * sw
      ctx.drawImage(SPR.starBig, gx - sw / 2, 330 - sh / 2, sw, sh)
    } else {
      ctx.fillStyle = P.gold; star5(ctx, gx, 330, 26 * pulse, t * 0.5); ctx.fill()
    }
    // 环绕小星
    if (SPR.starSmall) {
      for (let i = 0; i < 3; i++) {
        const ang = t * 1.4 + i * (Math.PI * 2 / 3)
        const ssw = 34
        const ssh = SPR.starSmall.height / SPR.starSmall.width * ssw
        ctx.globalAlpha = 0.85
        ctx.drawImage(SPR.starSmall, gx + Math.cos(ang) * 62 - ssw / 2, 330 + Math.sin(ang) * 42 - ssh / 2, ssw, ssh)
        ctx.globalAlpha = 1
      }
    }
  }

  drawButtons(ctx) {
    // 左右移动
    for (const [x, label, active] of [[75, '◀', this.moveL], [225, '▶', this.moveR]]) {
      ctx.fillStyle = active ? 'rgba(245,200,150,0.4)' : 'rgba(255,249,241,0.15)'
      circle(ctx, x, 520, 38); ctx.fill()
      ctx.strokeStyle = 'rgba(245,200,150,0.5)'; ctx.lineWidth = 2
      circle(ctx, x, 520, 38); ctx.stroke()
      drawText(ctx, label, x, 522, 24, P.gold, 700)
    }
    // 回望按钮（松开牵挂）
    const lookActive = this.looking > 0
    ctx.fillStyle = lookActive ? 'rgba(245,185,197,0.5)' : 'rgba(255,249,241,0.15)'
    circle(ctx, 490, 520, 36); ctx.fill()
    ctx.strokeStyle = this.tether > 0.7
      ? `rgba(232,146,168,${(0.6 + 0.4 * Math.sin(this.t * 8)).toFixed(3)})`
      : 'rgba(245,200,150,0.5)'
    ctx.lineWidth = this.tether > 0.7 ? 3.5 : 2
    circle(ctx, 490, 520, 36); ctx.stroke()
    drawText(ctx, '回望', 490, 521, 16, P.gold, 700)
    // 跳跃
    ctx.fillStyle = 'rgba(255,249,241,0.15)'
    circle(ctx, 880, 520, 38); ctx.fill()
    ctx.strokeStyle = 'rgba(245,200,150,0.5)'; ctx.lineWidth = 2
    circle(ctx, 880, 520, 38); ctx.stroke()
    drawText(ctx, '⤒', 880, 522, 26, P.gold, 700)
  }
}

function vgrad(ctx, x1, y1, x2, y2, stops) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2)
  for (const [o, c] of stops) g.addColorStop(o, c)
  return g
}
function mix(c1, c2, k) {
  const a = hex(c1), b = hex(c2)
  const r = Math.round(a[0] + (b[0] - a[0]) * k)
  const g = Math.round(a[1] + (b[1] - a[1]) * k)
  const bl = Math.round(a[2] + (b[2] - a[2]) * k)
  return `rgb(${r},${g},${bl})`
}
function hex(c) { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255] }
function drawText(ctx, str, x, y, size, color, weight = 600, align = 'center') {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y)
}
