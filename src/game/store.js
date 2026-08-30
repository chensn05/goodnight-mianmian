// 棉棉小卖部：家具 / 服饰 / 皮肤 兑换系统
import { P, rr, circle, star4, star5 } from './draw.js'

const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'

export const CATALOG = {
  furniture: [
    { id: 'cloud_pillow', name: '云朵抱枕', price: 25, desc: '软乎乎的一朵' },
    { id: 'vase', name: '小花瓶', price: 30, desc: '今天的心情' },
    { id: 'tea_table', name: '小茶几', price: 35, desc: '放一杯热牛奶' },
    { id: 'star_rug', name: '星星地毯', price: 45, desc: '踩在星光上' },
    { id: 'floor_lamp', name: '落地灯', price: 50, desc: '角落里的暖光' },
    { id: 'painting', name: '大挂画', price: 55, desc: '草原风的照片' },
    { id: 'beanbag', name: '豆袋沙发', price: 65, desc: '陷进去就不想起来' },
    { id: 'music_box', name: '音乐盒', price: 75, desc: '摇篮曲限量款' },
  ],
  outfit: [
    { id: 'bow', name: '蝴蝶结', price: 30, desc: '粉色少女心' },
    { id: 'scarf', name: '小围巾', price: 40, desc: '薄荷味的风' },
    { id: 'nightcap', name: '星星睡帽', price: 50, desc: '睡觉也要仪式感' },
    { id: 'flower_crown', name: '花环', price: 65, desc: '草原的春天' },
    { id: 'halo', name: '天使光环', price: 95, desc: '梦里的神圣感' },
  ],
  props: [
    { id: 'magnet', name: '星星磁铁', price: 45, desc: '梦里星星自动吸过来' },
    { id: 'feather', name: '缓落羽毛', price: 55, desc: '下坠更慢，跳得更稳' },
    { id: 'calm_bell', name: '定心铃', price: 60, desc: '牵挂积攒得更慢' },
    { id: 'cloud_shoes', name: '云朵鞋', price: 70, desc: '消散云多撑一会儿' },
    { id: 'dreamcatcher', name: '捕梦网', price: 90, desc: '每关星星收成 +20%' },
  ],
}

const TABS = [
  { key: 'furniture', label: '家具' },
  { key: 'outfit', label: '服饰' },
  { key: 'props', label: '道具' },
]

