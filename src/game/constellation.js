// 星座绘制：把当关摘到的星星连成星座，挂进卧室
import { P, rr, circle, star4, star5 } from './draw.js'

const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'

const NAMES = [
  '小径座', '拾光座', '回廊座', '消散座', '牵挂座',
  '绒毛座', '月牙座', '风铃座', '棉花座', '梦游座',
  '春草座', '奶油座', '夜奔座', '归途座', '晚安座',
]

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

export class Constellation {
  constructor(game) {
    this.g = game
    this.reset(0, 1)
  }

  reset(starCount, seed = 1) {
    const n = Math.max(4, Math.min(9, 3 + Math.round(starCount / 5)))
    const rng = mulberry32(seed * 7919 + n * 131)
    // 在中央区域撒点（尽量分散）
    this.pts = []
    let guard = 0
    while (this.pts.length < n && guard < 500) {
      guard++
      const x = 260 + rng() * 440
      const y = 150 + rng() * 250
      if (this.pts.every(p => Math.hypot(p.x - x, p.y - y) > 78)) {
        this.pts.push({ x, y, ph: rng() * 6.28 })
      }
    }
    this.links = []
    this.sel = -1
    this.t = 0
    this.flash = 0
  }

  onPointer(x, y) {
    // 按钮
    if (y > 500 && y < 556) {
      if (x > 300 && x < 440) { this.links = []; this.sel = -1; return null }   // 清空
      if (x > 520 && x < 680) return 'done'                                     // 完成/跳过
    }
    // 选点连线
    let hit = -1, bd = 44
    this.pts.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y)
      if (d < bd) { bd = d; hit = i }
    })
    if (hit < 0) return null
    if (this.sel < 0) { this.sel = hit; this.g.audio.pluck(); return null }
    if (this.sel === hit) { this.sel = -1; return null }
    const key = [Math.min(this.sel, hit), Math.max(this.sel, hit)].join('-')
    if (!this.links.some(l => l.key === key)) {
      this.links.push({ a: this.sel, b: hit, key })
      this.g.audio.ding()
      this.flash = 0.4
    }
    this.sel = hit
    return null
  }

  update(dt) {
    this.t += dt
    if (this.flash > 0) this.flash -= dt
  }

  data() {
    // 归一化保存
    const name = NAMES[(this.g.nights - 1 + NAMES.length) % NAMES.length]
    return {
      name,
      night: this.g.nights,
      pts: this.pts.map(p => [+(p.x / 960).toFixed(4), +(p.y / 600).toFixed(4)]),
      links: this.links.map(l => [l.a, l.b]),
    }
  }

  draw(ctx) {
    const t = this.t
    // 夜空
    const g = ctx.createLinearGradient(0, 0, 0, 600)
    g.addColorStop(0, '#221C40'); g.addColorStop(1, '#453A72')
    ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 600)
    // 背景细星
    for (let i = 0; i < 70; i++) {
      const bx = (i * 173) % 960, by = (i * 97) % 600
      const a = 0.25 + 0.35 * Math.abs(Math.sin(t * 1.4 + i))
      ctx.fillStyle = `rgba(255,246,224,${a.toFixed(3)})`
      circle(ctx, bx, by, 1 + (i % 3) * 0.5); ctx.fill()
    }

    // 标题
    drawText(ctx, '把星星连成你的星座', 480, 68, 28, P.gold, 700)
    drawText(ctx, '点两颗星星就能连成一条线 · 连好后挂进棉棉的房间', 480, 100, 15, 'rgba(245,200,150,0.75)', 500)

    // 已连的线
    ctx.lineCap = 'round'
    for (const l of this.links) {
      const a = this.pts[l.a], b = this.pts[l.b]
      ctx.strokeStyle = 'rgba(245,200,150,0.85)'
      ctx.lineWidth = 2.5
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      // 线上流动光点
      const k = (t * 0.5) % 1
      ctx.fillStyle = 'rgba(255,246,224,0.9)'
      circle(ctx, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 2.4); ctx.fill()
    }

    // 选中点到光标的虚线提示
    if (this.sel >= 0) {
      const s = this.pts[this.sel]
      ctx.strokeStyle = `rgba(245,185,197,${(0.35 + 0.2 * Math.sin(t * 6)).toFixed(3)})`
      ctx.lineWidth = 2; ctx.setLineDash([6, 8])
      ctx.beginPath(); ctx.arc(s.x, s.y, 30 + 4 * Math.sin(t * 5), 0, Math.PI * 2); ctx.stroke()
      ctx.setLineDash([])
    }

    // 星星点
    this.pts.forEach((p, i) => {
      const pulse = 1 + 0.14 * Math.sin(t * 2.4 + p.ph)
      const isSel = i === this.sel
      if (isSel) {
        const gl = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 34)
        gl.addColorStop(0, 'rgba(245,185,197,0.5)'); gl.addColorStop(1, 'rgba(245,185,197,0)')
        ctx.fillStyle = gl; circle(ctx, p.x, p.y, 34); ctx.fill()
      }
      ctx.fillStyle = isSel ? P.sakura : P.gold
      star5(ctx, p.x, p.y, 13 * pulse, t * 0.4 + p.ph); ctx.fill()
      ctx.fillStyle = 'rgba(255,250,240,0.9)'
      star4(ctx, p.x, p.y, 5 * pulse, -t * 0.5); ctx.fill()
    })

    // 按钮
    const canDone = this.links.length > 0
    ctx.fillStyle = 'rgba(255,249,241,0.16)'
    rr(ctx, 300, 500, 140, 56, 26); ctx.fill()
    ctx.strokeStyle = 'rgba(245,200,150,0.5)'; ctx.lineWidth = 2
    rr(ctx, 300, 500, 140, 56, 26); ctx.stroke()
    drawText(ctx, '清空', 370, 528, 19, P.gold, 600)

    ctx.fillStyle = canDone ? P.sakura : 'rgba(255,249,241,0.16)'
    rr(ctx, 520, 500, 160, 56, 26); ctx.fill()
    ctx.strokeStyle = canDone ? P.brown : 'rgba(245,200,150,0.5)'; ctx.lineWidth = 2.5
    rr(ctx, 520, 500, 160, 56, 26); ctx.stroke()
    drawText(ctx, canDone ? '完成 ✦' : '跳过', 600, 528, 19, canDone ? P.brown : P.gold, 700)

    drawText(ctx, `已连 ${this.links.length} 条线`, 480, 578, 14, 'rgba(245,200,150,0.6)', 500)
  }
}

