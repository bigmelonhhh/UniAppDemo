/** 统一后端响应结构 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

/** 分页响应 */
export interface PaginatedData<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/** 分页请求参数 */
export interface PaginationParams {
  page: number
  pageSize: number
}

/** 用户信息 */
export interface UserInfo {
  id: string
  nickname: string
  avatar: string
  phone: string
}

/** 登录响应 */
export interface LoginResult {
  token: string
  expiresIn: number
  userInfo: UserInfo
}

/** 微信登录参数 */
export interface WxLoginParams {
  code: string
}

/** 手机号登录参数 */
export interface PhoneLoginParams {
  code: string
  phoneCode: string
}
