# UniApp Framework

基于 **UniApp + Vue 3 + TypeScript + Wot UI v2** 的多端小程序开发框架。

## 技术栈

| 分类      | 选型                                   |
| --------- | -------------------------------------- |
| 框架      | uni-app 3.x (Vue 3 + Composition API)  |
| 构建      | Vite 5                                 |
| 语言      | TypeScript 5                           |
| UI 组件库 | [@wot-ui/ui](https://wot-ui.cn) v2     |
| 状态管理  | Pinia 2 (持久化)                       |
| 样式      | Sass + CSS 变量主题系统                |
| 工程化    | ESLint + Prettier + Commitlint + Husky |

## 目录结构

```
src/
├── api/                    # 网络层
│   ├── request.ts          #   统一请求封装（拦截器/token/loading/错误码）
│   ├── modules/            #   业务接口模块
│   └── types/              #   接口类型定义
├── components/             # 组件
│   ├── common/             #   通用组件
│   └── business/           #   业务组件
├── composables/            # Composition API Hooks
├── config/                 # 应用配置（环境/常量/错误码）
├── pages/                  # 主包页面（入口页 + TabBar 页）
├── pages-sub/              # 分包（按业务域拆分）
├── store/                  # Pinia 状态管理
├── styles/                 # 全局样式与变量
├── static/                 # 静态资源
└── utils/                  # 工具函数（auth/cache/login/validator）
```

## 快速开始

```bash
# 安装依赖
npm install

# 微信小程序开发
npm run dev:mp-weixin

# 支付宝小程序开发
npm run dev:mp-alipay

# H5 开发
npm run dev:h5

# 微信小程序构建
npm run build:mp-weixin
```

## 核心特性

- **请求层封装** — 统一拦截器，自动注入 token、loading 队列、业务错误码映射、token 过期自动重登录
- **登录鉴权** — 微信静默登录流程，token 存取/过期检测/自动刷新
- **状态持久化** — Pinia + `pinia-plugin-persist-uni`，user store 自动同步到本地存储
- **分包架构** — 主包 < 2MB，订单/设置独立分包，首页预加载高频分包
- **Wot UI 主题定制** — 通过 CSS 变量覆盖 v2 Design Token 语义化色彩体系
- **平台适配** — 条件编译 (`#ifdef`) + JS 侧 `platform.ts` 运行时判断
- **工程规范** — ESLint + Prettier 自动格式化，Commitlint 提交信息校验，Husky 提交前检查

## 构建

```bash
# 微信小程序
npm run build:mp-weixin   # 产物: dist/build/mp-weixin
```

用微信开发者工具导入 `dist/build/mp-weixin` 目录即可预览。