// 把星座画成 canvas（给 3D 卧室当贴图）
export function renderConstellationCanvas(data, size = 256) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = size
  const ctx = cv.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 0, size)
  g.addColorStop(0, '#2A2450'); g.addColorStop(1, '#443A6E')
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size)
  // 细星
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = 'rgba(255,246,224,0.4)'
    ctx.beginPath(); ctx.arc((i * 71) % size, (i * 53) % size, 0.8, 0, Math.PI * 2); ctx.fill()
  }
  // 把归一化点映射进画布（留边）
  const pad = size * 0.16
  const xs = data.pts.map(p => p[0]), ys = data.pts.map(p => p[1])
  const minX = Math.min(...xs), maxX = Math.max(...xs)
  const minY = Math.min(...ys), maxY = Math.max(...ys)
  const sx = (maxX - minX) || 1, sy = (maxY - minY) || 1
  const map = (p) => [
    pad + ((p[0] - minX) / sx) * (size - pad * 2),
    pad + ((p[1] - minY) / sy) * (size - pad * 2) * 0.82 + size * 0.04,
  ]
  ctx.lineCap = 'round'
  ctx.strokeStyle = 'rgba(245,200,150,0.9)'
  ctx.lineWidth = size * 0.012
  for (const [a, b] of data.links) {
    if (!data.pts[a] || !data.pts[b]) continue
    const pa = map(data.pts[a]), pb = map(data.pts[b])
    ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke()
  }
  for (const p of data.pts) {
    const [x, y] = map(p)
    ctx.fillStyle = '#F5C896'
    star5Canvas(ctx, x, y, size * 0.028)
    ctx.fill()
  }
  // 名字
  ctx.fillStyle = 'rgba(255,246,224,0.92)'
  ctx.font = `700 ${Math.round(size * 0.085)}px ${FONT}`
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText(data.name || '星座', size / 2, size * 0.93)
  return cv
}

