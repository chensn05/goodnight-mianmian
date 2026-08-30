// 成就系统：条件判定 + 星星奖励
export const ACHIEVEMENTS = [
  { id: 'first_dream', name: '初次入梦', desc: '完成第 1 关', reward: 10, icon: 'star', check: g => g.maxLevel >= 2 },
  { id: 'level5', name: '渐入佳境', desc: '解锁第 5 关', reward: 15, icon: 'flag', check: g => g.maxLevel >= 6 },
  { id: 'level10', name: '十关征服', desc: '解锁第 10 关', reward: 25, icon: 'flag', check: g => g.maxLevel >= 11 },
  { id: 'level20', name: '自由之上', desc: '通关全部 20 关', reward: 60, icon: 'crown', check: g => g.maxLevel >= 21 },
  { id: 'star30', name: '摘星好手', desc: '单关摘星 30+', reward: 15, icon: 'star', check: (g, ctx) => ctx?.stars >= 30 },
  { id: 'nofall', name: '稳健如风', desc: '全程不坠落通关', reward: 20, icon: 'shield', check: (g, ctx) => ctx?.finished && ctx?.falls === 0 },
  { id: 'endless1k', name: '无尽行者', desc: '无尽模式跑 1000m', reward: 25, icon: 'wind', check: g => g.endlessBest >= 1000 },
  { id: 'constel3', name: '星座画家', desc: '画出 3 个星座', reward: 15, icon: 'brush', check: g => g.constellations.length >= 3 },
  { id: 'constel6', name: '星空收藏家', desc: '画出 6 个星座', reward: 30, icon: 'brush', check: g => g.constellations.length >= 6 },
  { id: 'furn8', name: '家具收藏家', desc: '集齐 8 件家具', reward: 20, icon: 'home', check: g => g.inventory.furniture.length >= 8 },
  { id: 'outfit5', name: '换装达人', desc: '集齐 5 件服饰', reward: 20, icon: 'bow', check: g => g.inventory.outfit.length >= 5 },
  { id: 'props5', name: '道具大师', desc: '集齐 5 个道具', reward: 20, icon: 'gem', check: g => g.inventory.props.length >= 5 },
  { id: 'rich100', name: '小富翁', desc: '星星余额破 100', reward: 10, icon: 'gem', check: g => g.stardust >= 100 },
  { id: 'night7', name: '夜夜好梦', desc: '累计 7 夜', reward: 15, icon: 'moon', check: g => g.nights >= 7 },
]

// 检查并解锁新成就，返回新解锁的列表
export function checkAchievements(game, ctx) {
  game.achievements = game.achievements || {}
  const newly = []
  for (const a of ACHIEVEMENTS) {
    if (game.achievements[a.id]) continue
    let ok = false
    try { ok = a.check(game, ctx) } catch (e) { ok = false }
    if (ok) {
      game.achievements[a.id] = { t: Date.now() }
      game.stardust += a.reward
      newly.push(a)
    }
  }
  return newly
}
