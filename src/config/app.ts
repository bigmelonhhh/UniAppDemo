export interface AppConfig {
  /** API 基础地址 */
  apiBaseUrl: string
  /** 是否调试模式 */
  debug: boolean
  /** 请求超时时间（ms） */
  requestTimeout: number
  /** token 刷新缓冲时间（ms） */
  tokenRefreshBuffer: number
}

const appConfig: AppConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  debug: import.meta.env.VITE_APP_DEBUG === 'true',
  requestTimeout: 15000,
  tokenRefreshBuffer: 5 * 60 * 1000,
}

export default appConfig
