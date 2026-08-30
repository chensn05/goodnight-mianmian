// 2D 卧室场景：AI 手绘背景 + 交互热点
import { P, rr, circle, star4, drawSheep, drawSouvenir } from './draw.js'
import { drawItemIcon } from './store.js'
import bedroomBgUrl from './assets/bedroom.jpg'

const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'

// 热点位置（逻辑坐标 960x600，按 AI 卧室图元素定位）
// AI 图 1:1，cover 进 960x600：logical_x = imgX*960, logical_y = imgY*960 - 180
const ITEM_POS = {
  curtain: { x: 288, y: 185, r: 70 },   // 窗户
  chime:   { x: 528, y: 80,  r: 60 },   // 云朵挂饰（当风铃）
  lamp:    { x: 208, y: 280, r: 60 },   // 落地灯
  cup:     { x: 476, y: 465, r: 55 },   // 茶几上的杯子
  blanket: { x: 600, y: 345, r: 80 },   // 床
  bed:     { x: 600, y: 345, r: 80 },   // 棉棉在床上
}

// 已购家具的 2D 摆放位置 [x, y, scale]
const FURNITURE_POS = {
  floor_lamp:   [810, 445, 1.5],
  beanbag:      [835, 505, 1.4],
  tea_table:    [250, 520, 1.2],
  painting:     [760, 140, 1.4],
  vase:         [455, 498, 0.9],
  cloud_pillow: [655, 332, 1.0],
  music_box:    [405, 503, 0.9],
  star_rug:     [620, 522, 1.4],
}

export class Bedroom2D {
  constructor(game) {
    this.g = game
    this.itemPos = ITEM_POS
    this.bg = new Image()
    this.bgReady = false
    this.bg.onload = () => { this.bgReady = true }
    this.bg.src = bedroomBgUrl
    this.placedFurniture = new Set()
    this.outfit = null
    this.skin = 'cream'
    this.souvenirs = []
    this.reset()
  }

  reset() {
    this.done = { chime: false, curtain: false, lamp: false, cup: false, blanket: false }
    this.anim = { chime: 0, curtain: 0, lamp: 0, cup: 0, blanket: 0 }
    this.morning = false
    this.t = 0
    this.particles = []
  }

  requiredDone() { return this.done.curtain && this.done.cup && this.done.blanket }
  doneCount() { return Object.values(this.done).filter(Boolean).length }

  onPointer(x, y) {
    // 仪式完成后点床/棉棉
    if (this.requiredDone()) {
      const bp = ITEM_POS.bed
      if (Math.hypot(x - bp.x, y - bp.y) < bp.r) return 'bed_click'
    }
    for (const [key, p] of Object.entries(ITEM_POS)) {
      if (key === 'bed' || key === 'blanket') continue
      if (this.done[key]) continue
      if (Math.hypot(x - p.x, y - p.y) < p.r) {
        this.trigger(key)
        return this.requiredDone() ? 'hint_bed' : 'hint_progress'
      }
    }
    // 毯子（在床上）
    if (!this.done.blanket) {
      const p = ITEM_POS.blanket
      if (Math.hypot(x - p.x, y - p.y) < p.r) {
        this.trigger('blanket')
        return this.requiredDone() ? 'hint_bed' : 'hint_progress'
      }
    }
    return null
  }

  trigger(key) {
    this.done[key] = true
    if (key === 'chime') { this.g.flags.windChime = true; this.g.audio.chime() }
    else if (key === 'lamp') { this.g.flags.starLamp = true; this.g.audio.ding() }
    else { this.g.audio.pluck() }
    const p = ITEM_POS[key]
    this.spawnHearts(p.x, p.y)
    if (this.requiredDone()) this.g.audio.sparkle()
  }

