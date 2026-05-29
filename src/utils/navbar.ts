// #ifdef MP-WEIXIN
export {}

function getMenuButtonInfo(): UniNamespace.GetMenuButtonBoundingClientRectRes {
  const rect = uni.getMenuButtonBoundingClientRect()
  return rect
}

/** 导航栏高度 = 胶囊底部 + 胶囊与状态栏间距 */
export function getNavBarHeight(): number {
  const menuButton = getMenuButtonInfo()
  const { top, bottom } = menuButton
  // 状态栏高度近似 = 胶囊 top - (胶囊 bottom - 胶囊 top) / 2
  const statusBarHeight = top - (bottom - top) / 2
  return bottom + (statusBarHeight - top)
}
// #endif
