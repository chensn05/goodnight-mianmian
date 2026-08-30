// 调色板与绘制工具 —— 低饱和粉彩 × 深夜蓝紫，全程不用纯白文字
export const P = {
  cream: '#FFF9F1',
  creamDeep: '#F5E9D8',
  sakura: '#F5B9C5',
  sakuraDeep: '#E89AAB',
  mist: '#A9D6DF',
  mint: '#BFDDBE',
  lavender: '#C9B9DF',
  peach: '#F5B8A0',
  gold: '#F5C896',
  goldDeep: '#E0A868',
  brown: '#554457',
  brownSoft: '#7A6880',
  night0: '#241F3D',
  night1: '#3D3663',
  night2: '#5A4E85',
  dawn0: '#F8D9C4',
  dawn1: '#F5B8A0',
  wall: '#E9DFF2',
  floor: '#E3C4A2',
  floorDeep: '#D4AE85',
}

export const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'

export function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export function circle(ctx, x, y, r) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
}

export function ellipse(ctx, x, y, rx, ry, rot = 0) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2)
}

// 四角星芒
export function star4(ctx, x, y, r, rot = 0) {
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const ang = rot + (Math.PI / 4) * i
    const rad = i % 2 === 0 ? r : r * 0.32
    const px = x + Math.cos(ang) * rad
    const py = y + Math.sin(ang) * rad
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
}

// 五角星
export function star5(ctx, x, y, r, rot = -Math.PI / 2) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const ang = rot + (Math.PI / 5) * i
    const rad = i % 2 === 0 ? r : r * 0.45
    const px = x + Math.cos(ang) * rad
    const py = y + Math.sin(ang) * rad
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
}

export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h)
  for (const [o, c] of stops) g.addColorStop(o, c)
  return g
}

