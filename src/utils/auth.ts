import { refreshToken } from '@api/modules/user'

const TOKEN_KEY = 'AUTH_TOKEN'
const EXPIRE_KEY = 'AUTH_EXPIRE_AT'

/** 获取 token */
export function getToken(): string {
  return uni.getStorageSync(TOKEN_KEY) || ''
}

/** 保存 token */
export function setToken(token: string, expiresIn: number): void {
  uni.setStorageSync(TOKEN_KEY, token)
  uni.setStorageSync(EXPIRE_KEY, Date.now() + expiresIn * 1000)
}

/** 清除 token */
export function clearToken(): void {
  uni.removeStorageSync(TOKEN_KEY)
  uni.removeStorageSync(EXPIRE_KEY)
}

/** token 是否已过期 */
export function isTokenExpired(): boolean {
  const expireAt = uni.getStorageSync(EXPIRE_KEY) as number
  if (!expireAt) return true
  return Date.now() > expireAt - 5 * 60 * 1000 // 提前 5 分钟算过期
}

/** 确保 token 有效，过期则刷新 */
export async function ensureValidToken(): Promise<string> {
  const token = getToken()
  if (!token || isTokenExpired()) {
    const result = await refreshToken()
    setToken(result.token, result.expiresIn)
    return result.token
  }
  return token
}
