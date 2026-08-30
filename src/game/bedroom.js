// 卧室场景：棉棉的小窝 + 睡前仪式
import { P, rr, circle, drawSheep, drawSouvenir, star4 } from './draw.js'

const SLOTS = [
  { key: 'chime', box: [350, 30, 100, 116], label: '风铃' },
  { key: 'curtain', box: [100, 64, 260, 226], label: '窗帘' },
  { key: 'lamp', box: [640, 30, 120, 120], label: '星星灯' },
  { key: 'cup', box: [585, 355, 70, 62], label: '水杯' },
  { key: 'blanket', box: [660, 362, 230, 76], label: '毯子' },
]
const BED_BOX = [630, 310, 280, 200]

export class Bedroom {
  constructor(game) {
    this.g = game
    this.reset()
  }
  reset() {
    this.done = { chime: false, curtain: false, lamp: false, cup: false, blanket: false }
    this.anim = { chime: 0, curtain: 0, lamp: 0, cup: 0, blanket: 0 }
    this.t = 0
    this.chimeSwing = 99
    this.blink = 0
    this.blinkT = 2 + Math.random() * 3
    this.morning = false
    this.particles = []
  }
  requiredDone() { return this.done.curtain && this.done.cup && this.done.blanket }
  onPointer(x, y) {
    if (this.morning) return null
    for (const s of SLOTS) {
      if (this.done[s.key]) continue
      if (hitBox(s.box, x, y)) {
        this.done[s.key] = true
        if (s.key === 'chime') { this.g.flags.windChime = true; this.chimeSwing = 0; this.g.audio.chime() }
        else if (s.key === 'curtain') { this.g.audio.pluck() }
        else if (s.key === 'lamp') { this.g.flags.starLamp = true; this.g.audio.ding() }
        else if (s.key === 'cup') { this.g.audio.pluck() }
        else if (s.key === 'blanket') { this.g.audio.pluck() }
        this.spawnHearts(s.box[0] + s.box[2] / 2, s.box[1] + s.box[3] / 2)
        if (this.requiredDone()) {
          this.g.audio.sparkle()
          return 'hint_bed'
        }
        return 'hint_progress'
      }
    }
    if (this.requiredDone() && hitBox(BED_BOX, x, y)) {
      return 'bed_click'
    }
    return null
  }
  spawnHearts(x, y) {
    for (let i = 0; i < 7; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 44,
        y: y - 6 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 30,
        vy: -36 - Math.random() * 40,
        life: 1,
        r: 6 + Math.random() * 5,
        rot: (Math.random() - 0.5) * 0.6,
      })
    }
  }
  update(dt) {
    this.t += dt
    this.chimeSwing += dt
    for (const k of Object.keys(this.done)) {
      if (this.done[k]) this.anim[k] = Math.min(1, this.anim[k] + dt * 1.8)
    }
    // 眨眼
    this.blinkT -= dt
    if (this.blinkT <= 0) {
      this.blink = 1
      this.blinkT = 2.5 + Math.random() * 3
    }
    if (this.blink > 0) this.blink = Math.max(0, this.blink - dt * 6)
    // 粒子
    for (const p of this.particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= 1 - dt * 0.7; p.life -= dt * 0.65
    }
    this.particles = this.particles.filter(p => p.life > 0)
  }

  draw(ctx) {
    if (this.morning) return this.drawMorning(ctx)
    const t = this.t
    // 墙面 + 地板
    let g = vgrad(ctx, 0, 0, 0, 600, [[0, P.wall], [0.72, P.wall], [0.72, P.floor], [1, P.floorDeep]])
    ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 600)
    // 踢脚线
    ctx.strokeStyle = 'rgba(85,68,87,0.3)'; ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(0, 430); ctx.lineTo(960, 430); ctx.stroke()
    // 地板缝
    ctx.strokeStyle = 'rgba(85,68,87,0.12)'; ctx.lineWidth = 1.5
    for (let i = 0; i < 8; i++) {
      const x = i * 140 - 40
      ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x + 40, 600); ctx.stroke()
    }

    this.drawWindow(ctx)
    this.drawDoor(ctx)
    this.drawShelf(ctx)
    this.drawLamp(ctx)
    this.drawChime(ctx)
    // 地毯
    ctx.fillStyle = P.sakura; ellipse(ctx, 540, 510, 150, 36); ctx.fill()
    ctx.fillStyle = P.cream; ellipse(ctx, 540, 510, 102, 24); ctx.fill()
    ctx.fillStyle = 'rgba(232,154,171,0.3)'
    for (const [px, py, pr] of [[-60, 4, 5], [0, -6, 6], [54, 4, 5], [0, 14, 4]]) {
      star4(ctx, 540 + px, 510 + py, pr); ctx.fill()
    }
    this.drawNightstand(ctx)
    this.drawBed(ctx)

    // 爱心粒子
    for (const p of this.particles) {
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life)
      ctx.fillStyle = P.sakuraDeep
      ctx.translate(p.x, p.y); ctx.rotate(p.rot)
      heart(ctx, 0, 0, p.r); ctx.fill()
      ctx.restore()
    }

    // 夜幕叠加（越完整越暗）
    const doneCount = Object.values(this.done).filter(Boolean).length
    if (doneCount > 0) {
      const k = doneCount / 5
      ctx.fillStyle = `rgba(36,31,61,${(0.08 + 0.24 * k).toFixed(3)})`
      ctx.fillRect(0, 0, 960, 600)
    }

    // 未完成项的脉冲光圈
    if (!this.requiredDone()) {
      for (const s of SLOTS) {
        if (this.done[s.key]) continue
        const a = 0.3 + 0.22 * Math.sin(t * 3 + s.box[0])
        ctx.strokeStyle = `rgba(232,169,107,${a.toFixed(3)})`
        ctx.lineWidth = 2.5
        circle(ctx, s.box[0] + s.box[2] / 2, s.box[1] + s.box[3] / 2, 28 + 5 * Math.sin(t * 3))
        ctx.stroke()
      }
    }

    // 仪式就绪：床呼吸发光
    if (this.requiredDone()) {
      const a = 0.35 + 0.25 * Math.sin(t * 4)
      ctx.strokeStyle = `rgba(245,185,197,${a.toFixed(3)})`
      ctx.lineWidth = 4; rr(ctx, BED_BOX[0] - 8, BED_BOX[1] - 8, BED_BOX[2] + 16, BED_BOX[3] + 16, 28); ctx.stroke()
      // zzz
      const zt = (t % 2.2) / 2.2
      ctx.fillStyle = P.gold
      drawText(ctx, 'z', 818, 326 - zt * 26, 20 * (1 + zt * 0.3), `rgba(245,200,150,${(1 - zt).toFixed(3)})`, 700)
      drawText(ctx, 'Z', 840, 304 - zt * 22, 28 * (1 + zt * 0.3), `rgba(245,200,150,${(1 - zt * 0.8).toFixed(3)})`, 700)
    }
  }

  // ===== 早晨版本 =====
  drawMorning(ctx) {
    const t = this.t
    let g = vgrad(ctx, 0, 0, 0, 600, [[0, '#FBEFE3'], [0.72, P.dawn0], [0.72, '#EFD3AE'], [1, '#E2BE95']])
    ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 600)
    ctx.strokeStyle = 'rgba(85,68,87,0.18)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(0, 430); ctx.lineTo(960, 430); ctx.stroke()
    for (let i = 0; i < 8; i++) {
      const x = i * 140 - 40
      ctx.strokeStyle = 'rgba(85,68,87,0.08)'; ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x + 40, 600); ctx.stroke()
    }
    this.drawWindowMorning(ctx)
    this.drawDoor(ctx)
    this.drawShelf(ctx)
    // 阳光柱
    ctx.fillStyle = 'rgba(245,200,150,0.14)'
    ctx.beginPath(); ctx.moveTo(120, 280); ctx.lineTo(340, 280); ctx.lineTo(600, 600); ctx.lineTo(280, 600); ctx.closePath(); ctx.fill()
    // 地毯
    ctx.fillStyle = P.sakura; ellipse(ctx, 540, 510, 150, 36); ctx.fill()
    ctx.fillStyle = P.cream; ellipse(ctx, 540, 510, 102, 24); ctx.fill()
    this.drawNightstand(ctx)
    this.drawBedMorning(ctx)
    // 浮尘
    for (let i = 0; i < 14; i++) {
      const x = (i * 173 + t * 14) % 960
      const y = 80 + ((i * 97) % 380) + 6 * Math.sin(t + i)
      ctx.fillStyle = 'rgba(232,169,107,0.32)'
      circle(ctx, x, y, 2.2); ctx.fill()
    }
  }

  // ===== 房间元素 =====
  drawWindow(ctx) {
    const t = this.t
    const oi = this.anim.curtain
    // 窗框
    ctx.fillStyle = P.brown
    rr(ctx, 100, 64, 260, 226, 10); ctx.fill()
    ctx.fillStyle = P.night1
    rr(ctx, 110, 74, 240, 206, 6); ctx.fill()
    ctx.save()
    ctx.beginPath(); rr(ctx, 110, 74, 240, 206, 6); ctx.clip()
    // 天空
    const sg = vgrad(ctx, 0, 74, 0, 280, [[0, P.night1], [1, '#453A6E']])
    ctx.fillStyle = sg; ctx.fillRect(110, 74, 240, 206)
    // 星星
    for (const [sx, sy, sr, ph] of WIN_STARS) {
      const a = 0.4 + 0.5 * Math.abs(Math.sin(t * 1.5 + ph))
      ctx.fillStyle = `rgba(245,200,150,${a.toFixed(3)})`
      circle(ctx, sx, sy, sr); ctx.fill()
    }
    // 大星（IP 连接物）
    const a = 0.78 + 0.22 * Math.sin(t * 2)
    ctx.fillStyle = `rgba(245,200,150,${a.toFixed(3)})`
    star4(ctx, 300, 120, 13, t * 0.4); ctx.fill()
    // 光晕
    const glow = ctx.createRadialGradient(300, 120, 2, 300, 120, 34)
    glow.addColorStop(0, 'rgba(245,200,150,0.35)'); glow.addColorStop(1, 'rgba(245,200,150,0)')
    ctx.fillStyle = glow; circle(ctx, 300, 120, 34); ctx.fill()
    // 城市
    ctx.fillStyle = '#1E1A33'
    for (const b of CITY) ctx.fillRect(b[0], b[1], b[2], 280 - b[1])
    ctx.fillStyle = 'rgba(245,200,150,0.85)'
    for (const w of CITY_WIN) ctx.fillRect(w[0], w[1], 4, 5)
    ctx.restore()
    // 十字窗棂
    ctx.strokeStyle = P.brown; ctx.lineWidth = 6
    ctx.beginPath(); ctx.moveTo(230, 74); ctx.lineTo(230, 280); ctx.moveTo(110, 177); ctx.lineTo(350, 177); ctx.stroke()
    // 窗帘杆
    ctx.strokeStyle = P.brownSoft; ctx.lineWidth = 5
    ctx.beginPath(); ctx.moveTo(92, 58); ctx.lineTo(368, 58); ctx.stroke()
    // 窗帘
    const w = 26 + 100 * oi
    ctx.fillStyle = P.sakura
    rr(ctx, 100, 62, w, 232, 8); ctx.fill()
    rr(ctx, 360 - w, 62, w, 232, 8); ctx.fill()
    // 褶皱
    ctx.strokeStyle = 'rgba(85,68,87,0.18)'; ctx.lineWidth = 2
    for (let i = 1; i < 4; i++) {
      const x1 = 100 + w * i / 4; ctx.beginPath(); ctx.moveTo(x1, 68); ctx.lineTo(x1, 290); ctx.stroke()
      const x2 = 360 - w + w * i / 4; ctx.beginPath(); ctx.moveTo(x2, 68); ctx.lineTo(x2, 290); ctx.stroke()
    }
  }
  drawWindowMorning(ctx) {
    ctx.fillStyle = P.brown; rr(ctx, 100, 64, 260, 226, 10); ctx.fill()
    ctx.save(); ctx.beginPath(); rr(ctx, 110, 74, 240, 206, 6); ctx.clip()
    const sg = vgrad(ctx, 0, 74, 0, 280, [[0, '#F8D9C4'], [1, '#FBE3C4']])
    ctx.fillStyle = sg; ctx.fillRect(110, 74, 240, 206)
    // 太阳
    const sg2 = ctx.createRadialGradient(300, 210, 0, 300, 210, 48)
    sg2.addColorStop(0, '#F5B37E'); sg2.addColorStop(0.6, '#F8D9A0'); sg2.addColorStop(1, 'rgba(245,200,150,0)')
    ctx.fillStyle = sg2; circle(ctx, 300, 210, 48); ctx.fill()
    // 小鸟
    ctx.strokeStyle = 'rgba(85,68,87,0.55)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(180, 130, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke()
    ctx.beginPath(); ctx.arc(210, 148, 8, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke()
    ctx.restore()
    ctx.strokeStyle = P.brown; ctx.lineWidth = 6
    ctx.beginPath(); ctx.moveTo(230, 74); ctx.lineTo(230, 280); ctx.moveTo(110, 177); ctx.lineTo(350, 177); ctx.stroke()
    ctx.strokeStyle = P.brownSoft; ctx.lineWidth = 5
    ctx.beginPath(); ctx.moveTo(92, 58); ctx.lineTo(368, 58); ctx.stroke()
    ctx.fillStyle = P.sakura
    rr(ctx, 100, 62, 26, 232, 8); ctx.fill()
    rr(ctx, 334, 62, 26, 232, 8); ctx.fill()
  }

  drawDoor(ctx) {
    // 门缝漏光
    const g = vgrad(ctx, 80, 430, 0, 130, [[0, 'rgba(245,200,150,0.45)'], [1, 'rgba(245,200,150,0)']])
    ctx.fillStyle = g
    ctx.beginPath(); ctx.moveTo(80, 430); ctx.lineTo(148, 430); ctx.lineTo(100, 560); ctx.lineTo(30, 560); ctx.closePath(); ctx.fill()
    // 门框
    ctx.fillStyle = P.brown; rr(ctx, 18, 246, 72, 190, 8); ctx.fill()
    ctx.fillStyle = '#6B5870'; rr(ctx, 26, 254, 56, 174, 6); ctx.fill()
    // 门缝金线
    ctx.fillStyle = P.gold; rr(ctx, 70, 254, 14, 174, 4); ctx.fill()
    ctx.fillStyle = P.goldDeep; circle(ctx, 38, 344, 4); ctx.fill()
  }

  drawShelf(ctx) {
    ctx.fillStyle = '#C89B72'; rr(ctx, 420, 128, 220, 12, 4); ctx.fill()
    ctx.fillStyle = 'rgba(85,68,87,0.2)'; rr(ctx, 420, 140, 220, 4, 2); ctx.fill()
    const sv = this.g.souvenirs.slice(-5)
    sv.forEach((name, i) => drawSouvenir(ctx, name, 450 + i * 44, 106, 1.6))
    if (!sv.length) {
      ctx.fillStyle = 'rgba(85,68,87,0.4)'
      ctx.font = `500 13px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText('展示架 · 还空着', 530, 112)
    }
  }

  drawLamp(ctx) {
    const t = this.t
    const on = this.anim.lamp
    ctx.strokeStyle = P.brownSoft; ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(700, 0); ctx.lineTo(700, 66); ctx.stroke()
    // 光晕
    const r = 1 - on * 0.55
    const g = ctx.createRadialGradient(700, 96, 6, 700, 96, 130 * r)
    g.addColorStop(0, `rgba(245,200,150,${(0.52 - 0.26 * on).toFixed(3)})`)
    g.addColorStop(1, 'rgba(245,200,150,0)')
    ctx.fillStyle = g; circle(ctx, 700, 96, 130 * r); ctx.fill()
    ctx.fillStyle = P.gold; star4(ctx, 700, 96, 22, Math.sin(t) * 0.1); ctx.fill()
    ctx.strokeStyle = P.goldDeep; ctx.lineWidth = 2; star4(ctx, 700, 96, 22, Math.sin(t) * 0.1); ctx.stroke()
    if (on > 0.5) {
      for (const [sx, sy, ph] of [[520, 60, 0], [590, 42, 1.2], [780, 52, 2.4]]) {
        const a = 0.3 + 0.4 * Math.abs(Math.sin(t * 2 + ph))
        ctx.fillStyle = `rgba(232,169,107,${a.toFixed(3)})`
        star4(ctx, sx, sy, 6, t + ph); ctx.fill()
      }
    }
  }

  drawChime(ctx) {
    const t = this.t
    const sw = Math.sin(t * 6) * Math.exp(-this.chimeSwing * 0.9) * 0.36
    ctx.save(); ctx.translate(395, 26); ctx.rotate(sw)
    ctx.strokeStyle = P.brownSoft; ctx.lineWidth = 2.5
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke()
    ctx.fillStyle = P.goldDeep; rr(ctx, -22, 14, 44, 8, 4); ctx.fill()
    const rods = [[-14, P.sakura], [0, P.mist], [14, P.lavender]]
    for (const [dx, col] of rods) {
      ctx.strokeStyle = 'rgba(85,68,87,0.5)'; ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.moveTo(dx, 22); ctx.lineTo(dx, 34); ctx.stroke()
      ctx.fillStyle = col; rr(ctx, dx - 4, 34, 8, 32, 4); ctx.fill()
    }
    ctx.fillStyle = P.gold; circle(ctx, 0, 74, 5); ctx.fill()
    ctx.restore()
  }

  drawNightstand(ctx) {
    ctx.fillStyle = '#B98A63'; rr(ctx, 576, 406, 54, 66, 8); ctx.fill()
    ctx.fillStyle = P.goldDeep; circle(ctx, 603, 438, 4); ctx.fill()
    const ca = this.anim.cup
    const cx = 603 + 32 * easeOut(ca)
    ctx.fillStyle = P.mist; rr(ctx, cx - 12, 382, 24, 22, 6); ctx.fill()
    ctx.strokeStyle = P.brownSoft; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(cx + 14, 392, 7, -Math.PI / 2, Math.PI / 2); ctx.stroke()
    if (ca > 0.4) {
      const t = this.t
      ctx.strokeStyle = 'rgba(122,104,128,0.45)'; ctx.lineWidth = 1.8
      for (const dx of [-4, 4]) {
        ctx.beginPath(); ctx.moveTo(cx + dx, 376)
        ctx.quadraticCurveTo(cx + dx + 4 * Math.sin(t * 2 + dx), 366, cx + dx, 358)
        ctx.stroke()
      }
    }
  }

  drawBed(ctx) {
    const t = this.t
    // 床架
    ctx.fillStyle = '#B98A63'; rr(ctx, 628, 436, 286, 64, 10); ctx.fill()
    ctx.fillStyle = '#9A704E'; rr(ctx, 636, 498, 14, 26, 4); ctx.fill(); rr(ctx, 892, 498, 14, 26, 4); ctx.fill()
    // 床头板
    ctx.fillStyle = '#B98A63'; rr(ctx, 894, 316, 26, 186, 10); ctx.fill()
    // 床垫
    ctx.fillStyle = P.cream; rr(ctx, 632, 398, 270, 44, 12); ctx.fill()
    // 枕头
    ctx.fillStyle = P.lavender; rr(ctx, 846, 378, 52, 30, 10); ctx.fill()
    ctx.fillStyle = 'rgba(255,249,241,0.5)'; rr(ctx, 852, 384, 40, 18, 8); ctx.fill()
    // 棉棉
    const breath = Math.sin(t * 2.2)
    drawSheep(ctx, 752, 392, 1, {
      sleeping: this.done.blanket,
      blanket: this.done.blanket,
      blink: this.blink > 0.5,
      breath,
    })
  }

  drawBedMorning(ctx) {
    ctx.fillStyle = '#B98A63'; rr(ctx, 628, 436, 286, 64, 10); ctx.fill()
    ctx.fillStyle = '#9A704E'; rr(ctx, 636, 498, 14, 26, 4); ctx.fill(); rr(ctx, 892, 498, 14, 26, 4); ctx.fill()
    ctx.fillStyle = '#B98A63'; rr(ctx, 894, 316, 26, 186, 10); ctx.fill()
    ctx.fillStyle = P.cream; rr(ctx, 632, 398, 270, 44, 12); ctx.fill()
    ctx.fillStyle = P.lavender; rr(ctx, 846, 378, 52, 30, 10); ctx.fill()
    drawSheep(ctx, 752, 392, 1, { sleeping: true, blanket: true })
  }
}

function hitBox(b, x, y) { return x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3] }
function easeOut(k) { return 1 - Math.pow(1 - k, 3) }
function vgrad(ctx, x1, y1, x2, y2, stops) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2)
  for (const [o, c] of stops) g.addColorStop(o, c)
  return g
}
function heart(ctx, x, y, r) {
  ctx.beginPath()
  ctx.moveTo(x, y + r * 0.9)
  ctx.bezierCurveTo(x - r * 1.4, y - r * 0.2, x - r * 0.7, y - r * 1.2, x, y - r * 0.35)
  ctx.bezierCurveTo(x + r * 0.7, y - r * 1.2, x + r * 1.4, y - r * 0.2, x, y + r * 0.9)
  ctx.closePath()
}
function drawText(ctx, str, x, y, size, color, weight = 600) {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y)
}

const WIN_STARS = [[140, 110, 1.6, 0], [180, 150, 1.2, 1.3], [250, 100, 1.4, 2.1], [320, 160, 1.2, 0.7], [200, 120, 1, 2.9], [270, 140, 0.9, 3.8], [160, 95, 1.1, 5.2]]
const CITY = [[118, 190, 34, 90], [156, 168, 28, 112], [188, 200, 26, 80], [246, 176, 32, 104], [282, 196, 26, 84], [312, 182, 30, 98]]
const CITY_WIN = [[126, 205], [138, 225], [164, 185], [172, 210], [196, 215], [254, 192], [262, 220], [290, 210], [320, 200], [252, 205]]

const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'