// 棉棉：被领养的小羊，角上套着针织保护套。x,y 为身体中心
export function drawSheep(ctx, x, y, s, opts = {}) {
  const { sleeping = false, blanket = false, blink = false, breath = 0, tint = null, outfit = null } = opts
  const bodyColor = tint || P.cream
  const bs = s * (1 + breath * 0.02)
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(bs / s * s, bs / s * s) // breathing scale subtle
  ctx.scale(1, 1)

  // 影子
  ctx.fillStyle = 'rgba(85,68,87,0.10)'
  ellipse(ctx, 0, 30 * s, 62 * s, 10 * s)
  ctx.fill()

  // 身体：云朵绒毛
  const puff = [
    [-28, 4, 26], [-10, -12, 28], [14, -12, 27], [32, 2, 24],
    [18, 12, 26], [-8, 14, 27], [-32, 14, 20],
  ]
  ctx.fillStyle = bodyColor
  for (const [px, py, pr] of puff) { circle(ctx, px * s, py * s, pr * s); ctx.fill() }
  // 绒毛暗部
  ctx.fillStyle = 'rgba(245,185,197,0.18)'
  for (const [px, py, pr] of [[-8, 14, 22], [18, 12, 21], [-32, 14, 16]]) {
    circle(ctx, px * s, (py + 3) * s, pr * s); ctx.fill()
  }

  // 头（朝左）
  const hx = -42 * s, hy = -6 * s
  ctx.fillStyle = bodyColor
  circle(ctx, hx, hy, 21 * s); ctx.fill()
  // 口鼻
  ctx.fillStyle = '#F7E3CE'
  ellipse(ctx, hx - 9 * s, hy + 6 * s, 11 * s, 8 * s); ctx.fill()

  // 耳朵
  ctx.fillStyle = P.creamDeep
  ellipse(ctx, hx - 4 * s, hy - 19 * s, 9 * s, 5 * s, -0.5); ctx.fill()
  ellipse(ctx, hx + 12 * s, hy - 18 * s, 9 * s, 5 * s, 0.4); ctx.fill()
  ctx.fillStyle = P.sakura
  ellipse(ctx, hx - 4 * s, hy - 18 * s, 5 * s, 2.6 * s, -0.5); ctx.fill()
  ellipse(ctx, hx + 12 * s, hy - 17 * s, 5 * s, 2.6 * s, 0.4); ctx.fill()

  // 针织角套（一粉一薄荷）
  knitCap(ctx, hx - 12 * s, hy - 26 * s, s, P.sakura, P.sakuraDeep)
  knitCap(ctx, hx + 8 * s, hy - 27 * s, s, P.mint, '#9CC49B')

  // 眼睛
  ctx.strokeStyle = P.brown
  ctx.lineWidth = 2.2 * s
  ctx.lineCap = 'round'
  if (sleeping || blink) {
    ctx.beginPath(); ctx.arc(hx - 8 * s, hy + 1 * s, 4 * s, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke()
    ctx.beginPath(); ctx.arc(hx + 6 * s, hy + 1 * s, 4 * s, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke()
  } else {
    ctx.fillStyle = P.brown
    circle(ctx, hx - 8 * s, hy, 2.6 * s); ctx.fill()
    circle(ctx, hx + 6 * s, hy, 2.6 * s); ctx.fill()
  }
  // 鼻子 + 嘴
  ctx.fillStyle = P.brownSoft
  circle(ctx, hx - 13 * s, hy + 5 * s, 1.8 * s); ctx.fill()

  // 腮红
  ctx.fillStyle = 'rgba(245,185,197,0.55)'
  circle(ctx, hx - 16 * s, hy + 10 * s, 4 * s); ctx.fill()
  circle(ctx, hx + 12 * s, hy + 10 * s, 4 * s); ctx.fill()

  // 毯子
  if (blanket) {
    ctx.fillStyle = P.mist
    rr(ctx, -18 * s, -4 * s, 74 * s, 40 * s, 12 * s); ctx.fill()
    ctx.fillStyle = 'rgba(255,249,241,0.85)'
    for (const [sx, sy] of [[0, 8], [22, 18], [42, 8], [12, 28], [34, 28]]) {
      star4(ctx, sx * s - 18 * s + 6 * s, sy * s - 4 * s, 4 * s); ctx.fill()
    }
    // 毯子波浪边
    ctx.strokeStyle = '#8FC3CD'
    ctx.lineWidth = 2 * s
    ctx.beginPath()
    for (let i = 0; i <= 8; i++) {
      const bx = (-18 + i * 9.25) * s
      const by = -4 * s + (i % 2 === 0 ? 0 : 3 * s)
      if (i === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by)
    }
    ctx.stroke()
  }

  // 服饰（叠加在头上/身上）
  if (outfit) drawOutfit(ctx, hx, hy, s, outfit)
  
  ctx.restore()
}

// 2D 服饰配件
function drawOutfit(ctx, hx, hy, s, outfit) {
  ctx.save()
  if (outfit === 'bow') {
    // 粉色蝴蝶结（左耳旁）
    const bx = hx - 4 * s, by = hy - 22 * s
    ctx.fillStyle = P.sakuraDeep
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 10 * s, by - 7 * s); ctx.lineTo(bx - 10 * s, by + 7 * s); ctx.closePath(); ctx.fill()
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 10 * s, by - 7 * s); ctx.lineTo(bx + 10 * s, by + 7 * s); ctx.closePath(); ctx.fill()
    circle(ctx, bx, by, 3.5 * s); ctx.fill()
  } else if (outfit === 'nightcap') {
    // 星星睡帽
    const cx = hx + 2 * s, cy = hy - 24 * s
    ctx.fillStyle = P.lavender
    ctx.beginPath(); ctx.moveTo(cx - 13 * s, cy + 6 * s); ctx.quadraticCurveTo(cx - 10 * s, cy - 12 * s, cx + 12 * s, cy - 8 * s); ctx.quadraticCurveTo(cx + 4 * s, cy + 2 * s, cx + 12 * s, cy + 6 * s); ctx.closePath(); ctx.fill()
    ctx.fillStyle = P.gold; circle(ctx, cx + 12 * s, cy - 8 * s, 3.5 * s); ctx.fill()
    ctx.fillStyle = P.cream; rr(ctx, cx - 14 * s, cy + 4 * s, 26 * s, 6 * s, 3 * s); ctx.fill()
  } else if (outfit === 'scarf') {
    // 薄荷围巾
    ctx.strokeStyle = P.mint; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'
    ctx.beginPath(); ctx.arc(hx + 10 * s, hy + 10 * s, 10 * s, -0.4, Math.PI * 0.8); ctx.stroke()
    ctx.fillStyle = P.mint; rr(ctx, hx + 16 * s, hy + 12 * s, 6 * s, 16 * s, 3 * s); ctx.fill()
  } else if (outfit === 'flower_crown') {
    // 花环
    const cols = [P.sakura, P.gold, P.cream, P.sakura, P.gold]
    for (let i = 0; i < 5; i++) {
      const a = Math.PI + (i / 4) * Math.PI
      ctx.fillStyle = cols[i]
      circle(ctx, hx + Math.cos(a) * 14 * s, hy - 16 * s + Math.sin(a) * 8 * s, 3.5 * s); ctx.fill()
    }
  } else if (outfit === 'halo') {
    // 天使光环
    ctx.strokeStyle = P.gold; ctx.lineWidth = 3.5 * s
    ctx.beginPath(); ctx.ellipse(hx, hy - 32 * s, 13 * s, 5 * s, 0, 0, Math.PI * 2); ctx.stroke()
    const g = ctx.createRadialGradient(hx, hy - 32 * s, 2, hx, hy - 32 * s, 20 * s)
    g.addColorStop(0, 'rgba(245,200,150,0.4)'); g.addColorStop(1, 'rgba(245,200,150,0)')
    ctx.fillStyle = g; circle(ctx, hx, hy - 32 * s, 20 * s); ctx.fill()
  }
  ctx.restore()
}