  spawnHearts(x, y) {
    for (let i = 0; i < 8; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 50,
        y: y - 8 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 30,
        vy: -36 - Math.random() * 40,
        life: 1, r: 6 + Math.random() * 5,
        rot: (Math.random() - 0.5) * 0.6,
      })
    }
  }

  setMorning(v) { this.morning = v }
  addSouvenir(name) { this.souvenirs.push(name); if (this.souvenirs.length > 5) this.souvenirs = this.souvenirs.slice(-5) }
  placeFurniture(id) { this.placedFurniture.add(id) }
  equipOutfit(id) { this.outfit = id }
  equipSkin(id) { this.skin = id || 'cream' }
  applyInventory(game) {
    this.placedFurniture = new Set(game.inventory.furniture)
    this.equipOutfit(game.equipped?.outfit)
    this.equipSkin(game.equipped?.skin)
  }

  update(dt) {
    this.t += dt
    for (const k of Object.keys(this.done)) {
      if (this.done[k]) this.anim[k] = Math.min(1, this.anim[k] + dt * 1.8)
    }
    for (const p of this.particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= 1 - dt * 0.7; p.life -= dt * 0.65
    }
    this.particles = this.particles.filter(p => p.life > 0)
  }

  draw(ctx) {
    const t = this.t
    // 背景图（cover 填充 960x600）
    if (this.bgReady) {
      ctx.drawImage(this.bg, 0, -180, 960, 960)
    } else {
      // 加载中占位：粉彩渐变
      const g = ctx.createLinearGradient(0, 0, 0, 600)
      g.addColorStop(0, '#FAD9E0'); g.addColorStop(1, '#FFF9F1')
      ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 600)
    }

    // 清晨光效
    if (this.morning) {
      ctx.fillStyle = 'rgba(248,217,196,0.25)'
      ctx.fillRect(0, 0, 960, 600)
    }

    // 窗帘拉拢动画（在窗户区域叠加粉色帘子）
    if (this.anim.curtain > 0) {
      const k = this.anim.curtain
      ctx.fillStyle = `rgba(245,185,197,${(0.88 * k).toFixed(3)})`
      const cw = 80 * k
      rr(ctx, 210, 105, cw, 160, 8); ctx.fill()
      rr(ctx, 370 - cw, 105, cw, 160, 8); ctx.fill()
    }

    // 落地灯开灯暖光
    if (this.anim.lamp > 0) {
      const g = ctx.createRadialGradient(208, 270, 10, 208, 270, 110)
      g.addColorStop(0, `rgba(245,200,150,${(0.4 * this.anim.lamp).toFixed(3)})`)
      g.addColorStop(1, 'rgba(245,200,150,0)')
      ctx.fillStyle = g; circle(ctx, 208, 270, 110); ctx.fill()
    }

    // 云朵挂饰（风铃）闪光
    if (this.anim.chime > 0) {
      for (let i = 0; i < 4; i++) {
        const a = 0.4 + 0.4 * Math.sin(t * 4 + i * 1.5)
        ctx.fillStyle = `rgba(245,200,150,${(a * this.anim.chime).toFixed(3)})`
        star4(ctx, 528 + (i - 1.5) * 22, 96 + (i % 2) * 14, 5, t + i); ctx.fill()
      }
    }

    // 杯子热气 + 微光
    if (this.anim.cup > 0) {
      ctx.strokeStyle = `rgba(122,104,128,${(0.5 * this.anim.cup).toFixed(3)})`
      ctx.lineWidth = 2
      for (const dx of [-4, 4]) {
        ctx.beginPath()
        ctx.moveTo(476 + dx, 458)
        ctx.quadraticCurveTo(476 + dx + 4 * Math.sin(t * 2 + dx), 448, 476 + dx, 440)
        ctx.stroke()
      }
    }

    // 已购家具
    for (const id of this.placedFurniture) {
      const pos = FURNITURE_POS[id]
      if (pos) drawItemIcon(ctx, id, pos[0], pos[1], pos[2])
    }

    // 纪念品（左上角墙架）
    if (this.souvenirs.length) {
      ctx.fillStyle = 'rgba(200,155,114,0.9)'
      rr(ctx, 55, 120, 170, 8, 4); ctx.fill()
      this.souvenirs.forEach((name, i) => {
        drawSouvenir(ctx, name, 80 + i * 32, 110, 1.3)
      })
    }

    // 棉棉（躺在床上）
    const breath = Math.sin(t * 2.2)
    drawSheep(ctx, 604, 340, 0.85, {
      sleeping: this.done.blanket,
      blanket: this.done.blanket,
      breath,
      tint: { cream: '#FFF9F1', sakura: '#FAD9E0', mint: '#DFF2E4', starry: '#DDD0F0' }[this.skin] || '#FFF9F1',
      outfit: this.outfit,
    })

    // 爱心粒子
    for (const p of this.particles) {
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life)
      ctx.fillStyle = P.sakuraDeep
      ctx.translate(p.x, p.y); ctx.rotate(p.rot)
      heart(ctx, 0, 0, p.r); ctx.fill()
      ctx.restore()
    }

    // 仪式进度暗幕
    const dc = this.doneCount()
    if (dc > 0 && !this.morning) {
      const k = dc / 5
      ctx.fillStyle = `rgba(36,31,61,${(0.06 + 0.2 * k).toFixed(3)})`
      ctx.fillRect(0, 0, 960, 600)
    }
  }
}

function heart(ctx, x, y, r) {
  ctx.beginPath()
  ctx.moveTo(x, y + r * 0.9)
  ctx.bezierCurveTo(x - r * 1.4, y - r * 0.2, x - r * 0.7, y - r * 1.2, x, y - r * 0.35)
  ctx.bezierCurveTo(x + r * 0.7, y - r * 1.2, x + r * 1.4, y - r * 0.2, x, y + r * 0.9)
  ctx.closePath()
}
