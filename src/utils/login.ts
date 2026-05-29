import { getToken, clearToken, setToken } from '@utils/auth'
import { loginByWxcode } from '@api/modules/user'

/** 触发微信登录流程 */
export async function doLogin(): Promise<string> {
  const { code } = await uni.login()
  const result = await loginByWxcode({ code })
  setToken(result.token, result.expiresIn)
  return result.token
}

/** 登出 */
export function doLogout(): void {
  clearToken()
  uni.clearStorageSync()
  uni.reLaunch({ url: '/pages/index/index' })
}

/** 检查登录态，未登录则自动登录 */
export async function checkLogin(): Promise<boolean> {
  const token = getToken()
  if (!token) {
    try {
      await doLogin()
      return true
    } catch {
      return false
    }
  }
  return true
}
