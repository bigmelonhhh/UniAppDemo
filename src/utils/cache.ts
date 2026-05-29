/** 带过期时间的缓存 */
export function setCache<T>(key: string, data: T, ttlMs = 30 * 60 * 1000): void {
  const payload = {
    data,
    expireAt: Date.now() + ttlMs,
  }
  uni.setStorageSync(key, JSON.stringify(payload))
}

/** 读取缓存，过期返回 null */
export function getCache<T>(key: string): T | null {
  const raw = uni.getStorageSync(key) as string
  if (!raw) return null
  try {
    const payload = JSON.parse(raw) as { data: T; expireAt: number }
    if (Date.now() > payload.expireAt) {
      uni.removeStorageSync(key)
      return null
    }
    return payload.data
  } catch {
    return null
  }
}

/** 清除指定缓存 */
export function removeCache(key: string): void {
  uni.removeStorageSync(key)
}

/** 清除所有缓存 */
export function clearCache(): void {
  uni.clearStorageSync()
}