function knitCap(ctx, x, y, s, c1, c2) {
  ctx.fillStyle = c1
  ctx.beginPath()
  ctx.moveTo(x - 5 * s, y + 4 * s)
  ctx.quadraticCurveTo(x, y - 9 * s, x + 5 * s, y + 4 * s)
  ctx.closePath(); ctx.fill()
  ctx.strokeStyle = c2
  ctx.lineWidth = 1.4 * s
  ctx.beginPath(); ctx.moveTo(x - 3.4 * s, y + 1 * s); ctx.lineTo(x + 3.4 * s, y + 1 * s); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(x - 2 * s, y - 2.5 * s); ctx.lineTo(x + 2 * s, y - 2.5 * s); ctx.stroke()
  ctx.fillStyle = c2
  circle(ctx, x, y - 8 * s, 1.8 * s); ctx.fill()
}

// 风风：灵魂羚羊，深棕剪影 + 金色轮廓光。x,y 为身体中心，phase 为奔跑相位
export function drawAntelope(ctx, x, y, s, opts = {}) {
  const { phase = 0, alpha = 1, glow = true } = opts
  ctx.save()
  ctx.translate(x, y)
  ctx.globalAlpha = alpha

  if (glow) {
    ctx.fillStyle = 'rgba(245,200,150,0.16)'
    ellipse(ctx, 0, 34 * s, 54 * s, 8 * s); ctx.fill()
  }

  const body = P.brown
  const rim = P.gold

  // 腿（前后错开奔跑）
  const legPairs = [
    { hipX: 18, ph: phase },
    { hipX: 26, ph: phase + Math.PI * 0.15 },
    { hipX: -18, ph: phase + Math.PI },
    { hipX: -26, ph: phase + Math.PI * 1.15 },
  ]
  ctx.strokeStyle = body
  ctx.lineCap = 'round'
  for (const leg of legPairs) {
    const sw = Math.sin(leg.ph)
    const lift = Math.max(0, Math.sin(leg.ph + Math.PI / 2)) * 10 * s
    const kx = (leg.hipX + sw * 16) * s
    const ky = 22 * s - lift * 0.4
    const fx = (leg.hipX + sw * 26) * s
    const fy = 40 * s - lift
    ctx.lineWidth = 5 * s
    ctx.beginPath(); ctx.moveTo(leg.hipX * s, 6 * s); ctx.lineTo(kx, ky); ctx.stroke()
    ctx.lineWidth = 3.6 * s
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke()
    // 金色的蹄
    ctx.fillStyle = rim
    circle(ctx, fx, fy, 2.6 * s); ctx.fill()
  }

  // 身体
  ctx.fillStyle = body
  ellipse(ctx, 0, 0, 34 * s, 17 * s, -0.06); ctx.fill()

  // 脖子 + 头
  ctx.beginPath()
  ctx.moveTo(22 * s, -6 * s)
  ctx.quadraticCurveTo(38 * s, -20 * s, 46 * s, -34 * s)
  ctx.quadraticCurveTo(50 * s, -40 * s, 46 * s, -42 * s)
  ctx.quadraticCurveTo(38 * s, -44 * s, 34 * s, -36 * s)
  ctx.quadraticCurveTo(26 * s, -22 * s, 12 * s, -12 * s)
  ctx.closePath(); ctx.fill()

  // 头部
  ellipse(ctx, 48 * s, -40 * s, 10 * s, 7 * s, -0.5); ctx.fill()
  // 吻部
  ctx.fillStyle = '#6A5870'
  ellipse(ctx, 56 * s, -44 * s, 4.5 * s, 3 * s, -0.5); ctx.fill()

  // 耳朵
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.moveTo(42 * s, -46 * s); ctx.lineTo(36 * s, -54 * s); ctx.lineTo(45 * s, -50 * s)
  ctx.closePath(); ctx.fill()

  // 高挑弯曲的双角（金色）
  ctx.strokeStyle = rim
  ctx.lineCap = 'round'
  for (const off of [0, 4]) {
    ctx.lineWidth = (3 - off * 0.3) * s
    ctx.beginPath()
    ctx.moveTo((46 + off) * s, -48 * s)
    ctx.bezierCurveTo((40 + off) * s, -66 * s, (46 + off) * s, -78 * s, (56 + off) * s, -86 * s)
    ctx.stroke()
  }

  // 眼睛
  ctx.fillStyle = rim
  circle(ctx, 50 * s, -42 * s, 1.8 * s); ctx.fill()

  // 尾巴
  ctx.strokeStyle = body
  ctx.lineWidth = 4 * s
  ctx.beginPath()
  ctx.moveTo(-32 * s, -4 * s)
  ctx.quadraticCurveTo(-42 * s, -10 * s + Math.sin(phase * 2) * 3 * s, -44 * s, -2 * s)
  ctx.stroke()

  // 金色轮廓光（背脊一线）
  ctx.strokeStyle = 'rgba(245,200,150,0.75)'
  ctx.lineWidth = 2 * s
  ctx.beginPath()
  ctx.moveTo(-30 * s, -12 * s)
  ctx.quadraticCurveTo(0, -20 * s, 24 * s, -10 * s)
  ctx.stroke()

  ctx.restore()
}

