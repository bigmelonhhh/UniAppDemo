import appConfig from '@config/app'
import { BIZ_CODE, BIZ_CODE_MESSAGE, HTTP_STATUS } from '@config/constants'
import { useUserStore } from '@store/user'
import type { ApiResponse } from '@api/types/response'

interface RequestOptions {
  /** 是否显示 loading */
  loading?: boolean
  /** 是否自动处理错误 */
  autoError?: boolean
  /** 自定义 baseUrl */
  baseUrl?: string
  /** header 扩展 */
  header?: Record<string, string>
}

/** 默认选项 */
const defaultOptions: RequestOptions = {
  loading: true,
  autoError: true,
}

/** 显示 loading */
let loadingCount = 0
function showLoading(): void {
  if (loadingCount === 0) {
    uni.showLoading({ title: '加载中...', mask: true })
  }
  loadingCount++
}

/** 隐藏 loading */
function hideLoading(): void {
  loadingCount--
  if (loadingCount <= 0) {
    loadingCount = 0
    uni.hideLoading()
  }
}

/** 构建请求 URL */
function buildUrl(url: string, baseUrl?: string): string {
  if (url.startsWith('http')) return url
  const base = baseUrl || appConfig.apiBaseUrl
  return `${base}${url}`
}

/** 获取认证 header */
function getAuthHeader(): Record<string, string> {
  const userStore = useUserStore()
  const token = userStore.token
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/** 处理业务错误码 */
function handleBizCode(response: ApiResponse): void {
  const { code, message } = response

  if (code === BIZ_CODE.SUCCESS) return

  // 自定义消息映射优先
  const mappedMsg = BIZ_CODE_MESSAGE[code]
  if (mappedMsg) {
    uni.showToast({ title: mappedMsg, icon: 'none' })
    return
  }

  // token 过期 —— 重新登录
  if (code === BIZ_CODE.TOKEN_EXPIRED || code === BIZ_CODE.TOKEN_INVALID) {
    const userStore = useUserStore()
    userStore.logout()
    uni.reLaunch({ url: '/pages/index/index' })
    return
  }

  // 默认展示后端返回的 message
  if (message) {
    uni.showToast({ title: message, icon: 'none' })
  }
}

/** 核心请求方法 */
export function request<T = unknown>(
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data?: Record<string, unknown>,
  options?: RequestOptions,
): Promise<T> {
  const opts = { ...defaultOptions, ...options }

  if (opts.loading) showLoading()

  return new Promise((resolve, reject) => {
    uni.request({
      url: buildUrl(url, opts.baseUrl),
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
        ...opts.header,
      },
      timeout: appConfig.requestTimeout,
      success: (res) => {
        const statusCode = res.statusCode

        if (statusCode === HTTP_STATUS.SUCCESS || statusCode === HTTP_STATUS.CREATED) {
          const response = res.data as ApiResponse<T>

          if (response.code === BIZ_CODE.SUCCESS) {
            resolve(response.data)
          } else {
            if (opts.autoError) handleBizCode(response)
            reject(response)
          }
        } else if (statusCode === HTTP_STATUS.UNAUTHORIZED) {
          const userStore = useUserStore()
          userStore.logout()
          reject({ code: statusCode, message: '未授权' })
        } else {
          uni.showToast({ title: `网络错误: ${statusCode}`, icon: 'none' })
          reject({ code: statusCode, message: `HTTP ${statusCode}` })
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络连接失败', icon: 'none' })
        reject(err)
      },
      complete: () => {
        if (opts.loading) hideLoading()
      },
    })
  })
}

/** 便捷方法 */
export const http = {
  get<T = unknown>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<T> {
    return request<T>(url, 'GET', data, options)
  },
  post<T = unknown>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<T> {
    return request<T>(url, 'POST', data, options)
  },
  put<T = unknown>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<T> {
    return request<T>(url, 'PUT', data, options)
  },
  del<T = unknown>(
    url: string,
    data?: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<T> {
    return request<T>(url, 'DELETE', data, options)
  },
}
