/** 是否为微信小程序环境 */
export const isWeixinMP = process.env.UNI_PLATFORM === 'mp-weixin'

/** 是否为支付宝小程序 */
export const isAlipayMP = process.env.UNI_PLATFORM === 'mp-alipay'

/** 是否为 H5 */
export const isH5 = process.env.UNI_PLATFORM === 'h5'

/** 是否为小程序环境（任一） */
export const isMiniProgram = isWeixinMP || isAlipayMP

/**
 * 平台条件执行 —— 用于 JS 侧替代条件编译
 * 例: runPlatform({ mpWeixin: () => doA(), h5: () => doB() })
 */
export function runPlatform<T>(handlers: {
  mpWeixin?: () => T
  mpAlipay?: () => T
  h5?: () => T
  default?: () => T
}): T | undefined {
  if (isWeixinMP && handlers.mpWeixin) return handlers.mpWeixin()
  if (isAlipayMP && handlers.mpAlipay) return handlers.mpAlipay()
  if (isH5 && handlers.h5) return handlers.h5()
  return handlers.default?.()
}