// 纪念品小图标
export function drawSouvenir(ctx, type, x, y, s) {
  ctx.save()
  ctx.translate(x, y)
  if (type === '月光瓶') {
    ctx.fillStyle = 'rgba(169,214,223,0.55)'
    rr(ctx, -10 * s, -12 * s, 20 * s, 26 * s, 6 * s); ctx.fill()
    ctx.fillStyle = P.gold
    rr(ctx, -4 * s, -18 * s, 8 * s, 7 * s, 2 * s); ctx.fill()
    ctx.fillStyle = 'rgba(245,200,150,0.9)'
    circle(ctx, 0, 2 * s, 6 * s); ctx.fill()
    ctx.fillStyle = 'rgba(255,249,241,0.9)'
    star4(ctx, 0, 2 * s, 3.4 * s); ctx.fill()
  } else if (type === '星砂') {
    ctx.fillStyle = P.gold
    ctx.beginPath()
    ctx.moveTo(-12 * s, 12 * s)
    ctx.quadraticCurveTo(0, -10 * s, 12 * s, 12 * s)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = P.cream
    star4(ctx, -3 * s, 2 * s, 2.6 * s); ctx.fill()
    star4(ctx, 5 * s, 6 * s, 2 * s); ctx.fill()
  } else { // 风干的草
    ctx.strokeStyle = '#C9A86B'
    ctx.lineWidth = 2.4 * s
    ctx.lineCap = 'round'
    for (const [dx, bend] of [[-6, -6], [0, 2], [6, 8]]) {
      ctx.beginPath()
      ctx.moveTo(dx * s, 12 * s)
      ctx.quadraticCurveTo((dx + bend) * s, -4 * s, (dx + bend * 1.6) * s, -14 * s)
      ctx.stroke()
    }
    ctx.fillStyle = P.gold
    circle(ctx, -12 * s, -14 * s, 2 * s); ctx.fill()
  }
  ctx.restore()
}
