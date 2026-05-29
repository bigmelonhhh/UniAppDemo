import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getToken, setToken, clearToken } from '@utils/auth'
import type { UserInfo } from '@api/types/response'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken())
  const userInfo = ref<UserInfo | null>(null)

  const isLoggedIn = computed(() => !!token.value)

  /** 保存登录态 */
  function login(t: string, expiresIn: number, info: UserInfo): void {
    token.value = t
    userInfo.value = info
    setToken(t, expiresIn)
  }

  /** 退出登录 */
  function logout(): void {
    token.value = ''
    userInfo.value = null
    clearToken()
  }

  /** 更新用户信息 */
  function updateUserInfo(info: Partial<UserInfo>): void {
    if (userInfo.value) {
      userInfo.value = { ...userInfo.value, ...info }
    }
  }

  return { token, userInfo, isLoggedIn, login, logout, updateUserInfo }
})
