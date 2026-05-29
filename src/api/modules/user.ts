import { http } from '@api/request'
import type { LoginResult, WxLoginParams, PhoneLoginParams, UserInfo } from '@api/types/response'

/** 微信登录 —— 用 code 换取 token */
export function loginByWxcode(params: WxLoginParams): Promise<LoginResult> {
  return http.post<LoginResult>('/auth/login/wxcode', params, { loading: true })
}

/** 手机号登录 */
export function loginByPhone(params: PhoneLoginParams): Promise<LoginResult> {
  return http.post<LoginResult>('/auth/login/phone', params, { loading: true })
}

/** 刷新 token */
export function refreshToken(): Promise<LoginResult> {
  return http.post<LoginResult>('/auth/refresh')
}

/** 获取用户信息 */
export function getUserInfo(): Promise<UserInfo> {
  return http.get<UserInfo>('/user/info')
}

/** 更新用户信息 */
export function updateUserInfo(data: Partial<UserInfo>): Promise<UserInfo> {
  return http.put<UserInfo>('/user/info', data)
}