// 每件的矢量小图标（避免 emoji 字体缺失）
export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s)
  ctx.lineCap = 'round'
  switch (id) {
    case 'floor_lamp': {
      ctx.strokeStyle = '#C89B72'; ctx.lineWidth = 3
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -8); ctx.stroke()
      ctx.fillStyle = '#E8B94A'
      ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(10, -8); ctx.lineTo(6, -20); ctx.lineTo(-6, -20); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#C89B72'; circle(ctx, 0, 18, 7); ctx.fill()
      break
    }
    case 'beanbag': {
      ctx.fillStyle = '#F5B9C5'
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 12, 0, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#E89AAB'
      ctx.beginPath(); ctx.ellipse(0, -4, 11, 7, 0, 0, Math.PI * 2); ctx.fill()
      break
    }
    case 'tea_table': {
      ctx.fillStyle = '#C89B72'
      ctx.beginPath(); ctx.ellipse(0, -4, 15, 6, 0, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#A07450'; ctx.lineWidth = 2.5
      for (const dx of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(dx, 0); ctx.lineTo(dx, 14); ctx.stroke() }
      break
    }
    case 'painting': {
      ctx.fillStyle = '#C89B72'; ctx.fillRect(-14, -12, 28, 22)
      ctx.fillStyle = '#A9D6DF'; ctx.fillRect(-11, -9, 22, 16)
      ctx.fillStyle = '#BFDDBE'
      ctx.beginPath(); ctx.moveTo(-11, 7); ctx.lineTo(-3, -3); ctx.lineTo(3, 4); ctx.lineTo(8, -2); ctx.lineTo(11, 7); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#F5C896'; circle(ctx, 6, -5, 2.5); ctx.fill()
      break
    }
    case 'vase': {
      ctx.fillStyle = '#A9D6DF'
      ctx.beginPath(); ctx.moveTo(-6, 14); ctx.quadraticCurveTo(-9, 0, -4, -6); ctx.lineTo(4, -6); ctx.quadraticCurveTo(9, 0, 6, 14); ctx.closePath(); ctx.fill()
      ctx.strokeStyle = '#BFDDBE'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -14); ctx.stroke()
      ctx.fillStyle = '#F5B9C5'; circle(ctx, 0, -16, 4); ctx.fill()
      ctx.fillStyle = '#F5C896'; circle(ctx, -1.5, -17.5, 1.5); circle(ctx, 1.5, -17.5, 1.5); circle(ctx, 0, -13.5, 1.5); ctx.fill()
      break
    }
    case 'cloud_pillow': {
      ctx.fillStyle = '#FFF9F1'
      for (const [dx, dy, r] of [[-6, 2, 7], [0, -2, 8], [7, 2, 6.5], [0, 5, 8]]) { circle(ctx, dx, dy, r); ctx.fill() }
      break
    }
    case 'music_box': {
      ctx.fillStyle = '#C89B72'; ctx.fillRect(-11, -2, 22, 14)
      ctx.fillStyle = '#E8B94A'; ctx.fillRect(-11, -5, 22, 4)
      ctx.fillStyle = '#F5C896'
      star5(ctx, 0, 5, 5); ctx.fill()
      ctx.strokeStyle = '#554457'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(11, 2); ctx.lineTo(16, 0); ctx.stroke()
      circle(ctx, 17, -1, 2.5); ctx.stroke()
      break
    }
    case 'star_rug': {
      ctx.fillStyle = '#C9B9DF'
      ctx.beginPath(); ctx.ellipse(0, 4, 17, 9, 0, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#F5C896'; star5(ctx, 0, 3, 7); ctx.fill()
      break
    }
    case 'bow': {
      ctx.fillStyle = '#F5B9C5'
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-12, -8); ctx.lineTo(-12, 8); ctx.closePath(); ctx.fill()
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(12, -8); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#E89AAB'; circle(ctx, 0, 0, 4); ctx.fill()
      break
    }
    case 'nightcap': {
      ctx.fillStyle = '#C9B9DF'
      ctx.beginPath(); ctx.moveTo(-10, 6); ctx.quadraticCurveTo(-8, -12, 8, -10); ctx.quadraticCurveTo(2, 0, 8, 6); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#F5C896'; circle(ctx, 8, -10, 3.5); ctx.fill()
      ctx.fillStyle = '#FFF9F1'; rr(ctx, -12, 4, 22, 5, 2.5); ctx.fill()
      break
    }
    case 'scarf': {
      ctx.strokeStyle = '#BFDDBE'; ctx.lineWidth = 7
      ctx.beginPath(); ctx.arc(0, -2, 9, 0.2, Math.PI - 0.2); ctx.stroke()
      ctx.fillStyle = '#BFDDBE'; rr(ctx, 4, 2, 6, 14, 3); ctx.fill()
      ctx.strokeStyle = '#9CC49B'; ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.moveTo(5, 6); ctx.lineTo(9, 6); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(5, 10); ctx.lineTo(9, 10); ctx.stroke()
      break
    }
    case 'flower_crown': {
      const cols = ['#F5B9C5', '#F5C896', '#FFF9F1', '#F5B9C5', '#F5C896']
      for (let i = 0; i < 5; i++) {
        const a = Math.PI + (i / 4) * Math.PI
        ctx.fillStyle = cols[i]
        circle(ctx, Math.cos(a) * 11, 2 + Math.sin(a) * 9, 4); ctx.fill()
      }
      ctx.strokeStyle = '#9CC49B'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.arc(0, 2, 11, Math.PI + 0.2, -0.2); ctx.stroke()
      break
    }
    case 'halo': {
      ctx.strokeStyle = '#F5C896'; ctx.lineWidth = 4
      ctx.beginPath(); ctx.ellipse(0, 0, 12, 4.5, 0, 0, Math.PI * 2); ctx.stroke()
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 18)
      g.addColorStop(0, 'rgba(245,200,150,0.5)'); g.addColorStop(1, 'rgba(245,200,150,0)')
      ctx.fillStyle = g; circle(ctx, 0, 0, 18); ctx.fill()
      break
    }
    default: { // 道具图标
      if (id === 'magnet') {
        ctx.strokeStyle = '#E8929F'; ctx.lineWidth = 7
        ctx.beginPath(); ctx.arc(0, -2, 11, Math.PI, 0); ctx.stroke()
        ctx.lineWidth = 6
        ctx.strokeStyle = '#C9B9DF'
        ctx.beginPath(); ctx.moveTo(-11, -2); ctx.lineTo(-11, 10); ctx.stroke()
        ctx.beginPath(); ctx.moveTo(11, -2); ctx.lineTo(11, 10); ctx.stroke()
        ctx.fillStyle = '#F5C896'; circle(ctx, 0, -14, 3); ctx.fill()
      } else if (id === 'feather') {
        ctx.fillStyle = '#BFDDBE'
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 6, -0.5, 0, Math.PI * 2); ctx.fill()
        ctx.strokeStyle = '#9CC49B'; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.moveTo(-10, 5); ctx.lineTo(12, -6); ctx.stroke()
      } else if (id === 'calm_bell') {
        ctx.fillStyle = '#E8B94A'
        ctx.beginPath(); ctx.moveTo(-10, 8); ctx.quadraticCurveTo(-12, -6, 0, -12); ctx.quadraticCurveTo(12, -6, 10, 8); ctx.closePath(); ctx.fill()
        ctx.fillStyle = '#554457'; circle(ctx, 0, 10, 3.5); ctx.fill()
        ctx.fillStyle = '#F5C896'; rr(ctx, -4, -16, 8, 5, 2); ctx.fill()
      } else if (id === 'cloud_shoes') {
        ctx.fillStyle = '#A9D6DF'
        for (const [dx, dy, r] of [[-6, 2, 6], [0, -2, 7], [7, 2, 5.5], [0, 5, 6]]) { circle(ctx, dx, dy, r); ctx.fill() }
        ctx.fillStyle = '#F5B9C5'; circle(ctx, 10, -6, 3); ctx.fill()
      } else { // dreamcatcher
        ctx.strokeStyle = '#E8B94A'; ctx.lineWidth = 3
        ctx.beginPath(); ctx.arc(0, -3, 11, 0, Math.PI * 2); ctx.stroke()
        ctx.lineWidth = 1
        ctx.strokeStyle = '#C9B9DF'
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 11, -3 + Math.sin(a) * 11); ctx.lineTo(Math.cos(a + 2.1) * 11, -3 + Math.sin(a + 2.1) * 11); ctx.stroke()
        }
        ctx.strokeStyle = '#BFDDBE'; ctx.lineWidth = 2
        for (const dx of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(dx, 8); ctx.lineTo(dx, 16); ctx.stroke() }
      }
      break
    }
  }
  ctx.restore()
}

