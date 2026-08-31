// 游戏主循环 + 状态机（3D 卧室版）
import { P, rr, circle, star4, star5, drawAntelope, drawSouvenir, drawSheep } from './draw.js'
import { createAudio } from './audio.js'
import { Bedroom3D } from './bedroom3d.js'
import { Dream } from './dream.js'
import { Shop } from './store.js'
import { Constellation, renderConstellationCanvas } from './constellation.js'
import { ACHIEVEMENTS, checkAchievements } from './achievements.js'
import iconUrl from './assets/icon.jpg'

const iconImg = new Image()
iconImg.src = iconUrl

const FONT = '"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif'
const LW = 960, LH = 600
const SOUV_INFO = {
  '月光瓶': '把一小瓶月光，带回了卧室',
  '星砂': '蹄缝里漏下的星星沙子',
  '风干的草': '一株来自草原的草，有风的味道',
}

export function startGame(canvas2d, canvas3d) {
  const ctx = canvas2d.getContext('2d')
  const view = { s: 1, ox: 0, oy: 0, dpr: 1 }
  let bedroom = null

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas2d.clientWidth || window.innerWidth
    const h = canvas2d.clientHeight || window.innerHeight
    
    canvas2d.width = Math.round(w * dpr)
    canvas2d.height = Math.round(h * dpr)
    const s = Math.min(canvas2d.width / LW, canvas2d.height / LH)
    view.s = s; view.ox = (canvas2d.width - LW * s) / 2; view.oy = (canvas2d.height - LH * s) / 2; view.dpr = dpr
    
    canvas3d.width = Math.round(w * dpr)
    canvas3d.height = Math.round(h * dpr)
    if (bedroom) bedroom.setSize(canvas3d.width, canvas3d.height)
  }
  window.addEventListener('resize', resize); resize()

  const audio = createAudio()
  const shop = new Shop()
  const constellation = new Constellation({ audio, nights: 0 })
  const game = {
    audio,
    flags: { windChime: false, starLamp: false },
    stardust: load('gm_stardust', 0),
    ratings: load('gm_ratings', {}),
    constellations: load('gm_constellations', []),
    endlessBest: load('gm_endless_best', 0),
    inventory: load('gm_inventory', { furniture: [], outfit: [], props: [], skin: ['cream'] }),
    equipped: load('gm_equipped', { outfit: null, skin: 'cream' }),
    maxLevel: load('gm_maxlevel', 1),
    level: load('gm_level', 1),
    souvenirs: load('gm_souvenirs', []),
    nights: load('gm_nights', 0),
    runs: 0,
    firstClearBonus: load('gm_firstclear', {}),
    lastPlayDate: load('gm_lastplay', ''),
    guideSeen: load('gm_guideSeen', 0),
    achievements: load('gm_achievements', {}),
  }
  // 老存档迁移：补齐缺失的数组
  game.inventory.furniture = game.inventory.furniture || []
  game.inventory.outfit = game.inventory.outfit || []
  game.inventory.props = game.inventory.props || []
  game.level = Math.min(game.level, game.maxLevel)
  game.equipped.skin = game.equipped.skin || 'cream'

  const dream = new Dream(game)

  // 状态
  let state = 'title'
  let transT = 0, transParts = []
  let returnT = 0
  let lastT = performance.now() / 1000
  let raf = 0

  function load(k, def) { try { const v = localStorage.getItem(k); return v != null ? JSON.parse(v) : def } catch { return def } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
  function saveAll() {
    save('gm_stardust', game.stardust)
    save('gm_inventory', game.inventory)
    save('gm_equipped', game.equipped)
    save('gm_maxlevel', game.maxLevel)
    save('gm_level', game.level)
    save('gm_firstclear', game.firstClearBonus)
    save('gm_ratings', game.ratings)
    save('gm_constellations', game.constellations)
    save('gm_endless_best', game.endlessBest)
    save('gm_lastplay', game.lastPlayDate)
    save('gm_guideSeen', game.guideSeen)
    save('gm_achievements', game.achievements)
  }

  // 成就解锁弹窗队列
  let achieveToast = null
  function runAchievements(ctx) {
    const newly = checkAchievements(game, ctx)
    if (newly.length) {
      saveAll()
      achieveToast = { list: newly, t: performance.now() / 1000 }
      audio.sparkle()
    }
  }

  function enterBedroom() {
    if (!bedroom) {
      bedroom = new Bedroom3D(canvas3d, game)
      for (const s of game.souvenirs.slice(-5)) bedroom.addSouvenir(s)
    }
    state = 'bedroom'
    audio.setMode('bedroom')
    audio.setAmbient('night')
    // 成就追溯：老存档第一次进游戏时补检
    if (!game._achieveChecked) {
      game._achieveChecked = true
      setTimeout(() => runAchievements(null), 800)
    }
  }

  function startTransition() {
    state = 'transition'; transT = 0
    if (!game.guideSeen) { game.guideSeen = 1; save('gm_guideSeen', 1) }
    transParts = []
    // 从棉棉的 3D 位置投影出星尘起点
    let sx0 = 630, sy0 = 340
    if (bedroom) {
      const p = bedroom.projectItems(view).bed
      if (p) { sx0 = p.x; sy0 = p.y }
    }
    for (let i = 0; i < 40; i++) {
      transParts.push({
        sx: sx0 + (Math.random() - 0.5) * 60, sy: sy0 + (Math.random() - 0.5) * 40,
        tx: 480 + (Math.random() - 0.5) * 100, ty: 280 + (Math.random() - 0.5) * 60,
        delay: Math.random() * 0.6, r: 3 + Math.random() * 4,
      })
    }
    audio.sparkle()
  }

  function finishDream(stars, dist) {
    // 捕梦网：星星收成 +20%
    const hasCatcher = (game.inventory.props || []).includes('dreamcatcher')
    if (hasCatcher) stars = Math.round(stars * 1.2)
    // 每日首次双倍星星
    const today = new Date().toDateString()
    game.dailyDouble = false
    if (game.lastPlayDate !== today) {
      stars *= 2
      game.dailyDouble = true
      game.lastPlayDate = today
    }
    let type = '风干的草'
    if (stars >= 30) type = '月光瓶'
    else if (stars >= 15) type = '星砂'
    game.souvenirs.push(type)
    if (game.souvenirs.length > 8) game.souvenirs = game.souvenirs.slice(-8)
    game.nights++; game.runs++
    save('gm_souvenirs', game.souvenirs); save('gm_nights', game.nights)
    game.lastSouvenir = type; game.lastStars = stars; game.lastDist = Math.floor(dist)
    game.lastRating = dream.rating || 1
    game.lastFalls = dream.falls || 0
    
    // 星星入余额
    game.stardust += stars
    // 首通关卡奖励
    const levelKey = `L${game.level}`
    let firstClear = false
    if (!game.firstClearBonus[levelKey]) {
      game.firstClearBonus[levelKey] = true
      game.stardust += 15
      firstClear = true
    }
    // 三星记录（取最佳）
    const prevR = game.ratings[levelKey] || 0
    if (game.lastRating > prevR) game.ratings[levelKey] = game.lastRating
    // 无尽模式：记录最佳距离
    game.lastEndless = !!dream.endless
    if (dream.endless) {
      const dM = Math.floor(dream.maxDist * 0.4)
      if (dM > game.endlessBest) game.endlessBest = dM
      game.lastRating = 0
    }
    saveAll()
    runAchievements({ stars, falls: dream.falls || 0, finished: true })
    if (bedroom) bedroom.setRestQuality(dream.falls || 0)
    
    // 解锁下一关
    let unlockedNew = false
    if (!dream.endless && game.level === game.maxLevel && game.maxLevel < 20) {
      game.maxLevel++; game.level = game.maxLevel
      unlockedNew = true
      save('gm_maxlevel', game.maxLevel); save('gm_level', game.level)
    }
    
    state = 'return'; returnT = 0
    if (bedroom) {
      bedroom.setMorning(true)
      bedroom.addSouvenir(type)
    }
    game.unlockedNew = unlockedNew
    game.firstClear = firstClear
    game.lastBonus = firstClear ? 15 : 0
    audio.setMode('bedroom')
  }

  function restart() {
    if (bedroom) { bedroom.reset(); bedroom.applyInventory(game) }
    dream.reset()
    game.flags = { windChime: false, starLamp: false }
    state = 'bedroom'
    audio.setMode('bedroom')
    audio.setAmbient('night')
  }

  // 中途退出：带星星回卧室
  function exitDream() {
    if (dream.stars > 0) game.stardust += dream.stars
    if (dream.endless) {
      const dM = Math.floor(dream.maxDist * 0.4)
      if (dM > game.endlessBest) game.endlessBest = dM
    }
    saveAll()
    if (bedroom) { bedroom.reset(); bedroom.applyInventory(game) }
    state = 'bedroom'
    audio.setMode('bedroom')
    audio.setAmbient('night')
  }

  // 通关后直接进下一关（不回卧室）
  function continueNextLevel() {
    if (bedroom) bedroom.reset()
    game.flags = { windChime: false, starLamp: false }
    startTransition()
  }

  // 通关后选关直进
  function playLevel(lv) {
    game.level = lv; save('gm_level', lv)
    if (bedroom) bedroom.reset()
    game.flags = { windChime: false, starLamp: false }
    startTransition()
  }

  // 分享卡
  let shareCanvas = null
  function openShare() {
    if (!game.lastConstellation) return
    shareCanvas = renderShareCard(game.lastConstellation, game, iconImg)
    state = 'share'
  }

  // 关卡选择面板
  const LEVEL_NAMES = ['云间小径', '星河拾光', '风之回廊', '消散之云', '牵挂的尽头', '荆棘星丛', '影鸟之谷', '逆风长廊', '星门之上', '自由的最后一里', '雾夜低语', '星尘浅滩', '流云断崖', '月光瀑布', '风语回廊', '荆棘深处', '影羽风暴', '星门之后', '银河尽头', '自由之上']
  function drawLevelSel() {
    ctx.fillStyle = 'rgba(36,31,61,0.6)'
    ctx.fillRect(0, 0, LW, LH)
    // 主卡片
    ctx.fillStyle = '#FFF9F1'
    rr(ctx, 130, 66, 700, 468, 24); ctx.fill()
    ctx.strokeStyle = 'rgba(85,68,87,0.15)'; ctx.lineWidth = 2
    rr(ctx, 130, 66, 700, 468, 24); ctx.stroke()
    drawText(ctx, '选择关卡', 480, 108, 28, P.brown, 700)
    drawText(ctx, `星星余额 ✦ ${game.stardust}`, 480, 140, 15, P.goldDeep, 500)
    // 关闭
    ctx.fillStyle = 'rgba(85,68,87,0.1)'; circle(ctx, 792, 100, 18); ctx.fill()
    drawText(ctx, '✕', 792, 101, 18, P.brownSoft, 600)

    // 20 关网格（5列4行）
    for (let i = 0; i < 20; i++) {
      const lv = i + 1
      const col = i % 5, row = Math.floor(i / 5)
      const x = 155 + col * 132, y = 162 + row * 88
      const locked = lv > game.maxLevel
      const isCur = lv === game.level
      const rt = game.ratings[`L${lv}`] || 0

      ctx.fillStyle = locked ? 'rgba(85,68,87,0.06)' : (isCur ? '#FDE8EE' : '#FFFFFF')
      rr(ctx, x, y, 118, 80, 12); ctx.fill()
      ctx.strokeStyle = isCur ? P.sakura : 'rgba(85,68,87,0.12)'
      ctx.lineWidth = isCur ? 2.5 : 1.5
      rr(ctx, x, y, 118, 80, 12); ctx.stroke()

      if (locked) {
        // 矢量小锁
        ctx.strokeStyle = 'rgba(85,68,87,0.45)'; ctx.lineWidth = 2
        ctx.beginPath(); ctx.arc(x + 30, y + 28, 6, Math.PI, 0); ctx.stroke()
        ctx.fillStyle = 'rgba(85,68,87,0.45)'
        rr(ctx, x + 25, y + 32, 12, 10, 2.5); ctx.fill()
        drawText(ctx, `第${lv}关`, x + 66, y + 34, 13, 'rgba(85,68,87,0.4)', 600, 'left')
        drawText(ctx, '未解锁', x + 66, y + 52, 10, 'rgba(85,68,87,0.35)', 400, 'left')
      } else {
        drawText(ctx, `${lv}`, x + 16, y + 26, 20, isCur ? P.sakuraDeep : P.brown, 700, 'left')
        drawText(ctx, LEVEL_NAMES[i], x + 16, y + 48, 12, P.brown, 600, 'left')
        // 星级
        for (let s = 0; s < 3; s++) {
          ctx.fillStyle = s < rt ? P.gold : 'rgba(85,68,87,0.15)'
          circle(ctx, x + 92 + s * 12, y + 24, 5); ctx.fill()
        }
        if (isCur) drawText(ctx, '当前', x + 92, y + 60, 10, P.sakuraDeep, 600)
      }
    }

    // 无尽模式（单独一行）
    const endLocked = game.maxLevel < 3
    const endCur = game.level === 21
    const ey = 514
    ctx.fillStyle = endLocked ? 'rgba(85,68,87,0.06)' : (endCur ? '#FDE8EE' : '#FFFFFF')
    rr(ctx, 155, ey, 646, 48, 14); ctx.fill()
    ctx.strokeStyle = endCur ? P.sakura : 'rgba(85,68,87,0.12)'
    ctx.lineWidth = endCur ? 2.5 : 1.5
    rr(ctx, 155, ey, 646, 48, 14); ctx.stroke()
    if (endLocked) {
      // 矢量小锁（横排）
      ctx.strokeStyle = 'rgba(85,68,87,0.45)'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.arc(296, ey + 20, 6, Math.PI, 0); ctx.stroke()
      ctx.fillStyle = 'rgba(85,68,87,0.45)'
      rr(ctx, 290, ey + 22, 14, 11, 2.5); ctx.fill()
      drawText(ctx, '无尽星河 · 通关第 2 关解锁', 560, ey + 24, 15, 'rgba(85,68,87,0.4)', 600)
    } else {
      drawText(ctx, '∞ 无尽星河', 478, ey + 18, 16, P.brown, 700)
      drawText(ctx, `历史最佳 ${game.endlessBest || 0} m · 牵挂绷满就醒来`, 478, ey + 36, 12, P.brownSoft, 400)
    }
  }  function saveShareImage() {
    if (!shareCanvas) return
    const a = document.createElement('a')
    a.href = shareCanvas.toDataURL('image/png')
    a.download = `棉棉的星座_${game.lastConstellation?.name || '晚安'}.png`
    a.click()
    audio.ding()
  }

  // 成就面板
  function drawAchieve() {
    ctx.fillStyle = 'rgba(36,31,61,0.6)'
    ctx.fillRect(0, 0, LW, LH)
    ctx.fillStyle = '#FFF9F1'
    rr(ctx, 150, 60, 660, 480, 24); ctx.fill()
    ctx.strokeStyle = 'rgba(85,68,87,0.15)'; ctx.lineWidth = 2
    rr(ctx, 150, 60, 660, 480, 24); ctx.stroke()
    drawText(ctx, '成就', 480, 100, 26, P.brown, 700)
    const doneCount = ACHIEVEMENTS.filter(a => game.achievements[a.id]).length
    drawText(ctx, `已解锁 ${doneCount}/${ACHIEVEMENTS.length} · 成就奖励星星`, 480, 130, 14, P.brownSoft, 500)
    ctx.fillStyle = 'rgba(85,68,87,0.1)'; circle(ctx, 774, 94, 18); ctx.fill()
    drawText(ctx, '✕', 774, 95, 18, P.brownSoft, 600)

    // 成就列表（2列）
    ACHIEVEMENTS.forEach((a, i) => {
      const col = i % 2, row = Math.floor(i / 2)
      const x = 172 + col * 320, y = 156 + row * 52
      const done = !!game.achievements[a.id]
      ctx.fillStyle = done ? '#FDE8EE' : 'rgba(85,68,87,0.04)'
      rr(ctx, x, y, 300, 44, 10); ctx.fill()
      ctx.strokeStyle = done ? P.sakura : 'rgba(85,68,87,0.1)'; ctx.lineWidth = done ? 2 : 1
      rr(ctx, x, y, 300, 44, 10); ctx.stroke()
      // 状态点
      ctx.fillStyle = done ? P.gold : 'rgba(85,68,87,0.2)'
      circle(ctx, x + 22, y + 22, 8); ctx.fill()
      if (done) { ctx.fillStyle = P.brown; star4(ctx, x + 22, y + 22, 4); ctx.fill() }
      drawText(ctx, a.name, x + 40, y + 15, 14, done ? P.brown : P.brownSoft, 600, 'left')
      drawText(ctx, a.desc, x + 40, y + 32, 11, 'rgba(85,68,87,0.5)', 400, 'left')
      drawText(ctx, `+${a.reward}✦`, x + 282, y + 22, 12, done ? P.goldDeep : 'rgba(85,68,87,0.3)', 600, 'right')
    })
  }

  // 星座图鉴
  function drawGallery() {
    ctx.fillStyle = 'rgba(36,31,61,0.6)'
    ctx.fillRect(0, 0, LW, LH)
    ctx.fillStyle = '#FFF9F1'
    rr(ctx, 150, 60, 660, 480, 24); ctx.fill()
    ctx.strokeStyle = 'rgba(85,68,87,0.15)'; ctx.lineWidth = 2
    rr(ctx, 150, 60, 660, 480, 24); ctx.stroke()
    drawText(ctx, '星座图鉴', 480, 100, 26, P.brown, 700)
    drawText(ctx, `共画过 ${game.constellations.length} 个星座`, 480, 130, 14, P.brownSoft, 500)
    ctx.fillStyle = 'rgba(85,68,87,0.1)'; circle(ctx, 774, 94, 18); ctx.fill()
    drawText(ctx, '✕', 774, 95, 18, P.brownSoft, 600)

    if (!game.constellations.length) {
      drawText(ctx, '还没有星座哦', 480, 300, 18, P.brownSoft, 500)
      drawText(ctx, '通关后画一个吧', 480, 330, 15, 'rgba(85,68,87,0.5)', 400)
      return
    }
    // 星座卡片网格（3列）
    game.constellations.slice(-6).forEach((c, i) => {
      const col = i % 3, row = Math.floor(i / 3)
      const x = 175 + col * 210, y = 155 + row * 200
      ctx.fillStyle = '#2A2450'
      rr(ctx, x, y, 190, 176, 12); ctx.fill()
      ctx.strokeStyle = P.gold; ctx.lineWidth = 2
      rr(ctx, x, y, 190, 176, 12); ctx.stroke()
      const cv = renderConstellationCanvas(c, 170)
      ctx.drawImage(cv, x + 10, y + 8, 170, 136)
      drawText(ctx, c.name || '星座', x + 95, y + 158, 14, '#F5C896', 600)
      drawText(ctx, `第 ${c.night} 夜`, x + 95, y + 172, 10, 'rgba(245,200,150,0.6)', 400)
    })
  }

  function drawShare() {
    // 深色背景
    ctx.fillStyle = 'rgba(36,31,61,0.88)'
    ctx.fillRect(0, 0, LW, LH)
    if (!shareCanvas) return
    // 卡片预览（600x800 缩放到 400x533）
    const pw = 390, ph = 520
    const px = (LW - pw) / 2, py = 24
    ctx.save()
    rr(ctx, px - 3, py - 3, pw + 6, ph + 6, 12); ctx.clip()
    ctx.drawImage(shareCanvas, px, py, pw, ph)
    ctx.restore()
    ctx.strokeStyle = 'rgba(245,200,150,0.5)'; ctx.lineWidth = 2
    rr(ctx, px - 3, py - 3, pw + 6, ph + 6, 12); ctx.stroke()
    // 按钮
    ctx.fillStyle = P.sakura; rr(ctx, 250, 520, 200, 52, 18); ctx.fill()
    ctx.strokeStyle = P.brown; ctx.lineWidth = 2.5; rr(ctx, 250, 520, 200, 52, 18); ctx.stroke()
    drawText(ctx, '保存图片', 350, 546, 19, P.brown, 700)
    ctx.fillStyle = 'rgba(255,249,241,0.16)'; rr(ctx, 510, 520, 200, 52, 18); ctx.fill()
    ctx.strokeStyle = 'rgba(245,200,150,0.5)'; ctx.lineWidth = 2; rr(ctx, 510, 520, 200, 52, 18); ctx.stroke()
    drawText(ctx, '返回', 610, 546, 19, P.gold, 600)
  }

  function toLogical(e, canvas) {
    const r = canvas.getBoundingClientRect()
    const x = (e.clientX - r.left) * view.dpr
    const y = (e.clientY - r.top) * view.dpr
    return { x: (x - view.ox) / view.s, y: (y - view.oy) / view.s }
  }

  function onPointer(e) {
    e.preventDefault()
    audio.ensure()
    
    if (state === 'title') {
      enterBedroom()
      return
    }
    
    if (state === 'bedroom') {
      const { x, y } = toLogical(e, canvas2d)
      // 静音按钮
      if (hitCircle(x, y, LW - 36, 34, 24)) { audio.toggleMute(); return }
      // 商店按钮
      if (hitBox([LW - 222, 12, 44, 44], x, y)) { state = 'shop'; return }
      // 成就按钮（商店左边）
      if (hitBox([LW - 274, 12, 44, 44], x, y)) { state = 'achieve'; return }
      // 图鉴按钮（成就左边）
      if (hitBox([LW - 326, 12, 44, 44], x, y)) { state = 'gallery'; return }
      // 关卡指示器中间：打开选关面板
      if (hitBox([46, 550, 160, 36], x, y)) { state = 'levelsel'; return }
      // 关卡切换（左下 HUD）
      if (levelHitL && hitBox(levelHitL, x, y)) {
        if (game.level === 21) game.level = game.maxLevel
        else if (game.level > 1) game.level--
        save('gm_level', game.level); return
      }
      if (levelHitR && hitBox(levelHitR, x, y)) {
        if (game.level < game.maxLevel) game.level++
        else if (game.maxLevel >= 3 && game.level !== 21) game.level = 21
        save('gm_level', game.level); return
      }
      
      if (bedroom) {
        const rect = canvas2d.getBoundingClientRect()
        const r = bedroom.onPointer(e.clientX, e.clientY, rect)
        if (r === 'bed_click') startTransition()
      }
      return
    }
    
    if (state === 'shop') {
      const { x, y } = toLogical(e, canvas2d)
      if (hitCircle(x, y, 866, 66, 20)) { state = 'bedroom'; return }
      const h = shop.onPointer(x, y, game)
      if (!h) return
      if (h.action === 'close') state = 'bedroom'
      else if (h.action === 'tab') shop.tab = h.tab
      else if (h.action === 'buy') {
        if (!h.afford) { shop.flash = { text: '星星不够', t: performance.now() / 1000 }; return }
        if (h.kind === 'furniture') {
          game.inventory.furniture.push(h.id); bedroom.placeFurniture(h.id)
        } else if (h.kind === 'outfit') {
          game.inventory.outfit.push(h.id); game.equipped.outfit = h.id; bedroom.equipOutfit(h.id)
        } else if (h.kind === 'skin') {
          game.inventory.skin.push(h.id); game.equipped.skin = h.id; bedroom.equipSkin(h.id)
        }
        game.stardust -= h.price; saveAll(); shop.flash = { text: '兑换成功 ✦', t: performance.now() / 1000 }
        runAchievements(null)
      }
      else if (h.action === 'equip') {
        game.equipped[h.kind] = h.id
        if (h.kind === 'outfit') bedroom.equipOutfit(h.id)
        else bedroom.equipSkin(h.id)
        save('gm_equipped', game.equipped)
      }
      else if (h.action === 'unequip') {
        game.equipped[h.kind] = null
        if (h.kind === 'outfit') bedroom.equipOutfit(null)
        save('gm_equipped', game.equipped)
      }
      return
    }
    
    if (state === 'dream') {
      const { x, y } = toLogical(e, canvas2d)
      // 静音按钮
      if (hitCircle(x, y, LW - 36, 34, 24)) { audio.toggleMute(); return }
      // 退出按钮（静音左边）
      if (hitCircle(x, y, LW - 88, 34, 24)) { exitDream(); return }
      dream.pointerDown(e.pointerId, x, y)
      return
    }

    if (state === 'constellation') {
      const { x, y } = toLogical(e, canvas2d)
      const r = constellation.onPointer(x, y)
      if (r === 'done') {
        if (constellation.links.length > 0) {
          const data = constellation.data()
          game.constellations.push(data)
          if (game.constellations.length > 6) game.constellations = game.constellations.slice(-6)
          game.lastConstellation = data
          if (bedroom) bedroom.addConstellationArt(data)
          save('gm_constellations', game.constellations)
          runAchievements(null)
        } else {
          game.lastConstellation = null
        }
        finishDream(dream.stars, dream.dist)
      }
      return
    }
    
    if (state === 'return') {
      const { x, y } = toLogical(e, canvas2d)
      if (hitCircle(x, y, LW - 36, 34, 24)) { audio.toggleMute(); return }
      // 分享星座
      if (game.lastConstellation && hitBox([615, 175, 130, 34], x, y)) { openShare(); return }
      // 选关圆点
      const dots = []
      for (let lv = 1; lv <= game.maxLevel; lv++) dots.push(lv)
      if (game.maxLevel >= 3) dots.push(21)
      const dotGap = 34
      const dotStartX = 480 - (dots.length - 1) * dotGap / 2
      for (let i = 0; i < dots.length; i++) {
        if (hitCircle(x, y, dotStartX + i * dotGap, 566, 16)) { playLevel(dots[i]); return }
      }
      // 左：回卧室休息
      if (hitBox([280, 450, 170, 52], x, y)) { restart(); return }
      // 右：继续下一关
      if (hitBox([470, 450, 200, 52], x, y)) { continueNextLevel(); return }
    }

    if (state === 'share') {
      const { x, y } = toLogical(e, canvas2d)
      // 保存图片
      if (hitBox([250, 520, 200, 52], x, y)) { saveShareImage(); return }
      // 返回
      if (hitBox([510, 520, 200, 52], x, y)) { state = 'return'; return }
      return
    }

    if (state === 'achieve' || state === 'gallery') {
      const { x, y } = toLogical(e, canvas2d)
      if (hitCircle(x, y, 774, 94, 20)) { state = 'bedroom'; return }
      return
    }

    if (state === 'levelsel') {
      const { x, y } = toLogical(e, canvas2d)
      // 关闭
      if (hitCircle(x, y, 792, 100, 20)) { state = 'bedroom'; return }
      // 关卡格子（5列4行）
      for (let i = 0; i < 20; i++) {
        const lv = i + 1
        if (lv > game.maxLevel) continue
        const col = i % 5, row = Math.floor(i / 5)
        const gx = 155 + col * 132, gy = 162 + row * 88
        if (hitBox([gx, gy, 118, 80], x, y)) {
          game.level = lv; save('gm_level', lv)
          state = 'bedroom'
          audio.pluck()
          return
        }
      }
      // 无尽模式
      if (game.maxLevel >= 3 && hitBox([155, 514, 646, 44], x, y)) {
        game.level = 21; save('gm_level', 21)
        state = 'bedroom'
        audio.pluck()
        return
      }
      return
    }
  }

  function onKey(e) {
    if (e.code === 'Escape' && state === 'shop') { state = 'bedroom'; return }
    if (e.code === 'Escape' && state === 'dream') { exitDream(); return }
    if (e.code === 'Space') {
      e.preventDefault()
      if (state === 'title') enterBedroom()
      else if (state === 'dream') dream.jump()
      else if (state === 'return') continueNextLevel()
      return
    }
    if (state === 'dream') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') dream.setMove(-1, true)
      if (e.code === 'ArrowRight' || e.code === 'KeyD') dream.setMove(1, true)
      if (e.code === 'ArrowUp' || e.code === 'KeyW') dream.jump()
      if (e.code === 'ArrowDown' || e.code === 'KeyS') dream.lookBack()
    }
  }

  function onKeyUp(e) {
    if (state === 'dream') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') dream.setMove(-1, false)
      if (e.code === 'ArrowRight' || e.code === 'KeyD') dream.setMove(1, false)
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') dream.jumpCut()
    }
  }

  function onPointerUp(e) {
    if (state === 'dream') dream.pointerUp(e.pointerId)
  }

  canvas2d.addEventListener('pointerdown', onPointer)
  canvas2d.addEventListener('pointerup', onPointerUp)
  canvas2d.addEventListener('pointercancel', onPointerUp)
  window.addEventListener('keydown', onKey)
  window.addEventListener('keyup', onKeyUp)

  let levelHitL = null, levelHitR = null

  function loop() {
    try {
      const now = performance.now() / 1000
      const dt = Math.min(now - lastT, 0.05); lastT = now
    const show3D = (state === 'bedroom' || state === 'shop' || state === 'transition' || state === 'return')
    // 3D 卧室渲染
    if (show3D && bedroom) {
      canvas3d.style.display = 'block'
      bedroom.update(dt)
      bedroom.render()
    } else {
      canvas3d.style.display = 'none'
    }

    // 2D 层（3D 状态下透明叠加）
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    if (show3D) ctx.clearRect(0, 0, canvas2d.width, canvas2d.height)
    else { ctx.fillStyle = P.night0; ctx.fillRect(0, 0, canvas2d.width, canvas2d.height) }
    ctx.setTransform(view.s, 0, 0, view.s, view.ox, view.oy)

    if (state === 'title') {
      drawTitle(now)
    } else if (state === 'bedroom') {
      drawBedroomHUD()
    } else if (state === 'shop') {
      shop.draw(ctx, game, now)
    } else if (state === 'transition') {
      transT += dt; drawTransition(dt)
      if (transT > 3.6) {
        state = 'dream'; dream.level = game.level; dream.reset(); audio.setMode('dream')
      }
    } else if (state === 'dream') {
      dream.update(dt); dream.draw(ctx)
      if (dream.ending && dream.endT > 3.0) {
        // 先进星座绘制
        constellation.g = { audio, nights: game.nights + 1 }
        constellation.reset(dream.stars, game.nights + 1)
        state = 'constellation'
      }
    } else if (state === 'constellation') {
      constellation.update(dt)
      constellation.draw(ctx)
    } else if (state === 'share') {
      drawShare()
    } else if (state === 'levelsel') {
      drawLevelSel()
    } else if (state === 'achieve') {
      drawAchieve()
    } else if (state === 'gallery') {
      drawGallery()
    } else if (state === 'return') {
      returnT += dt; drawReturn()
    }

      drawMuteBtn()
      drawRotateHint(now)
      // 成就解锁弹窗（最高层级）
      if (achieveToast) {
        const elapsed = now - achieveToast.t
        if (elapsed > 3.2) { achieveToast = null }
        else {
          const slide = Math.min(1, elapsed * 3) * (elapsed > 2.7 ? Math.max(0, (3.2 - elapsed) / 0.5) : 1)
          ctx.save(); ctx.translate(0, (1 - slide) * -90, 0); ctx.globalAlpha = slide
          ctx.fillStyle = '#FFF9F1'
          rr(ctx, 280, 18, 400, 66, 18); ctx.fill()
          ctx.strokeStyle = P.gold; ctx.lineWidth = 2.5
          rr(ctx, 280, 18, 400, 66, 18); ctx.stroke()
          const a = achieveToast.list[0]
          ctx.fillStyle = P.gold; star5(ctx, 316, 51, 14, now); ctx.fill()
          drawText(ctx, `成就解锁 · ${a.name}`, 400, 40, 16, P.brown, 700, 'left')
          drawText(ctx, `${a.desc} · +${a.reward}✦`, 400, 62, 13, P.brownSoft, 500, 'left')
          ctx.restore()
        }
      }
    } catch (err) {
      window.__loopError = String(err && err.stack || err)
      console.error('[loop]', err)
    }
    raf = requestAnimationFrame(loop)
  }

  function drawTitle(now) {
    const t = now
    let g = ctx.createLinearGradient(0, 0, 0, LH)
    g.addColorStop(0, P.night0); g.addColorStop(1, P.night1)
    ctx.fillStyle = g; ctx.fillRect(0, 0, LW, LH)
    for (let i = 0; i < 60; i++) {
      const x = (i * 173 + t * 6) % LW
      const y = 40 + ((i * 97) % 340)
      const a = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))
      ctx.fillStyle = `rgba(245,200,150,${a.toFixed(3)})`
      circle(ctx, x, y, 1 + (i % 3) * 0.6); ctx.fill()
    }
    ctx.fillStyle = P.gold; star4(ctx, 760, 120, 18, t * 0.4); ctx.fill()
    const gl = ctx.createRadialGradient(760, 120, 2, 760, 120, 50)
    gl.addColorStop(0, 'rgba(245,200,150,0.4)'); gl.addColorStop(1, 'rgba(245,200,150,0)')
    ctx.fillStyle = gl; circle(ctx, 760, 120, 50); ctx.fill()
    // 产品 icon 圆形徽章
    if (iconImg.complete && iconImg.naturalWidth) {
      ctx.save()
      circle(ctx, 480, 92, 46); ctx.clip()
      ctx.drawImage(iconImg, 480 - 46, 92 - 46, 92, 92)
      ctx.restore()
      ctx.strokeStyle = P.gold; ctx.lineWidth = 3
      circle(ctx, 480, 92, 48); ctx.stroke()
    }
    ctx.fillStyle = 'rgba(255,249,241,0.4)'; ellipse(ctx, 480, 440, 140, 30); ctx.fill()
    drawSheep(ctx, 480, 420, 1, { sleeping: true })
    drawText(ctx, '晚安，棉棉', 480, 196, 56, P.gold, 700)
    drawText(ctx, '身体是圈养的，灵魂是野生的', 480, 258, 22, P.peach, 500)
    const a = 0.5 + 0.3 * Math.sin(t * 3)
    drawText(ctx, '点击任意处开始', 480, 520, 20, `rgba(245,200,150,${a.toFixed(3)})`, 500)
    drawText(ctx, '🔊 手机端请先关掉静音开关', 480, 564, 14, 'rgba(122,104,128,0.6)', 400)
  }

  function drawBedroomHUD() {
    if (!bedroom) return
    levelHitL = null; levelHitR = null

    // 暗幕叠加
    const doneCount = bedroom.doneCount()
    if (doneCount > 0 && !bedroom.morning) {
      const k = doneCount / 5
      ctx.fillStyle = `rgba(36,31,61,${(0.08 + 0.24 * k).toFixed(3)})`
      ctx.fillRect(0, 0, LW, LH)
    }

    // 热点位置：3D 投影到 2D
    const proj = bedroom.projectItems(view)

    // 未完成项提示光圈
    if (!bedroom.requiredDone()) {
      const t = bedroom.t
      for (const key of ['curtain', 'lamp', 'cup', 'blanket', 'chime']) {
        if (bedroom.done[key]) continue
        const p = proj[key]
        if (!p) continue
        const a = 0.35 + 0.25 * Math.sin(t * 3 + p.x)
        ctx.strokeStyle = `rgba(232,169,107,${a.toFixed(3)})`
        ctx.lineWidth = 2.5
        circle(ctx, p.x, p.y, 26 + 5 * Math.sin(t * 3))
        ctx.stroke()
      }
    }

    // 仪式就绪提示
    if (bedroom.requiredDone()) {
      const t = bedroom.t
      const bp = proj.bed
      if (bp) {
        const a = 0.4 + 0.3 * Math.sin(t * 4)
        ctx.strokeStyle = `rgba(245,185,197,${a.toFixed(3)})`
        ctx.lineWidth = 4
        circle(ctx, bp.x, bp.y, 70 + 8 * Math.sin(t * 4)); ctx.stroke()
        // zzz
        const zt = (t % 2.2) / 2.2
        drawText(ctx, 'z', bp.x + 60, bp.y - 60 - zt * 26, 20 * (1 + zt * 0.3), `rgba(245,200,150,${(1 - zt).toFixed(3)})`, 700)
        drawText(ctx, 'Z', bp.x + 80, bp.y - 84 - zt * 22, 28 * (1 + zt * 0.3), `rgba(245,200,150,${(1 - zt * 0.8).toFixed(3)})`, 700)
      }
    }

    // HUD 文字（半透明底色保证可读性）
    ctx.fillStyle = 'rgba(255,249,241,0.75)'
    rr(ctx, 330, 14, 300, 82, 16); ctx.fill()
    drawText(ctx, '晚安，棉棉', 480, 34, 26, P.brown)
    drawText(ctx, '睡前的仪式', 480, 62, 16, P.brownSoft)
    const req = ['curtain', 'cup', 'blanket']
    for (let i = 0; i < 3; i++) {
      const x = 480 + (i - 1) * 24
      ctx.fillStyle = bedroom.done[req[i]] ? P.sakuraDeep : 'rgba(85,68,87,0.2)'
      circle(ctx, x, 84, 5); ctx.fill()
    }

    const hint = bedroom.requiredDone() ? '棉棉困了——点一点棉棉，送它去草原' : '点一点房间里的小东西，帮棉棉准备睡觉'
    ctx.fillStyle = 'rgba(255,249,241,0.75)'
    rr(ctx, 230, 556, 500, 36, 14); ctx.fill()
    drawText(ctx, hint, 480, 574, 16, P.brownSoft)

    // 星星余额（左上）
    ctx.fillStyle = 'rgba(36,31,61,0.4)'
    rr(ctx, 14, 14, 92, 36, 14); ctx.fill()
    drawText(ctx, `✦ ${game.stardust}`, 60, 32, 17, P.gold, 700)

    // 商店按钮（右上，静音左边）
    ctx.fillStyle = 'rgba(36,31,61,0.4)'
    circle(ctx, LW - 200, 34, 22); ctx.fill()
    // 矢量购物袋图标
    ctx.strokeStyle = P.gold; ctx.lineWidth = 2
    rr(ctx, LW - 209, 30, 18, 15, 3); ctx.stroke()
    ctx.beginPath(); ctx.arc(LW - 200, 30, 5, Math.PI, 0); ctx.stroke()
    // 成就按钮（奖杯图标）
    ctx.fillStyle = 'rgba(36,31,61,0.4)'
    circle(ctx, LW - 252, 34, 22); ctx.fill()
    ctx.fillStyle = P.gold
    rr(ctx, LW - 258, 28, 12, 10, 2); ctx.fill()
    rr(ctx, LW - 255, 38, 6, 5, 1); ctx.fill()
    rr(ctx, LW - 258, 43, 12, 3, 1); ctx.fill()
    // 图鉴按钮（书本图标）
    ctx.fillStyle = 'rgba(36,31,61,0.4)'
    circle(ctx, LW - 304, 34, 22); ctx.fill()
    ctx.fillStyle = P.gold
    rr(ctx, LW - 310, 28, 12, 14, 2); ctx.fill()
    ctx.strokeStyle = 'rgba(36,31,61,0.5)'; ctx.lineWidth = 1.5
    ctx.beginPath(); ctx.moveTo(LW - 304, 28); ctx.lineTo(LW - 304, 42); ctx.stroke()

    // 关卡切换（左下）
    const lvName = game.level >= 21 ? '∞ 无尽星河' : (LEVEL_NAMES[game.level - 1] || `第${game.level}关`)
    ctx.fillStyle = 'rgba(36,31,61,0.4)'
    rr(ctx, 14, 550, 220, 36, 14); ctx.fill()
    drawText(ctx, `第${game.level}关 · ${lvName}`, 118, 568, 14, P.gold)
    // 已得星级
    const rt = game.ratings[`L${game.level}`] || 0
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < rt ? P.gold : 'rgba(255,249,241,0.25)'
      circle(ctx, 186 + i * 13, 568, 4); ctx.fill()
    }
    // 新手引导气泡（第一次进卧室时指向下一个要点的东西）
    if (!game.guideSeen && !bedroom.requiredDone()) {
      const guideText = {
        curtain: '点这里，帮棉棉拉上窗帘',
        cup: '把水杯挪到床边',
        blanket: '给棉棉盖上毯子',
        chime: '摇一摇云朵风铃（梦境顺风）',
        lamp: '点亮星星灯（星星变多）',
      }
      const order = ['curtain', 'cup', 'blanket', 'chime', 'lamp']
      const nextKey = order.find(k => !bedroom.done[k])
      if (nextKey && proj[nextKey]) {
        const p = proj[nextKey]
        const bt = bedroom.t
        const bobY = Math.sin(bt * 3) * 5
        const bx = Math.min(780, Math.max(180, p.x))
        const by = p.y - 86 + bobY
        // 气泡
        ctx.fillStyle = '#FFF9F1'
        rr(ctx, bx - 120, by - 20, 240, 40, 16); ctx.fill()
        ctx.strokeStyle = P.sakura; ctx.lineWidth = 2
        rr(ctx, bx - 120, by - 20, 240, 40, 16); ctx.stroke()
        // 小三角指向目标
        ctx.fillStyle = '#FFF9F1'
        ctx.beginPath()
        ctx.moveTo(bx - 8, by + 18); ctx.lineTo(bx + 8, by + 18); ctx.lineTo(bx, by + 32)
        ctx.closePath(); ctx.fill()
        drawText(ctx, guideText[nextKey], bx, by, 14, P.brown, 600)
      }
    }

    // 关卡切换（含无尽模式：通关第 2 关后解锁）
    const endlessOK = game.maxLevel >= 3
    if (game.level > 1) { drawText(ctx, '‹', 26, 568, 18, P.gold, 700); levelHitL = [14, 550, 30, 36] }
    if (game.level < game.maxLevel || (endlessOK && game.level === game.maxLevel && game.level !== 21)) { drawText(ctx, '›', 224, 568, 18, P.gold, 700); levelHitR = [208, 550, 30, 36] }
  }

  function drawTransition(dt) {
    if (!bedroom) return
    // 暗幕
    const overlayA = Math.min(0.82, transT * 0.7)
    ctx.fillStyle = `rgba(36,31,61,${overlayA.toFixed(3)})`; ctx.fillRect(0, 0, LW, LH)
    // 棉棉发光（投影位置）
    const bp = bedroom.projectItems(view).bed
    const gx = bp ? bp.x : 604, gy = bp ? bp.y : 340
    const glowR = ctx.createRadialGradient(gx, gy, 0, gx, gy, 90)
    glowR.addColorStop(0, `rgba(245,200,150,${(0.5 * Math.min(1, transT)).toFixed(3)})`)
    glowR.addColorStop(1, 'rgba(245,200,150,0)')
    ctx.fillStyle = glowR; circle(ctx, gx, gy, 90); ctx.fill()
    // 星尘粒子汇聚
    if (transT > 0.6) {
      for (const p of transParts) {
        const q = Math.max(0, Math.min(1, (transT - 0.6 - p.delay) / 1.2))
        const ease = q * q * (3 - 2 * q)
        const x = p.sx + (p.tx - p.sx) * ease
        const y = p.sy + (p.ty - p.sy) * ease - Math.sin(ease * Math.PI) * 30
        ctx.fillStyle = `rgba(245,200,150,${(0.7 * (1 - q * 0.3)).toFixed(3)})`
        star4(ctx, x, y, p.r); ctx.fill()
      }
    }
    // 羚羊剪影浮现
    if (transT > 1.2) {
      const a = Math.min(1, (transT - 1.2) / 1.0)
      drawAntelope(ctx, 480, 310, 1.2, { phase: transT * 10, alpha: a, glow: true })
    }
    // 金色圆扩散
    if (transT > 2.6) {
      const k = (transT - 2.6) / 1.0
      const r = k * 1400
      const cg = ctx.createRadialGradient(480, 300, 0, 480, 300, r)
      cg.addColorStop(0, P.gold); cg.addColorStop(0.7, P.peach); cg.addColorStop(1, 'rgba(245,200,150,0)')
      ctx.fillStyle = cg; circle(ctx, 480, 300, r); ctx.fill()
    }
  }

  function drawReturn() {
    const cardAlpha = Math.min(1, returnT * 2)
    ctx.fillStyle = `rgba(255,249,241,${cardAlpha.toFixed(3)})`
    rr(ctx, 260, 160, 440, 260, 24); ctx.fill()
    ctx.strokeStyle = `rgba(85,68,87,${(cardAlpha * 0.3).toFixed(3)})`; ctx.lineWidth = 3
    rr(ctx, 260, 160, 440, 260, 24); ctx.stroke()
    if (game.lastSouvenir) {
      drawSouvenir(ctx, game.lastSouvenir, 480, 210, 2.8)
      drawText(ctx, game.lastSouvenir, 480, 256, 26, P.brown, 700)
      drawText(ctx, SOUV_INFO[game.lastSouvenir], 480, 282, 16, P.brownSoft, 500)
      // 三星评价 / 无尽距离
      if (game.lastEndless) {
        const dm = Math.floor(game.lastDist)
        drawText(ctx, `跑了 ${dm} m`, 480, 312, 18, P.gold, 700)
        if (game.endlessBest) drawText(ctx, `历史最佳 ${game.endlessBest} m`, 480, 336, 14, P.brownSoft, 500)
      } else {
        const rt = game.lastRating || 1
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i < rt ? P.gold : 'rgba(85,68,87,0.18)'
          circle(ctx, 452 + i * 28, 312, 9); ctx.fill()
        }
      }
      drawText(ctx, `摘了 ${game.lastStars} 颗星 · 坠落 ${game.lastFalls || 0} 次`, 480, 342, 15, P.brownSoft, 500)
      drawText(ctx, `星星 +${game.lastStars}${game.lastBonus ? `（含首通 +${game.lastBonus}）` : ''}${game.dailyDouble ? ' · 每日首次×2' : ''}`, 480, 366, 15, P.goldDeep, 600)
      if (game.unlockedNew) drawText(ctx, '✦ 解锁了新关卡！', 480, 390, 16, P.sakuraDeep, 700)
      else if (game.lastConstellation) drawText(ctx, `「${game.lastConstellation.name}」已挂上墙`, 480, 390, 15, P.brownSoft, 600)
      // 分享按钮（画了星座才显示）
      if (game.lastConstellation) {
        ctx.fillStyle = 'rgba(245,200,150,0.25)'
        rr(ctx, 615, 175, 130, 34, 17); ctx.fill()
        ctx.strokeStyle = P.gold; ctx.lineWidth = 1.5
        rr(ctx, 615, 175, 130, 34, 17); ctx.stroke()
        drawText(ctx, '分享星座 ✦', 680, 192, 14, P.goldDeep, 600)
      }
    }
    // 双按钮：回卧室 / 继续下一关
    const pulse = 0.97 + 0.03 * Math.sin(returnT * 3)
    // 左：回卧室（淡紫轮廓）
    ctx.save(); ctx.translate(365, 476); ctx.scale(pulse, pulse)
    ctx.fillStyle = 'rgba(201,185,223,0.35)'
    rr(ctx, -85, -26, 170, 52, 18); ctx.fill()
    ctx.strokeStyle = P.lavender; ctx.lineWidth = 2.5
    rr(ctx, -85, -26, 170, 52, 18); ctx.stroke()
    drawText(ctx, '回卧室休息', 0, 0, 18, P.brown, 600)
    ctx.restore()
    // 右：继续下一关（粉色主按钮）
    ctx.save(); ctx.translate(570, 476); ctx.scale(pulse, pulse)
    ctx.fillStyle = P.sakura; rr(ctx, -100, -26, 200, 52, 18); ctx.fill()
    ctx.strokeStyle = P.brown; ctx.lineWidth = 2.5; rr(ctx, -100, -26, 200, 52, 18); ctx.stroke()
    const nextLabel = game.level <= game.maxLevel && game.maxLevel > 1 ? `继续第 ${game.level} 关` : '继续闯关'
    drawText(ctx, `${nextLabel} ✦`, 0, 0, 18, P.brown, 700)
    ctx.restore()
    drawText(ctx, `第 ${game.nights} 夜 · 晚安`, 480, 528, 14, P.brownSoft, 500)

    // 选关圆点（直接进关，不回卧室）
    const dots = []
    for (let lv = 1; lv <= game.maxLevel; lv++) dots.push(lv)
    if (game.maxLevel >= 3) dots.push(21)
    const total = dots.length
    const dotR = 13, gap = 34
    const startX = 480 - (total - 1) * gap / 2
    dots.forEach((lv, i) => {
      const cx = startX + i * gap
      const isCur = lv === game.level
      ctx.fillStyle = isCur ? P.sakura : 'rgba(255,249,241,0.9)'
      circle(ctx, cx, 566, dotR); ctx.fill()
      ctx.strokeStyle = isCur ? P.brown : 'rgba(85,68,87,0.3)'; ctx.lineWidth = isCur ? 2.5 : 1.5
      circle(ctx, cx, 566, dotR); ctx.stroke()
      drawText(ctx, lv === 21 ? '∞' : String(lv), cx, 567, 12, P.brown, 700)
    })
  }

  function drawMuteBtn() {
    ctx.fillStyle = 'rgba(36,31,61,0.4)'
    circle(ctx, LW - 36, 34, 22); ctx.fill()
    ctx.fillStyle = audio.muted ? P.peach : P.gold
    ctx.font = `700 22px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(audio.muted ? '✕' : '♪', LW - 36, 34)
    // 梦境里画退出按钮（门 + 箭头）
    if (state === 'dream') {
      ctx.fillStyle = 'rgba(36,31,61,0.4)'
      circle(ctx, LW - 88, 34, 22); ctx.fill()
      ctx.strokeStyle = P.gold; ctx.lineWidth = 2.2
      // 门框
      rr(ctx, LW - 96, 26, 12, 16, 2); ctx.stroke()
      // 箭头
      ctx.beginPath()
      ctx.moveTo(LW - 90, 34); ctx.lineTo(LW - 82, 34)
      ctx.moveTo(LW - 85, 30); ctx.lineTo(LW - 82, 34); ctx.lineTo(LW - 85, 38)
      ctx.stroke()
    }
  }

  // 竖屏提示（手机端）
  function drawRotateHint(now) {
    const r = canvas2d.getBoundingClientRect()
    if (r.width >= r.height * 1.15) return false
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = 'rgba(36,31,61,0.92)'
    ctx.fillRect(0, 0, canvas2d.width, canvas2d.height)
    ctx.setTransform(view.s, 0, 0, view.s, view.ox, view.oy)
    const cy = LH / 2
    // 手机旋转图示
    const wob = Math.sin(now * 2) * 0.18
    ctx.save()
    ctx.translate(480, cy - 40); ctx.rotate(-0.5 + wob)
    ctx.strokeStyle = P.gold; ctx.lineWidth = 5
    rr(ctx, -42, -70, 84, 140, 12); ctx.stroke()
    ctx.fillStyle = 'rgba(245,200,150,0.25)'; rr(ctx, -34, -60, 68, 120, 8); ctx.fill()
    ctx.restore()
    // 旋转箭头
    ctx.strokeStyle = P.peach; ctx.lineWidth = 4
    ctx.beginPath(); ctx.arc(480, cy - 40, 96, -0.5, 1.1); ctx.stroke()
    drawText(ctx, '把手机横过来玩 ✧', 480, cy + 88, 26, P.gold, 700)
    drawText(ctx, '横屏体验更好哦', 480, cy + 124, 17, P.peach, 500)
    return true
  }

  raf = requestAnimationFrame(loop)

  // 调试钩子（测试用）
  window.__debug = {
    getState: () => state,
    getBedroom: () => bedroom,
    getDream: () => dream,
    getConstellation: () => constellation,
    setState: (s) => { state = s },
    game,
    view,
  }

  return {
    destroy() {
      cancelAnimationFrame(raf)
      canvas2d.removeEventListener('pointerdown', onPointer)
      canvas2d.removeEventListener('pointerup', onPointerUp)
      canvas2d.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', resize)
      if (bedroom) bedroom.reset()
    },
  }
}

function hitBox(b, x, y) { return x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3] }
function hitCircle(x, y, cx, cy, r) { return (x - cx) ** 2 + (y - cy) ** 2 <= r * r }
function drawText(ctx, str, x, y, size, color, weight = 600, align = 'center') {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y)
}
function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
}
