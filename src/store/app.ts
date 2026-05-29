import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  /** 应用是否已初始化 */
  const ready = ref(false)

  /** 系统信息 */
  const systemInfo = ref<UniNamespace.GetSystemInfoResult | null>(null)

  /** 应用初始化 */
  function init(): void {
    systemInfo.value = uni.getSystemInfoSync()
    ready.value = true
  }

  return { ready, systemInfo, init }
})