export class Shop {
  constructor() {
    this.tab = 'furniture'
    this._hit = []
    this.flash = null  // {text, t}
  }

  draw(ctx, game, t) {
    // 暗背景
    ctx.fillStyle = 'rgba(36,31,61,0.55)'
    ctx.fillRect(0, 0, 960, 600)
    // 主卡片
    ctx.fillStyle = '#FFF9F1'
    rr(ctx, 60, 36, 840, 528, 24); ctx.fill()
    ctx.strokeStyle = 'rgba(85,68,87,0.15)'; ctx.lineWidth = 2
    rr(ctx, 60, 36, 840, 528, 24); ctx.stroke()

    this._hit = []

    // 标题 + 余额
    drawText(ctx, '棉棉小卖部', 130, 70, 26, P.brown, 700, 'left')
    drawText(ctx, `✦ ${game.stardust}`, 830, 70, 22, P.goldDeep, 700, 'right')

    // 关闭按钮
    ctx.fillStyle = 'rgba(85,68,87,0.1)'; circle(ctx, 866, 66, 18); ctx.fill()
    drawText(ctx, '✕', 866, 67, 18, P.brownSoft, 600)
    this._hit.push({ rect: [848, 48, 36, 36], action: 'close' })

    // Tabs
    TABS.forEach((tab, i) => {
      const tx = 120 + i * 130
      const active = this.tab === tab.key
      ctx.fillStyle = active ? P.sakura : 'rgba(85,68,87,0.08)'
      rr(ctx, tx, 96, 110, 34, 17); ctx.fill()
      drawText(ctx, tab.label, tx + 55, 113, 16, active ? P.brown : P.brownSoft, 600)
      this._hit.push({ rect: [tx, 96, 110, 34], action: 'tab', tab: tab.key })
    })

    // 商品网格
    const items = CATALOG[this.tab]
    const cols = 4, cardW = 186, cardH = 152, gapX = 14, gapY = 14
    const startX = 84, startY = 148
    items.forEach((item, i) => {
      const col = i % cols, row = Math.floor(i / cols)
      const x = startX + col * (cardW + gapX)
      const y = startY + row * (cardH + gapY)
      const owned = game.inventory[this.tab].includes(item.id)
      const equipped = this.tab === 'outfit' ? game.equipped.outfit === item.id : false
      const afford = game.stardust >= item.price

      // 卡片
      ctx.fillStyle = equipped ? '#FDE8EE' : '#FFFFFF'
      rr(ctx, x, y, cardW, cardH, 14); ctx.fill()
      ctx.strokeStyle = equipped ? P.sakura : 'rgba(85,68,87,0.12)'
      ctx.lineWidth = equipped ? 2.5 : 1.5
      rr(ctx, x, y, cardW, cardH, 14); ctx.stroke()

      // 图标
      drawItemIcon(ctx, item.id, x + cardW / 2, y + 40, 1.1)
      // 名称 + 描述
      drawText(ctx, item.name, x + cardW / 2, y + 76, 15, P.brown, 700)
      drawText(ctx, item.desc, x + cardW / 2, y + 95, 11, P.brownSoft, 400)

      // 按钮区
      const btnY = y + 110, btnH = 30, btnW = cardW - 24, btnX = x + 12
      if (!owned) {
        ctx.fillStyle = afford ? P.sakura : 'rgba(85,68,87,0.12)'
        rr(ctx, btnX, btnY, btnW, btnH, 15); ctx.fill()
        drawText(ctx, item.price === 0 ? '免费' : `✦ ${item.price} 兑换`, btnX + btnW / 2, btnY + btnH / 2 + 1, 14, afford ? P.brown : P.brownSoft, 600)
        this._hit.push({ rect: [btnX, btnY, btnW, btnH], action: 'buy', kind: this.tab, id: item.id, price: item.price, afford })
      } else if (this.tab === 'furniture') {
        ctx.fillStyle = 'rgba(191,221,190,0.35)'
        rr(ctx, btnX, btnY, btnW, btnH, 15); ctx.fill()
        drawText(ctx, '已摆放 ✓', btnX + btnW / 2, btnY + btnH / 2 + 1, 14, '#5F7D5E', 600)
      } else if (this.tab === 'props') {
        ctx.fillStyle = 'rgba(245,200,150,0.3)'
        rr(ctx, btnX, btnY, btnW, btnH, 15); ctx.fill()
        drawText(ctx, '生效中 ✓', btnX + btnW / 2, btnY + btnH / 2 + 1, 14, '#8A6D3B', 600)
      } else {
        // outfit / skin：穿上 / 卸下
        ctx.fillStyle = equipped ? 'rgba(85,68,87,0.15)' : P.mist
        rr(ctx, btnX, btnY, btnW, btnH, 15); ctx.fill()
        drawText(ctx, equipped ? '卸下' : '穿上', btnX + btnW / 2, btnY + btnH / 2 + 1, 14, P.brown, 600)
        this._hit.push({ rect: [btnX, btnY, btnW, btnH], action: equipped ? 'unequip' : 'equip', kind: this.tab, id: item.id })
      }
    })

    // 提示 flash
    if (this.flash && t - this.flash.t < 1.6) {
      const a = Math.min(1, (1.6 - (t - this.flash.t)) / 0.4)
      ctx.globalAlpha = Math.max(0, a)
      ctx.fillStyle = 'rgba(85,68,87,0.9)'
      rr(ctx, 330, 500, 300, 40, 20); ctx.fill()
      drawText(ctx, this.flash.text, 480, 520, 15, '#FFF9F1', 600)
      ctx.globalAlpha = 1
    }

    // 底部提示
    drawText(ctx, '通关梦境可以赚星星哦 ✦', 480, 586, 13, 'rgba(255,249,241,0.85)', 500)
  }

  onPointer(x, y, game) {
    for (const h of this._hit) {
      const [hx, hy, hw, hh] = h.rect
      if (x < hx || x > hx + hw || y < hy || y > hy + hh) continue
      return h
    }
    return null
  }
}

function drawText(ctx, str, x, y, size, color, weight = 600, align = 'center') {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y)
}