function star5Canvas(ctx, x, y, r) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (Math.PI / 5) * i
    const rad = i % 2 === 0 ? r : r * 0.45
    const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
  }
  ctx.closePath()
}

// 星座分享卡（600x800 竖版，适合保存/分享）
export function renderShareCard(data, game, iconImg) {
  const W = 600, H = 800
  const cv = document.createElement('canvas')
  cv.width = W; cv.height = H
  const ctx = cv.getContext('2d')

  // 夜空背景
  const g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#221C40'); g.addColorStop(0.6, '#3D3663'); g.addColorStop(1, '#5A4E85')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  // 细星
  for (let i = 0; i < 90; i++) {
    const bx = (i * 137) % W, by = (i * 89) % H
    ctx.fillStyle = `rgba(255,246,224,${(0.2 + (i % 5) * 0.12).toFixed(2)})`
    ctx.beginPath(); ctx.arc(bx, by, 0.8 + (i % 3) * 0.5, 0, Math.PI * 2); ctx.fill()
  }

  // 顶部：icon + 标题
  if (iconImg && iconImg.complete && iconImg.naturalWidth) {
    ctx.save()
    ctx.beginPath(); ctx.arc(60, 64, 30, 0, Math.PI * 2); ctx.clip()
    ctx.drawImage(iconImg, 30, 34, 60, 60)
    ctx.restore()
    ctx.strokeStyle = '#F5C896'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(60, 64, 31, 0, Math.PI * 2); ctx.stroke()
  }
  ctx.fillStyle = '#F5C896'
  ctx.font = `700 30px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
  ctx.fillText('晚安，棉棉', 104, 60)
  ctx.fillStyle = 'rgba(245,184,160,0.8)'
  ctx.font = `400 15px ${FONT}`
  ctx.fillText('身体是圈养的，灵魂是野生的', 104, 88)

  // 中央：星座图（白边卡片）
  ctx.fillStyle = 'rgba(255,249,241,0.08)'
  rr(ctx, 60, 130, 480, 480, 20); ctx.fill()
  ctx.strokeStyle = 'rgba(245,200,150,0.35)'; ctx.lineWidth = 1.5
  rr(ctx, 60, 130, 480, 480, 20); ctx.stroke()
  const starCv = renderConstellationCanvas(data, 460)
  ctx.drawImage(starCv, 70, 140, 460, 460)

  // 星座名
  ctx.fillStyle = '#F5C896'
  ctx.font = `700 40px ${FONT}`; ctx.textAlign = 'center'
  ctx.fillText(`「${data.name || '星座'}」`, W / 2, 652)

  // 数据行
  ctx.fillStyle = 'rgba(255,246,224,0.85)'
  ctx.font = `400 18px ${FONT}`
  const dateStr = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
  ctx.fillText(`第 ${game.nights} 夜 · 摘了 ${game.lastStars} 颗星 · ${dateStr}`, W / 2, 692)

  // 底部签名
  ctx.fillStyle = 'rgba(245,200,150,0.5)'
  ctx.font = `400 14px ${FONT}`
  ctx.fillText('晚安，棉棉 · 灵魂夜奔', W / 2, 748)
  return cv
}

function drawText(ctx, str, x, y, size, color, weight = 600, align = 'center') {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y)
}
