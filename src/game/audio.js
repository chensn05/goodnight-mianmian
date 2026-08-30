// Web Audio 全合成音频：卧室八音盒 / 梦境长音+风声 / 音效
export function createAudio() {
  let ac = null
  let master, musicBus, sfxBus, ambientBus, windGain, windSrc
  let muted = false
  let mode = 'none'
  let timer = null
  let step = 0
  let chordIdx = 0
  let cricketTimer = null
  let ambientType = 'none'
  let rainSrc = null, rainGain = null

  const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5, E6: 1318.5, G6: 1568.0 }

  // 卧室八音盒：摇篮曲感的分解
  const lullaby = ['C5', null, 'E5', null, 'G5', null, 'E5', null, 'A4', null, 'C5', null, 'E5', null, 'C5', null, 'F4', null, 'A4', null, 'C5', null, 'A4', null, 'G4', null, 'B4', null, 'D5', null, 'G4', null]
  // 梦境：五声音阶随机星光
  const dreamScale = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'E6']
  const dreamChords = [
    ['C4', 'E4', 'G4', 'B4'],
    ['A3', 'C4', 'E4', 'G4'],
    ['F3', 'A3', 'C4', 'E4'],
    ['G3', 'B3', 'D4', 'G4'],
  ]
  const FREQ_FIX = { A3: 220.0, F3: 174.61, G3: 196.0 }

  function freq(name) {
    return FREQ_FIX[name] || N[name] || 440
  }

  function ensure() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext
      ac = new AC()
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.85; master.connect(ac.destination)
      musicBus = ac.createGain(); musicBus.gain.value = 0.5; musicBus.connect(master)
      sfxBus = ac.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master)
      ambientBus = ac.createGain(); ambientBus.gain.value = 0.6; ambientBus.connect(master)
      // 状态恢复时自动重试 resume（移动端常中断）
      ac.addEventListener('statechange', () => {
        if (ac.state === 'interrupted' || ac.state === 'suspended') {
          ac.resume().catch(() => {})
        }
      })
    }
    if (ac.state === 'suspended' || ac.state === 'interrupted') ac.resume().catch(() => {})
    // 如果之前设置了环境音但 ac 还没建，现在补上
    if (ambientType !== 'none') {
      const t = ambientType
      ambientType = 'none'
      setAmbient(t)
    }
  }

  function tone(f, t0, dur, type, vol, bus, attack = 0.01) {
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = type
    o.frequency.value = f
    g.gain.setValueAtTime(0, t0)
    g.gain.linearRampToValueAtTime(vol, t0 + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    o.connect(g); g.connect(bus)
    o.start(t0); o.stop(t0 + dur + 0.05)
  }

  function musicBox(f, t0) {
    tone(f, t0, 1.4, 'triangle', 0.22, musicBus)
    tone(f * 2, t0, 0.8, 'sine', 0.06, musicBus)
  }

  function pad(freqs, t0, dur) {
    for (const f of freqs) {
      tone(f, t0, dur, 'sine', 0.05, musicBus, dur * 0.3)
      tone(f * 2.003, t0, dur, 'sine', 0.02, musicBus, dur * 0.35)
    }
  }

  function startWind() {
    stopWind()
    const len = ac.sampleRate * 2
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    windSrc = ac.createBufferSource()
    windSrc.buffer = buf; windSrc.loop = true
    const bp = ac.createBiquadFilter()
    bp.type = 'bandpass'; bp.frequency.value = 480; bp.Q.value = 0.6
    windGain = ac.createGain(); windGain.gain.value = 0.0
    windSrc.connect(bp); bp.connect(windGain); windGain.connect(musicBus)
    windSrc.start()
    windGain.gain.linearRampToValueAtTime(0.05, ac.currentTime + 2)
    // 风的呼吸
    const lfo = ac.createOscillator()
    const lfoG = ac.createGain()
    lfo.frequency.value = 0.13
    lfoG.gain.value = 0.028
    lfo.connect(lfoG); lfoG.connect(windGain.gain)
    lfo.start()
    windSrc._lfo = lfo
  }

  // ===== 环境音层 =====
  // 夜间虫鸣：每 1-2s 一组短促啷啾
  function startCrickets() {
    stopCrickets()
    cricketTimer = setInterval(() => {
      if (!ac || muted) return
      const t0 = ac.currentTime + 0.05
      const chirps = 2 + Math.floor(Math.random() * 3)
      const base = 3900 + Math.random() * 500
      for (let i = 0; i < chirps; i++) {
        tone(base, t0 + i * 0.1, 0.06, 'sine', 0.016, ambientBus)
      }
    }, 1300 + Math.random() * 500)
  }
  function stopCrickets() {
    if (cricketTimer) { clearInterval(cricketTimer); cricketTimer = null }
  }

  // 雨声：高通过滤的密噪声
  function startRain() {
    stopRain()
    const len = ac.sampleRate * 2
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    rainSrc = ac.createBufferSource(); rainSrc.buffer = buf; rainSrc.loop = true
    const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1200
    rainGain = ac.createGain(); rainGain.gain.value = 0
    rainSrc.connect(hp); hp.connect(rainGain); rainGain.connect(ambientBus)
    rainSrc.start()
    rainGain.gain.linearRampToValueAtTime(0.04, ac.currentTime + 1.5)
  }
  function stopRain() {
    if (rainSrc) {
      try { rainGain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.4); const rs = rainSrc; setTimeout(() => rs.stop(), 600) } catch (e) {}
      rainSrc = null
    }
  }

  // type: 'night' | 'rain' | 'snow' | 'none'
  function setAmbient(type) {
    if (ambientType === type) return
    ambientType = type
    if (!ac) return
    stopCrickets(); stopRain()
    if (type === 'night') startCrickets()
    else if (type === 'rain') startRain()
    // snow / none：只停掉，风由 dream 模式管
  }

  function stopWind() {
    if (windSrc) {
      try {
        windGain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.5)
        const ws = windSrc
        setTimeout(() => { try { ws.stop(); ws._lfo && ws._lfo.stop() } catch (e) {} }, 700)
      } catch (e) {}
      windSrc = null
    }
  }

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null }
  }

  function setMode(m) {
    ensure()
    if (mode === m) return
    mode = m
    step = 0
    chordIdx = 0
    stopTimer()
    if (m === 'none') { stopWind(); return }
    if (m === 'bedroom') {
      stopWind()
      musicBus.gain.linearRampToValueAtTime(0.5, ac.currentTime + 0.8)
      timer = setInterval(() => {
        if (!ac || muted) return
        const note = lullaby[step % lullaby.length]
        if (note) musicBox(freq(note), ac.currentTime + 0.02)
        if (step % 32 === 0) pad([freq('C4'), freq('E4'), freq('G4')], ac.currentTime, 9)
        step++
      }, 260)
    } else if (m === 'dream') {
      musicBus.gain.linearRampToValueAtTime(0.55, ac.currentTime + 1.2)
      startWind()
      timer = setInterval(() => {
        if (!ac || muted) return
        if (step % 16 === 0) {
          const ch = dreamChords[chordIdx % dreamChords.length]
          pad(ch.map(freq), ac.currentTime + 0.03, 7)
          chordIdx++
        }
        // 随机星光音
        if (Math.random() < 0.62) {
          const n = dreamScale[Math.floor(Math.random() * dreamScale.length)]
          tone(freq(n), ac.currentTime + 0.02 + Math.random() * 0.1, 1.8, 'sine', 0.07, musicBus)
        }
        step++
      }, 200)
    }
  }

  // ===== SFX =====
  function pluck() { ensure(); const t = ac.currentTime; tone(660, t, 0.35, 'triangle', 0.18, sfxBus); tone(990, t + 0.05, 0.3, 'sine', 0.1, sfxBus) }
  function chime() {
    ensure(); const t = ac.currentTime
    const notes = [1568, 2093, 2637, 3136]
    notes.forEach((f, i) => tone(f * (1 + Math.random() * 0.01), t + i * 0.14, 2.2, 'sine', 0.07, sfxBus))
  }
  function ding() { ensure(); const t = ac.currentTime; tone(1760, t, 0.5, 'sine', 0.14, sfxBus); tone(2637, t + 0.04, 0.45, 'sine', 0.07, sfxBus) }
  function whoosh() {
    ensure()
    const t = ac.currentTime
    const len = ac.sampleRate * 0.35
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
    const src = ac.createBufferSource(); src.buffer = buf
    const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2
    bp.frequency.setValueAtTime(600, t); bp.frequency.exponentialRampToValueAtTime(2400, t + 0.3)
    const g = ac.createGain(); g.gain.value = 0.22
    src.connect(bp); bp.connect(g); g.connect(sfxBus)
    src.start(t)
  }
  function thud() { ensure(); const t = ac.currentTime; tone(120, t, 0.3, 'sine', 0.22, sfxBus); tone(90, t + 0.05, 0.3, 'sine', 0.15, sfxBus) }
  function sparkle() {
    ensure(); const t = ac.currentTime
    for (let i = 0; i < 7; i++) {
      tone(1200 + i * 260, t + i * 0.09, 0.6, 'sine', 0.06, sfxBus)
    }
  }
  function dawn() {
    ensure(); const t = ac.currentTime
    const seq = [523.25, 587.33, 783.99, 1046.5]
    seq.forEach((f, i) => { tone(f, t + i * 0.22, 1.6, 'triangle', 0.1, sfxBus) })
  }

  // 音乐盒小曲：点开床边的音乐盒
  function musicBoxTune() {
    ensure()
    const t0 = ac.currentTime + 0.05
    const seq = ['E5','G5','C6',null,'G5','E5','A5','G5','E5',null,'D5','C5']
    seq.forEach((n, i) => {
      if (!n) return
      musicBox(freq(n), t0 + i * 0.3)
    })
  }

  return {
    ensure,
    setMode,
    pluck, chime, ding, whoosh, thud, sparkle, dawn, musicBoxTune,
    toggleMute() { muted = !muted; ensure(); master.gain.value = muted ? 0 : 0.85; return muted },
    setAmbient,
    get muted() { return muted },
  }
}
