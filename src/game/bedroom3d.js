// 3D 手绘卧室：Three.js 复刻 AI 粉色房间（等距视角 · 水彩纸感）
import * as THREE from 'three'
import { P } from './draw.js'
import mmIdleUrl from './assets/sprites/mm_idle.png'
import mmLieAwakeUrl from './assets/sprites/mm_lie_awake.png'
import mmLieSleepUrl from './assets/sprites/mm_lie_deep.png'
import cloudUrl from './assets/sprites/cloud.png'
import { renderConstellationCanvas } from './constellation.js'

// AI 卧室图的配色
const C = {
  wallPink: '#F7D3DC', wallPinkLight: '#FCEAEF',
  cream: '#FFF9F1', creamWarm: '#FDF2E6',
  bedPink: '#F2A9BC', bedPinkDeep: '#E890A6',
  sofaPink: '#F4B3C2',
  bowPink: '#EE9CB0',
  wood: '#E3BE94', woodDark: '#C99C6E',
  gold: '#E8C07A', goldDeep: '#D4A55C',
  ink: '#6B5560', inkSoft: '#9A8590',
  mint: '#BFDDBE', lavender: '#C9B9DF', mist: '#A9D6DF',
  glowWarm: '#FFE9BC',
}

// 程序化纹理：手绘纸感
const Tex = {
  _paper(ctx, w, h, alpha = 0.05) {
    for (let i = 0; i < w * h * 0.12; i++) {
      const x = Math.random() * w, y = Math.random() * h
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(120,100,110,${alpha})`
      ctx.fillRect(x, y, 1.5, 1.5)
    }
  },
  stripes(c1 = C.wallPink, c2 = C.wallPinkLight) {
    const s = 512
    const cv = document.createElement('canvas'); cv.width = cv.height = s
    const ctx = cv.getContext('2d')
    ctx.fillStyle = c2; ctx.fillRect(0, 0, s, s)
    const stripeW = s / 10
    ctx.fillStyle = c1
    for (let i = 0; i < 10; i += 2) {
      // 手绘感：边缘略微不规则
      ctx.beginPath()
      ctx.moveTo(i * stripeW + Math.random() * 3, 0)
      ctx.lineTo(i * stripeW + stripeW + Math.random() * 3, 0)
      ctx.lineTo(i * stripeW + stripeW - Math.random() * 3, s)
      ctx.lineTo(i * stripeW - Math.random() * 3, s)
      ctx.closePath(); ctx.fill()
    }
    Tex._paper(ctx, s, s, 0.06)
    const t = new THREE.CanvasTexture(cv)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.colorSpace = THREE.SRGBColorSpace
    return t
  },
  wood(base = C.wood, grain = C.woodDark) {
    const s = 512
    const cv = document.createElement('canvas'); cv.width = cv.height = s
    const ctx = cv.getContext('2d')
    ctx.fillStyle = base; ctx.fillRect(0, 0, s, s)
    // 木板横纹
    ctx.strokeStyle = grain; ctx.globalAlpha = 0.5; ctx.lineWidth = 2
    for (let y = 0; y < s; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y + (Math.random() - 0.5) * 4); ctx.stroke()
    }
    ctx.globalAlpha = 0.22; ctx.lineWidth = 1
    for (let i = 0; i < 50; i++) {
      const y = Math.random() * s
      ctx.beginPath(); ctx.moveTo(0, y)
      for (let x = 0; x < s; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.05) * 3)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    Tex._paper(ctx, s, s, 0.05)
    const t = new THREE.CanvasTexture(cv)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.colorSpace = THREE.SRGBColorSpace
    return t
  },
  soft(color) {
    const s = 256
    const cv = document.createElement('canvas'); cv.width = cv.height = s
    const ctx = cv.getContext('2d')
    ctx.fillStyle = color; ctx.fillRect(0, 0, s, s)
    Tex._paper(ctx, s, s, 0.07)
    const t = new THREE.CanvasTexture(cv)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  },
  windowGlow() {
    const s = 256
    const cv = document.createElement('canvas'); cv.width = cv.height = s
    const ctx = cv.getContext('2d')
    const g = ctx.createRadialGradient(s / 2, s * 0.6, 10, s / 2, s * 0.6, s * 0.7)
    g.addColorStop(0, '#FFF6DC'); g.addColorStop(0.55, '#FFE9B8'); g.addColorStop(1, '#F8D9A8')
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s)
    const t = new THREE.CanvasTexture(cv)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  },
}

export class Bedroom3D {
  constructor(canvas3d, game) {
    this.canvas = canvas3d
    this.g = game
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#FFFDFA')

    this.camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 80)
    this.camera.position.set(6.4, 6.0, 6.4)
    this.camera.lookAt(-0.2, 0.9, -0.4)

    this.renderer = new THREE.WebGLRenderer({ canvas: canvas3d, antialias: true, alpha: false })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap

    this.done = { chime: false, curtain: false, lamp: false, cup: false, blanket: false }
    this.anim = { chime: 0, curtain: 0, lamp: 0, cup: 0, blanket: 0 }
    this.t = 0
    this.morning = false
    this.particles = []
    this.interactives = []
    this.placedFurniture = new Set()
    this.furnitureGroup = null
    this.outfitGroup = null
    this.sheepSprite = null
    this.souvenirSlots = []
    this.souvenirsOnShelf = []
    this.skyDusk = null
    this.skyDawn = null
    this.cloudSprites = []
    this.starSprites = []
    this.constellationSlots = [
      { x: -3.4, y: 2.42, z: -1.5 },
      { x: -3.4, y: 2.42, z: -0.1 },
      { x: -3.4, y: 2.42, z: 1.3 },
    ]
    this.constellationArts = []
    this.curtains = []
    this.cupMesh = null
    this.blanketMesh = null
    this.lampShade = null
    this.lampLight = null
    this.chimeGroup = null
    this.chimeSwing = 0

    this.itemWorldPos = {
      curtain: new THREE.Vector3(-1.6, 1.9, -2.8),
      chime: new THREE.Vector3(0.1, 2.55, -1.0),
      lamp: new THREE.Vector3(-2.8, 1.5, -0.9),
      cup: new THREE.Vector3(-0.35, 0.66, 0.75),
      blanket: new THREE.Vector3(1.25, 0.6, -1.9),
      bed: new THREE.Vector3(1.5, 0.75, -1.9),
    }

    this.setupLights()
    this.buildBackdrop()
    this.buildRoom()
    this.buildSheep()

    this.raycaster = new THREE.Raycaster()
    this.pointer = new THREE.Vector2()
    this.setSize(canvas3d.width, canvas3d.height)
    if (game.inventory) this.applyInventory(game)
    // 挂上已收集的星座
    if (game.constellations) {
      for (const c of game.constellations.slice(-3)) this.addConstellationArt(c)
    }
  }

  // 星座挂画（左墙）
  addConstellationArt(data) {
    if (!data || !data.pts || !data.pts.length) return
    const slot = this.constellationSlots[this.constellationArts.length % 3]
    if (!slot) return
    // 已满则换掉最旧的
    if (this.constellationArts.length >= 3) {
      const old = this.constellationArts.shift()
      if (old) { this.scene.remove(old); old.traverse(o => { if (o.material) o.material.dispose?.(); if (o.geometry) o.geometry.dispose?.() }) }
    }
    const g = new THREE.Group()
    // 金色相框
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 0.78), this.mat(C.gold))
    g.add(frame)
    // 星座贴图
    const tex = new THREE.CanvasTexture(renderConstellationCanvas(data, 256))
    tex.colorSpace = THREE.SRGBColorSpace
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.66),
      new THREE.MeshBasicMaterial({ map: tex })
    )
    art.position.set(0.04, 0, 0)
    art.rotation.y = Math.PI / 2
    g.add(art)
    g.position.set(slot.x, slot.y, slot.z)
    this.scene.add(g)
    this.constellationArts.push(g)
  }

  requiredDone() { return this.done.curtain && this.done.cup && this.done.blanket }
  doneCount() { return Object.values(this.done).filter(Boolean).length }

  // 手绘感材质：高环境光 + 低对比，接近水彩平涂
  mat(color, opts = {}) {
    const { tex = null, ...rest } = opts
    return new THREE.MeshLambertMaterial({ color, map: tex, ...rest })
  }

  setupLights() {
    this.ambient = new THREE.AmbientLight('#FFF3E8', 0.92)
    this.scene.add(this.ambient)

    const key = new THREE.DirectionalLight('#FFF0DC', 0.5)
    key.position.set(-3.5, 5, 3)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.camera.left = -7; key.shadow.camera.right = 7
    key.shadow.camera.top = 7; key.shadow.camera.bottom = -7
    key.shadow.bias = -0.0015
    this.scene.add(key)

    // 窗光（暖色）
    this.lampLight = new THREE.PointLight('#FFE0A8', 0.55, 8, 1.6)
    this.lampLight.position.set(-2.8, 1.5, -0.9)
    this.scene.add(this.lampLight)

    this.scene.add(new THREE.HemisphereLight('#FFF6EC', '#E6CDB4', 0.35))
  }

  buildRoom() {
    const room = new THREE.Group()

    // 地板
    const floorTex = Tex.wood()
    floorTex.repeat.set(3, 2.6)
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(7, 0.18, 6),
      this.mat('#FFFFFF', { tex: floorTex })
    )
    floor.position.set(0, -0.09, 0)
    floor.receiveShadow = true
    room.add(floor)

    // 墙纸（粉条纹）
    const wallTex = Tex.stripes()
    wallTex.repeat.set(2.4, 1)
    const wallTexL = Tex.stripes()
    wallTexL.repeat.set(2, 1)

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(7, 3.4, 0.12),
      this.mat('#FFFFFF', { tex: wallTex })
    )
    backWall.position.set(0, 1.7, -3.0)
    backWall.receiveShadow = true
    room.add(backWall)

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 3.4, 6),
      this.mat('#FFFFFF', { tex: wallTexL })
    )
    leftWall.position.set(-3.5, 1.7, 0)
    leftWall.receiveShadow = true
    room.add(leftWall)

    // 踢脚线
    const skirt = this.mat(C.cream)
    const sb = new THREE.Mesh(new THREE.BoxGeometry(7, 0.14, 0.05), skirt)
    sb.position.set(0, 0.07, -2.93); room.add(sb)
    const sl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 6), skirt)
    sl.position.set(-3.43, 0.07, 0); room.add(sl)

    this.buildWindow(room)
    this.buildBed(room)
    this.buildSofa(room)
    this.buildFloorLamp(room)
    this.buildTeaTable(room)
    this.buildWallDecor(room)
    this.buildCloudMobile(room)
    this.buildShelf(room)

    // 隐形点击热区
    this.addProxy(room, 'curtain', -1.6, 1.9, -2.8, 0.85)
    this.addProxy(room, 'chime', 0.1, 2.55, -1.0, 0.6)
    this.addProxy(room, 'lamp', -2.8, 1.5, -0.9, 0.6)
    this.addProxy(room, 'cup', -0.35, 0.7, 0.75, 0.42)
    this.addProxy(room, 'blanket', 1.25, 0.62, -1.9, 0.7)
    this.addProxy(room, 'bed', 1.5, 0.7, -1.9, 0.75)

    this.scene.add(room)
    this.furnitureGroup = new THREE.Group()
    this.scene.add(this.furnitureGroup)
  }

  addProxy(parent, key, x, y, z, r) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(r, 8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    )
    m.position.set(x, y, z)
    m.userData = { key }
    this.interactives.push(m)
    parent.add(m)
  }

  buildWindow(parent) {
    // 木窗框
    const frameMat = this.mat('#FFFFFF', { tex: Tex.wood(C.wood, C.woodDark) })
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.7, 0.12), frameMat)
    frame.position.set(-1.6, 1.9, -2.92)
    frame.castShadow = true
    parent.add(frame)

    // 窗光
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.85, 1.45),
      new THREE.MeshBasicMaterial({ map: Tex.windowGlow() })
    )
    glow.position.set(-1.6, 1.9, -2.85)
    parent.add(glow)

    // 窗棂
    const barMat = this.mat(C.wood)
    const bv = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.45, 0.08), barMat)
    bv.position.set(-1.6, 1.9, -2.83); parent.add(bv)
    const bh = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.07, 0.08), barMat)
    bh.position.set(-1.6, 1.9, -2.83); parent.add(bh)

    // 窗帘杆
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.5, 8), this.mat(C.woodDark))
    rod.rotation.z = Math.PI / 2
    rod.position.set(-1.6, 2.85, -2.8); parent.add(rod)

    // 白色纱帘（可交互）
    const curtainMat = this.mat(C.cream, { tex: Tex.soft(C.cream), transparent: true, opacity: 0.94 })
    for (const [i, cx] of [[0, -2.42], [1, -0.78]]) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.75, 0.07), curtainMat)
      c.position.set(cx, 1.95, -2.76)
      c.castShadow = true
      c.userData = { key: 'curtain' }
      this.interactives.push(c)
      parent.add(c)
      this.curtains.push(c)
      // 帘子绑带
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 16), this.mat(C.bowPink))
      tie.position.set(cx, 1.55, -2.72)
      tie.rotation.y = Math.PI / 2
      parent.add(tie)
    }
  }

  buildBed(parent) {
    const woodMat = this.mat('#FFFFFF', { tex: Tex.wood() })
    // 床体
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.42, 1.35), this.mat(C.bedPink, { tex: Tex.soft(C.bedPink) }))
    base.position.set(1.5, 0.24, -1.9)
    base.castShadow = true; base.receiveShadow = true
    parent.add(base)
    // 床腿
    for (const [x, z] of [[0.62, -1.32], [0.62, -2.48], [2.38, -1.32], [2.38, -2.48]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.2, 8), woodMat)
      leg.position.set(x, 0.06, z); parent.add(leg)
    }
    // 云朵床头板
    const hbMat = this.mat(C.bedPink, { tex: Tex.soft(C.bedPink) })
    const hbBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.75, 1.35), hbMat)
    hbBase.position.set(2.52, 0.62, -1.9); hbBase.castShadow = true; parent.add(hbBase)
    for (const [dz, r] of [[-0.42, 0.28], [0, 0.34], [0.42, 0.28]]) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), hbMat)
      puff.scale.set(0.5, 1, 1)
      puff.position.set(2.52, 1.0, -1.9 + dz)
      puff.castShadow = true; parent.add(puff)
    }
    // 床垫
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.16, 1.26), this.mat(C.cream, { tex: Tex.soft(C.cream) }))
    mattress.position.set(1.5, 0.53, -1.9); mattress.castShadow = true; parent.add(mattress)
    // 枕头
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.62), this.mat('#FFFFFF', { tex: Tex.soft('#FFFFFF') }))
    pil.position.set(2.22, 0.68, -1.9); pil.castShadow = true; parent.add(pil)
    // 毯子（可交互，初始隐藏）
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.09, 1.2), this.mat(C.bedPinkDeep, { tex: Tex.soft(C.bedPinkDeep) }))
    blanket.position.set(1.1, 0.62, -1.9)
    blanket.castShadow = true
    blanket.visible = false
    blanket.userData = { key: 'blanket' }
    this.interactives.push(blanket)
    parent.add(blanket)
    this.blanketMesh = blanket
  }

  buildSheep() {
    // 手绘立绘做纸片人（躺在床上）
    const loader = new THREE.TextureLoader()
    this.sheepTex = {}
    let loaded = 0
    const mk = (key, url, done) => loader.load(url, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace
      this.sheepTex[key] = tex
      loaded++
      if (loaded === 2) done()
    })
    const finish = () => {
      const tex = this.sheepTex.awake
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true })
      const spr = new THREE.Sprite(mat)
      const h = 0.82
      spr.scale.set(h * (tex.image.width / tex.image.height), h, 1)
      // 躺在床垫上
      spr.position.set(1.45, 0.61 + h / 2, -1.8)
      spr.userData = { key: 'sheep' }
      this.scene.add(spr)
      this.interactives.push(spr)
      this.sheepSprite = spr
      this.sheepBaseH = h
      this.outfitGroup = new THREE.Group()
      this.outfitGroup.position.copy(spr.position)
      this.scene.add(this.outfitGroup)
      if (this.g.equipped) {
        this.equipSkin(this.g.equipped.skin)
        this.equipOutfit(this.g.equipped.outfit)
      }
    }
    mk('awake', mmLieAwakeUrl, finish)
    mk('sleep', mmLieSleepUrl, finish)
  }

  // 盖上毯子后切成熟睡姿态
  setSheepSleeping(sleeping) {
    if (!this.sheepSprite || !this.sheepTex) return
    const tex = sleeping ? this.sheepTex.sleep : this.sheepTex.awake
    if (!tex || this.sheepSprite.material.map === tex) return
    this.sheepSprite.material.map = tex
    this.sheepSprite.material.needsUpdate = true
    const h = this.sheepBaseH
    this.sheepSprite.scale.set(h * (tex.image.width / tex.image.height), h, 1)
  }

  buildSofa(parent) {
    const g = new THREE.Group()
    const softPink = this.mat(C.sofaPink, { tex: Tex.soft(C.sofaPink) })
    // 座
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.34, 0.95), softPink)
    seat.position.y = 0.42; seat.castShadow = true; g.add(seat)
    // 靠背
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.72, 0.95), softPink)
    back.position.set(-0.38, 0.72, 0); back.castShadow = true; g.add(back)
    // 圆润扶手
    for (const dz of [-0.52, 0.52]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.0, 14), softPink)
      arm.rotation.z = Math.PI / 2
      arm.position.set(0.02, 0.6, dz); arm.castShadow = true; g.add(arm)
    }
    // 坐垫
    const cush = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.16, 0.8), this.mat('#F9C6D2', { tex: Tex.soft('#F9C6D2') }))
    cush.position.set(0.05, 0.6, 0); cush.castShadow = true; g.add(cush)
    // 蝴蝶结
    this.addBow(g, 0.42, 0.62, 0.52, 0.5)
    // 木腿
    for (const [x, z] of [[-0.32, -0.36], [-0.32, 0.36], [0.36, -0.36], [0.36, 0.36]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.26, 8), this.mat(C.woodDark))
      leg.position.set(x, 0.13, z); g.add(leg)
    }
    g.position.set(-1.45, 0, -0.55)
    g.rotation.y = -0.25
    parent.add(g)
  }

  addBow(parent, x, y, z, scale = 1) {
    const bow = new THREE.Group()
    const m = this.mat(C.bowPink, { tex: Tex.soft(C.bowPink) })
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 10), m)
      wing.rotation.z = s * Math.PI / 2
      wing.position.x = s * 0.1
      bow.add(wing)
    }
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), m)
    bow.add(knot)
    bow.scale.setScalar(scale)
    bow.position.set(x, y, z)
    parent.add(bow)
    return bow
  }

  buildFloorLamp(parent) {
    const g = new THREE.Group()
    // 底座 + 灯杆
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.06, 16), this.mat(C.cream))
    base.position.y = 0.03; base.castShadow = true; g.add(base)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.35, 10), this.mat(C.cream))
    pole.position.y = 0.72; g.add(pole)
    // 粉色灯罩
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.42, 0.42, 18, 1, true),
      new THREE.MeshLambertMaterial({
        color: C.sofaPink, map: Tex.soft(C.sofaPink),
        side: THREE.DoubleSide, emissive: C.glowWarm, emissiveIntensity: 0.15,
      })
    )
    shade.position.y = 1.55; shade.castShadow = true; g.add(shade)
    this.lampShade = shade
    // 灯罩上的蝴蝶结
    this.addBow(g, 0, 1.42, 0.4, 0.75)
    // 灯杆蝴蝶结
    this.addBow(g, 0, 0.95, 0.05, 0.55)
    g.position.set(-2.8, 0, -0.9)
    parent.add(g)
  }

  buildTeaTable(parent) {
    const g = new THREE.Group()
    const woodMat = this.mat('#FFFFFF', { tex: Tex.wood() })
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 0.7), woodMat)
    top.position.y = 0.52; top.castShadow = true; top.receiveShadow = true; g.add(top)
    for (const [x, z] of [[-0.46, -0.24], [-0.46, 0.24], [0.46, -0.24], [0.46, 0.24]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.52, 0.07), woodMat)
      leg.position.set(x, 0.26, z); g.add(leg)
    }
    // 打开的书
    const bookMat = this.mat('#FFFFFF', { tex: Tex.soft('#FFFFFF') })
    for (const s of [-1, 1]) {
      const page = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.02, 0.34), bookMat)
      page.position.set(0.2 + s * 0.14, 0.58, -0.02)
      page.rotation.z = s * 0.06
      g.add(page)
    }
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.34), this.mat(C.bowPink))
    spine.position.set(0.2, 0.585, -0.02); g.add(spine)
    // 茶杯（可交互）
    const cupG = new THREE.Group()
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.13, 16), this.mat('#FFFFFF', { tex: Tex.soft('#FFFFFF') }))
    cup.position.y = 0.065; cup.castShadow = true; cupG.add(cup)
    const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.01, 16), this.mat('#C89B72'))
    tea.position.y = 0.125; cupG.add(tea)
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 14), this.mat('#FFFFFF'))
    handle.position.set(0.11, 0.07, 0); handle.rotation.y = Math.PI / 2; cupG.add(handle)
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.02, 16), this.mat('#FFFFFF'))
    cupG.add(saucer)
    cupG.position.set(-0.3, 0.56, 0.12)
    cupG.userData = { key: 'cup' }
    this.interactives.push(cupG)
    g.add(cupG)
    this.cupMesh = cupG

    g.position.set(-0.35, 0, 0.75)
    g.rotation.y = 0.12
    parent.add(g)
  }

  buildWallDecor(parent) {
    // 照片墙（3 个金框）
    const frames = [
      { x: 0.35, y: 2.3, w: 0.5, h: 0.4, inner: C.mist },
      { x: 1.0, y: 2.45, w: 0.42, h: 0.34, inner: '#F8DCE4' },
      { x: 0.95, y: 1.9, w: 0.36, h: 0.44, inner: C.mint },
    ]
    for (const f of frames) {
      const fr = new THREE.Mesh(
        new THREE.BoxGeometry(f.w + 0.07, f.h + 0.07, 0.05),
        this.mat(C.gold)
      )
      fr.position.set(f.x, f.y, -2.92); fr.castShadow = true; parent.add(fr)
      const inner = new THREE.Mesh(
        new THREE.PlaneGeometry(f.w, f.h),
        this.mat(f.inner, { tex: Tex.soft(f.inner) })
      )
      inner.position.set(f.x, f.y, -2.885); parent.add(inner)
    }
    // 墙上蝴蝶结点缀
    for (const [x, y] of [[1.62, 2.5], [1.75, 1.95], [-0.25, 2.55], [2.1, 2.25]]) {
      this.addBow(parent, x, y, -2.89, 0.85)
    }
  }

  buildCloudMobile(parent) {
    const g = new THREE.Group()
    const cloudMat = this.mat('#FFFFFF', { tex: Tex.soft('#FFFFFF') })
    // 两朵云
    for (const [cx, cs] of [[-0.3, 1.0], [0.42, 0.78]]) {
      const cloud = new THREE.Group()
      for (const [dx, dy, r] of [[0, 0, 0.19], [0.17, -0.03, 0.14], [-0.17, -0.03, 0.13], [0.05, 0.1, 0.12]]) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), cloudMat)
        puff.position.set(dx, dy, 0); cloud.add(puff)
      }
      cloud.position.set(cx, 0, 0)
      cloud.scale.setScalar(cs)
      g.add(cloud)
    }
    // 吊挂的小星星/月亮/爱心
    const hang = [
      { x: -0.42, len: 0.42, kind: 'star', col: C.gold },
      { x: -0.14, len: 0.62, kind: 'star', col: C.gold },
      { x: 0.14, len: 0.5, kind: 'moon', col: C.goldDeep },
      { x: 0.42, len: 0.66, kind: 'heart', col: C.bowPink },
    ]
    for (const h of hang) {
      const line = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, h.len, 6),
        this.mat(C.inkSoft)
      )
      line.position.set(h.x, -h.len / 2 - 0.1, 0); g.add(line)
      let charm
      if (h.kind === 'star') {
        charm = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), this.mat(h.col, { emissive: h.col, emissiveIntensity: 0.2 }))
      } else if (h.kind === 'moon') {
        charm = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.032, 8, 14, Math.PI * 1.35), this.mat(h.col))
      } else {
        charm = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), this.mat(h.col))
        charm.scale.set(1, 0.9, 0.7)
      }
      charm.position.set(h.x, -h.len - 0.14, 0)
      g.add(charm)
    }
    g.position.set(0.1, 2.72, -1.0)
    g.userData = { key: 'chime' }
    this.interactives.push(g)
    parent.add(g)
    this.chimeGroup = g
  }

  buildShelf(parent) {
    // 左墙的小置物架（放纪念品）
    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.07, 1.5),
      this.mat('#FFFFFF', { tex: Tex.wood() })
    )
    shelf.position.set(-3.32, 1.75, -0.6)
    shelf.castShadow = true
    parent.add(shelf)
    for (const dz of [-0.55, 0.55]) {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.05), this.mat(C.woodDark))
      br.position.set(-3.36, 1.65, -0.6 + dz); parent.add(br)
    }
    this.souvenirSlots = []
    for (let i = 0; i < 5; i++) {
      this.souvenirSlots.push(new THREE.Vector3(-3.3, 1.87, -1.15 + i * 0.28))
    }
  }

  // 天空渐变纹理
  makeSkyTexture(stops) {
    const cv = document.createElement('canvas')
    cv.width = 2; cv.height = 512
    const ctx = cv.getContext('2d')
    const g = ctx.createLinearGradient(0, 0, 0, 512)
    for (const [o, c] of stops) g.addColorStop(o, c)
    ctx.fillStyle = g; ctx.fillRect(0, 0, 2, 512)
    const tex = new THREE.CanvasTexture(cv)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }

  // 场景化背景：黄昏天空 + 云海 + 远处城市剪影 + 早星
  buildBackdrop() {
    // 黄昏天空（睡前氛围：暖粉紫）
    this.skyDusk = this.makeSkyTexture([
      [0, '#8B7FB8'], [0.38, '#C99DB8'], [0.62, '#F0B8C0'], [1, '#F8D9B8'],
    ])
    // 清晨天空（通关回来时）
    this.skyDawn = this.makeSkyTexture([
      [0, '#9FC8E8'], [0.45, '#F8D9C8'], [0.75, '#FBE3C4'], [1, '#FFF1DC'],
    ])
    this.scene.background = this.skyDusk

    // 太阳（低垂的暖阳，带光晕）
    const sunCv = document.createElement('canvas')
    sunCv.width = sunCv.height = 256
    const sctx = sunCv.getContext('2d')
    const sg = sctx.createRadialGradient(128, 128, 8, 128, 128, 128)
    sg.addColorStop(0, 'rgba(255,240,200,1)')
    sg.addColorStop(0.35, 'rgba(255,214,160,0.85)')
    sg.addColorStop(1, 'rgba(255,200,150,0)')
    sctx.fillStyle = sg; sctx.fillRect(0, 0, 256, 256)
    const sunTex = new THREE.CanvasTexture(sunCv)
    sunTex.colorSpace = THREE.SRGBColorSpace
    const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, transparent: true, depthWrite: false }))
    sun.scale.set(7, 7, 1)
    sun.position.set(-13, 6.5, -13)
    this.scene.add(sun)
    this.sunSprite = sun

    // 云朵（手绘云朵素材做 Sprite，漂浮在房间四周和下方）
    const cloudTex = new THREE.TextureLoader().load(cloudUrl)
    cloudTex.colorSpace = THREE.SRGBColorSpace
    const cloudDefs = [
      // 房间正下方托着的云
      [-1, -2.4, 1.5, 4.6], [3.5, -2.0, -2.5, 3.4], [-4, -2.8, -1, 3.8],
      // 四周远处
      [-9, -0.6, -7, 4.2], [6, -1.2, -9, 3.0], [8, 0.4, 4, 2.6],
      [-10, 1.6, 2, 2.4], [2, 2.8, -11, 3.2], [-6, 3.4, -9, 2.2],
    ]
    for (const [cx, cy, cz, cs] of cloudDefs) {
      const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.92, depthWrite: false })
      const sp = new THREE.Sprite(mat)
      sp.scale.set(cs, cs * 0.42, 1)
      sp.position.set(cx, cy, cz)
      sp.userData = { baseX: cx, baseY: cy, speed: 0.08 + Math.random() * 0.1, ph: Math.random() * 6.28 }
      this.scene.add(sp)
      this.cloudSprites.push(sp)
    }

    // 远处城市剪影（帆布纹理画在平面）
    const cityCv = document.createElement('canvas')
    cityCv.width = 1024; cityCv.height = 256
    const cctx = cityCv.getContext('2d')
    cctx.fillStyle = 'rgba(58,48,88,0.85)'
    let bx = 0
    while (bx < 1024) {
      const bw = 30 + Math.random() * 60
      const bh = 60 + Math.random() * 140
      cctx.fillRect(bx, 256 - bh, bw, bh)
      // 亮灯的小窗
      cctx.fillStyle = 'rgba(245,200,150,0.9)'
      for (let wy = 256 - bh + 12; wy < 246; wy += 18) {
        for (let wx = bx + 6; wx < bx + bw - 6; wx += 14) {
          if (Math.random() < 0.3) cctx.fillRect(wx, wy, 4, 6)
        }
      }
      cctx.fillStyle = 'rgba(58,48,88,0.85)'
      bx += bw + 4
    }
    const cityTex = new THREE.CanvasTexture(cityCv)
    cityTex.colorSpace = THREE.SRGBColorSpace
    // 背面一排
    const city1 = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 5),
      new THREE.MeshBasicMaterial({ map: cityTex, transparent: true, depthWrite: false })
    )
    city1.position.set(-2, 1.6, -9.5)
    this.scene.add(city1)
    // 左侧一排
    const city2 = city1.clone()
    city2.rotation.y = Math.PI / 2
    city2.position.set(-9.5, 1.6, -2)
    this.scene.add(city2)

    // 早星（黄昏刚出来的几颗大星）
    const starCv = document.createElement('canvas')
    starCv.width = starCv.height = 64
    const stx = starCv.getContext('2d')
    const stg = stx.createRadialGradient(32, 32, 2, 32, 32, 32)
    stg.addColorStop(0, 'rgba(255,246,220,1)')
    stg.addColorStop(0.3, 'rgba(255,232,180,0.7)')
    stg.addColorStop(1, 'rgba(255,220,160,0)')
    stx.fillStyle = stg; stx.fillRect(0, 0, 64, 64)
    const starTex = new THREE.CanvasTexture(starCv)
    starTex.colorSpace = THREE.SRGBColorSpace
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.SpriteMaterial({ map: starTex, transparent: true, depthWrite: false })
      const sp = new THREE.Sprite(mat)
      const sc = 0.25 + Math.random() * 0.5
      sp.scale.set(sc, sc, 1)
      sp.position.set(-16 + Math.random() * 28, 5.5 + Math.random() * 5, -14 + Math.random() * 10)
      sp.userData = { ph: Math.random() * 6.28 }
      this.scene.add(sp)
      this.starSprites.push(sp)
    }
  }
  placeFurniture(id) {
    if (this.placedFurniture.has(id) || !this.furnitureGroup) return
    this.placedFurniture.add(id)
    const G = this.furnitureGroup
    const add = (mesh) => { mesh.castShadow = true; G.add(mesh); return mesh }

    if (id === 'floor_lamp') {
      const pole = add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.2, 10), this.mat(C.cream)))
      pole.position.set(2.7, 0.6, 0.7)
      const shade = add(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.34, 16), this.mat(C.gold, { emissive: C.glowWarm, emissiveIntensity: 0.25 })))
      shade.position.set(2.7, 1.4, 0.7)
    } else if (id === 'beanbag') {
      const bag = add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), this.mat(C.lavender, { tex: Tex.soft(C.lavender) })))
      bag.scale.set(1.2, 0.72, 1.15); bag.position.set(0.85, 0.28, 1.5)
    } else if (id === 'tea_table') {
      const top = add(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 16), this.mat('#FFFFFF', { tex: Tex.wood() })))
      top.position.set(-2.3, 0.46, 1.5)
      for (const a of [0, 2.09, 4.19]) {
        const leg = add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.46, 8), this.mat(C.woodDark)))
        leg.position.set(-2.3 + Math.cos(a) * 0.22, 0.23, 1.5 + Math.sin(a) * 0.22)
      }
    } else if (id === 'painting') {
      const fr = add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.66, 0.06), this.mat(C.gold)))
      fr.position.set(-0.85, 2.25, -2.92)
      const inner = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.56), this.mat(C.mist, { tex: Tex.soft(C.mist) }))
      inner.position.set(-0.85, 2.25, -2.885); G.add(inner)
    } else if (id === 'vase') {
      const v = add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.26, 14), this.mat(C.mist, { tex: Tex.soft(C.mist) })))
      v.position.set(-0.62, 0.66, 0.62)
      for (const [dx, dz, col] of [[0, 0, C.bowPink], [0.06, 0.04, C.gold], [-0.05, 0.05, '#FFFFFF']]) {
        const fl = add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), this.mat(col)))
        fl.position.set(-0.62 + dx, 0.86, 0.62 + dz)
      }
    } else if (id === 'cloud_pillow') {
      const p = add(new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), this.mat('#FFFFFF', { tex: Tex.soft('#FFFFFF') })))
      p.scale.set(1.3, 0.62, 1.1); p.position.set(0.78, 0.72, -1.55)
    } else if (id === 'music_box') {
      const b = add(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.2), this.mat('#FFFFFF', { tex: Tex.wood() })))
      b.position.set(0.02, 0.63, 0.95)
      const st = add(new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), this.mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.3 })))
      st.position.set(0.02, 0.77, 0.95)
    } else if (id === 'star_rug') {
      const rug = new THREE.Mesh(
        new THREE.CircleGeometry(0.62, 28),
        this.mat(C.lavender, { tex: Tex.soft(C.lavender), side: THREE.DoubleSide })
      )
      rug.rotation.x = -Math.PI / 2
      rug.position.set(0.5, 0.012, 0.9)
      rug.receiveShadow = true
      G.add(rug)
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), this.mat(C.gold))
      star.scale.set(1, 0.12, 1)
      star.position.set(0.5, 0.03, 0.9)
      G.add(star)
    }
  }

  // === 换装 / 换肤 ===
  equipSkin(id) {
    // 皮肤系统已下架：棉棉永远是白色
    this.skin = 'cream'
    if (!this.sheepSprite) return
    this.sheepSprite.material.color.set('#FFFFFF')
  }

  equipOutfit(id) {
    this.outfit = id || null
    if (!this.outfitGroup) return
    while (this.outfitGroup.children.length) this.outfitGroup.remove(this.outfitGroup.children[0])
    if (!id) return
    if (id === 'bow') {
      const b = this.addBow(this.outfitGroup, -0.02, 0.2, 0.08, 0.75)
      b.rotation.z = 0.2
    } else if (id === 'nightcap') {
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.27, 12), this.mat(C.lavender, { tex: Tex.soft(C.lavender) }))
      cap.position.set(0.06, 0.26, 0.06); cap.rotation.z = -0.42
      this.outfitGroup.add(cap)
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), this.mat('#FFFFFF'))
      pom.position.set(0.18, 0.36, 0.06); this.outfitGroup.add(pom)
    } else if (id === 'scarf') {
      const sc = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.045, 10, 18), this.mat(C.mint, { tex: Tex.soft(C.mint) }))
      sc.position.set(-0.02, 0.02, 0.06)
      sc.rotation.x = Math.PI / 2.6
      this.outfitGroup.add(sc)
    } else if (id === 'flower_crown') {
      const cols = [C.bowPink, C.gold, '#FFFFFF', C.bowPink, C.gold]
      for (let i = 0; i < 5; i++) {
        const a = Math.PI * (0.1 + i * 0.2)
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), this.mat(cols[i]))
        fl.position.set(0.05 + Math.cos(a) * 0.15, 0.16 + Math.sin(a) * 0.06, 0.07)
        this.outfitGroup.add(fl)
      }
    } else if (id === 'halo') {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.026, 10, 22),
        this.mat(C.gold, { emissive: C.gold, emissiveIntensity: 0.55 })
      )
      halo.position.set(0.05, 0.34, 0.05)
      halo.rotation.x = Math.PI / 2.1
      this.outfitGroup.add(halo)
    }
  }

  // 睡颜反馈：通关成绩决定棉棉睡得多香
  setRestQuality(falls) {
    this.restQuality = falls === 0 ? 'perfect' : (falls > 3 ? 'restless' : 'normal')
    if (this.restQuality === 'perfect' && this.sheepSprite && this.sheepTex?.sleep) {
      this.sheepSprite.material.map = this.sheepTex.sleep
      this.sheepSprite.material.needsUpdate = true
    }
  }

  applyInventory(game) {
    for (const id of game.inventory.furniture) this.placeFurniture(id)
    if (this.sheepSprite) {
      this.equipSkin(game.equipped?.skin)
      this.equipOutfit(game.equipped?.outfit)
    }
  }

  addSouvenir(name) {
    const pos = this.souvenirSlots.shift()
    if (!pos) return
    let mesh
    if (name === '月光瓶') {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.2, 12), this.mat(C.mist, { tex: Tex.soft(C.mist) }))
    } else if (name === '星砂') {
      mesh = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 12), this.mat(C.gold))
    } else {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.18, 8), this.mat(C.mint))
    }
    mesh.position.copy(pos)
    mesh.position.y += 0.1
    mesh.castShadow = true
    this.scene.add(mesh)
    this.souvenirsOnShelf.push(mesh)
  }

  // === 交互 ===
  onPointer(clientX, clientY, rect) {
    const x = ((clientX - rect.left) / rect.width) * 2 - 1
    const y = -((clientY - rect.top) / rect.height) * 2 + 1
    this.pointer.set(x, y)
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const hits = this.raycaster.intersectObjects(this.interactives, true)
    for (const hit of hits) {
      let o = hit.object
      while (o && !o.userData.key) o = o.parent
      if (!o) continue
      const key = o.userData.key
      if (key === 'musicbox') {
        if (this.g.audio.musicBoxTune) this.g.audio.musicBoxTune()
        this.spawnParticles(hit.point)
        return null
      }
      if (key === 'bed' || key === 'sheep') {
        if (this.requiredDone()) return 'bed_click'
        continue
      }
      if (this.done[key]) continue
      return this.trigger(key, hit.point)
    }
    // 就近吸附兜底
    const cssX = clientX - rect.left, cssY = clientY - rect.top
    const snapR = Math.max(46, rect.width * 0.052)
    let best = null, bestD = Infinity
    for (const [key, wp] of Object.entries(this.itemWorldPos)) {
      if (key === 'bed' || this.done[key]) continue
      const v = wp.clone().project(this.camera)
      const sx = (v.x + 1) / 2 * rect.width, sy = (1 - v.y) / 2 * rect.height
      const d = Math.hypot(cssX - sx, cssY - sy)
      if (d < snapR && d < bestD) { bestD = d; best = key }
    }
    if (best) return this.trigger(best, this.itemWorldPos[best])
    if (this.requiredDone()) {
      const v = this.itemWorldPos.bed.clone().project(this.camera)
      const sx = (v.x + 1) / 2 * rect.width, sy = (1 - v.y) / 2 * rect.height
      if (Math.hypot(cssX - sx, cssY - sy) < snapR * 1.7) return 'bed_click'
    }
    return null
  }

  trigger(key, point) {
    this.done[key] = true
    if (key === 'chime') { this.g.flags.windChime = true; this.chimeSwing = 1; this.g.audio.chime() }
    else if (key === 'lamp') { this.g.flags.starLamp = true; this.g.audio.ding() }
    else this.g.audio.pluck()
    this.spawnParticles(point)
    if (this.requiredDone()) { this.g.audio.sparkle(); return 'hint_bed' }
    return 'hint_progress'
  }

  spawnParticles(pos) {
    const n = 14
    const geo = new THREE.BufferGeometry()
    const arr = new Float32Array(n * 3)
    const vel = []
    for (let i = 0; i < n; i++) {
      arr[i * 3] = pos.x; arr[i * 3 + 1] = pos.y; arr[i * 3 + 2] = pos.z
      vel.push({ x: (Math.random() - 0.5) * 0.03, y: Math.random() * 0.04 + 0.02, z: (Math.random() - 0.5) * 0.03 })
    }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: C.bowPink, size: 0.075, transparent: true }))
    this.scene.add(pts)
    this.particles.push({ pts, vel, life: 1 })
  }

  projectItems(view) {
    const out = {}
    for (const [key, wp] of Object.entries(this.itemWorldPos)) {
      const v = wp.clone().project(this.camera)
      const px = (v.x + 1) / 2 * this.canvas.width
      const py = (1 - v.y) / 2 * this.canvas.height
      out[key] = { x: (px - view.ox) / view.s, y: (py - view.oy) / view.s }
    }
    return out
  }

  setMorning(v) {
    this.morning = v
    if (v) {
      this.scene.background = this.skyDawn || this.skyDusk
      this.ambient.intensity = 1.05
      this.lampLight.intensity = 0.25
      if (this.sunSprite) this.sunSprite.position.set(-10, 9, -13)
    }
  }

  setSize(w, h) {
    this.renderer.setSize(w, h, false)
    const aspect = w / h
    const halfH = Math.max(3.9, 4.5 / aspect)
    this.camera.left = -halfH * aspect; this.camera.right = halfH * aspect
    this.camera.top = halfH; this.camera.bottom = -halfH
    this.camera.updateProjectionMatrix()
  }

  update(dt) {
    this.t += dt
    for (const k of Object.keys(this.done)) {
      if (this.done[k]) this.anim[k] = Math.min(1, this.anim[k] + dt * 1.6)
    }
    // 窗帘拉拢
    if (this.done.curtain && this.curtains.length === 2) {
      const e = 1 - Math.pow(1 - this.anim.curtain, 3)
      this.curtains[0].position.x = -2.42 + e * 0.55
      this.curtains[1].position.x = -0.78 - e * 0.55
      for (const c of this.curtains) c.scale.x = 1 + e * 0.5
    }
    // 杯子挪到床边
    if (this.done.cup && this.cupMesh) {
      const e = 1 - Math.pow(1 - this.anim.cup, 3)
      this.cupMesh.position.x = -0.3 + e * 0.42
    }
    // 毯子盖上
    if (this.done.blanket && this.blanketMesh) {
      this.blanketMesh.visible = true
      const e = 1 - Math.pow(1 - this.anim.blanket, 3)
      this.blanketMesh.scale.set(0.65 + 0.35 * e, 1, 0.7 + 0.3 * e)
    }
    // 台灯亮起
    if (this.lampShade) {
      const flick = 0.15 + Math.sin(this.t * 2.6) * 0.04
      this.lampShade.material.emissiveIntensity = this.done.lamp ? flick + 0.35 : flick
      this.lampLight.intensity = this.done.lamp ? 1.25 : 0.55
    }
    // 云朵挂饰摆动
    if (this.chimeGroup) {
      if (this.chimeSwing > 0) this.chimeSwing = Math.max(0, this.chimeSwing - dt * 0.5)
      const base = Math.sin(this.t * 0.8) * 0.03
      this.chimeGroup.rotation.z = base + Math.sin(this.t * 5) * this.chimeSwing * 0.16
    }
    // 棉棉呼吸 + 熟睡切换
    if (this.sheepSprite) {
      this.setSheepSleeping(this.done.blanket)
      const b = 1 + Math.sin(this.t * 2.1) * 0.016
      const tex = this.sheepSprite.material.map
      const h = this.sheepBaseH
      const w = h * (tex.image.width / tex.image.height)
      this.sheepSprite.scale.set(w * b, h * b, 1)
      // 完美通关：幸福小星星偶尔飘出
      if (this.morning && this.restQuality === 'perfect' && Math.random() < dt * 0.4) {
        const sp = this.sheepSprite.position
        this.spawnParticles(new THREE.Vector3(sp.x + (Math.random()-0.5)*0.4, sp.y + 0.5, sp.z + 0.1))
      }
    }
    // 粒子
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.life -= dt * 0.7
      const a = p.pts.geometry.attributes.position.array
      for (let j = 0; j < p.vel.length; j++) {
        a[j * 3] += p.vel[j].x; a[j * 3 + 1] += p.vel[j].y; a[j * 3 + 2] += p.vel[j].z
        p.vel[j].y -= 0.001
      }
      p.pts.geometry.attributes.position.needsUpdate = true
      p.pts.material.opacity = Math.max(0, p.life)
      if (p.life <= 0) {
        this.scene.remove(p.pts); p.pts.geometry.dispose(); p.pts.material.dispose()
        this.particles.splice(i, 1)
      }
    }
    // 背景云朵缓慢漂移
    for (const c of this.cloudSprites) {
      c.position.x = c.userData.baseX + Math.sin(this.t * c.userData.speed + c.userData.ph) * 0.8
      c.position.y = c.userData.baseY + Math.sin(this.t * c.userData.speed * 1.4 + c.userData.ph * 2) * 0.22
    }
    // 早星闪烁
    for (const s of this.starSprites) {
      s.material.opacity = this.morning ? 0.15 : 0.5 + 0.45 * Math.sin(this.t * 1.6 + s.userData.ph)
    }
    // 太阳呼吸
    if (this.sunSprite) {
      const p2 = 1 + Math.sin(this.t * 0.8) * 0.03
      this.sunSprite.scale.set(7 * p2, 7 * p2, 1)
    }
  }

  render() { this.renderer.render(this.scene, this.camera) }

  reset() {
    this.done = { chime: false, curtain: false, lamp: false, cup: false, blanket: false }
    this.anim = { chime: 0, curtain: 0, lamp: 0, cup: 0, blanket: 0 }
    this.morning = false; this.t = 0; this.chimeSwing = 0
    if (this.blanketMesh) { this.blanketMesh.visible = false; this.blanketMesh.scale.set(1, 1, 1) }
    if (this.curtains.length === 2) {
      this.curtains[0].position.x = -2.42; this.curtains[1].position.x = -0.78
      for (const c of this.curtains) c.scale.x = 1
    }
    if (this.cupMesh) this.cupMesh.position.x = -0.3
    this.scene.background = this.skyDusk || this.scene.background
    this.ambient.intensity = 0.92
    this.lampLight.intensity = 0.55
    if (this.sunSprite) this.sunSprite.position.set(-13, 6.5, -13)
    for (const p of this.particles) { this.scene.remove(p.pts); p.pts.geometry.dispose(); p.pts.material.dispose() }
    this.particles = []
  }

  dispose() { this.renderer.dispose() }
}
