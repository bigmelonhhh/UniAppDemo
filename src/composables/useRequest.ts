/** useRequest —— 轻量 hooks 封装，管理请求状态 */
import { ref, type UnwrapRef } from 'vue'

interface UseRequestOptions<T> {
  /** 是否立即请求 */
  immediate?: boolean
  /** 请求成功回调 */
  onSuccess?: (data: T) => void
  /** 请求失败回调 */
  onError?: (error: unknown) => void
}

export function useRequest<T>(fetcher: () => Promise<T>, options: UseRequestOptions<T> = {}) {
  const { immediate = false, onSuccess, onError } = options

  const data = ref<T | null>(null) as { value: T | null }
  const loading = ref(false)
  const error = ref<unknown>(null)

  async function execute(): Promise<T | null> {
    loading.value = true
    error.value = null
    try {
      const result = await fetcher()
      data.value = result as UnwrapRef<T>
      onSuccess?.(result)
      return result
    } catch (e) {
      error.value = e
      onError?.(e)
      return null
    } finally {
      loading.value = false
    }
  }

  if (immediate) execute()

  return { data, loading, error, execute }
}
