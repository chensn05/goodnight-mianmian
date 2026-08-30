# 晚安，棉棉 🌙

> 身体是圈养的，灵魂是野生的。

一个治愈系网页小游戏。白天，帮被领养的小羊棉棉完成睡前仪式；夜晚，它的灵魂化作羚羊风风，在草原星空下奔跑摘星。

![cover](cover.png)

## ✨ 玩法

**🏠 睡前仪式（3D 卧室）**
点一点房间里的小东西——拉窗帘、挪水杯、盖毯子、摇风铃、点亮星星灯，然后送棉棉入睡。

**🌌 梦境关卡（2D 平台跳跃）**
风风在云朵与浮岛间奔跑。灵魂线牵着它——牵挂绷满就会被拽回，记得回望一眼。可二段跳，支持可变跳跃高度。

**⭐ 收集与装扮**
通关摘星 → 画星座挂进卧室 → 星星换家具/服饰/道具 → 房间越来越温馨。

## 🎮 内容

- **20 个手工关卡**（云间小径 → 自由之上）+ **无尽星河**模式
- 天气系统：夜雨 / 落雪 / 极光 / 破晓
- 成就系统（14 个）、星座绘制与图鉴、每日首次双倍
- 全 Web Audio 合成音效与环境音（虫鸣 / 雨声 / 风）

## 🛠 技术栈

- Vue 3 + Vite 5
- Three.js（卧室 3D）
- Canvas 2D（梦境关卡）
- Web Audio API（全合成音频）
- AI 生成美术素材（GPT Image 2 / Nano Banana）

## 🚀 本地运行

```bash
npm install
npm run dev      # 开发预览
npm run build    # 构建到 dist/
```

构建产物是纯静态文件，可部署到任意静态托管（GitHub Pages / Vercel / Netlify 等）。

## 📁 项目结构

```
src/
  game/
    main.js          # 主循环 + 状态机
    bedroom3d.js     # 3D 卧室（Three.js）
    dream.js         # 梦境关卡（Canvas 2D 平台跳跃）
    constellation.js # 星座绘制 + 分享卡
    store.js         # 小卖部（家具/服饰/道具）
    achievements.js  # 成就系统
    audio.js         # Web Audio 全合成音频
    draw.js          # 手绘角色/图形工具
    assets/          # AI 生成素材（精灵图/背景/icon）
```

## 📄 License

MIT © [chensn05](https://github.com/chensn05)
