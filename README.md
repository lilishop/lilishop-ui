<div align="center">
  <img src="./manager/src/assets/logo.png" width="180" alt="Lilishop Logo" />
  <h1>Lilishop(PickMall) 开源商城系统 - Web 前端 (Vue 3)</h1>

  <p>
    <a href="https://github.com/lilishop/lilishop"><img src="https://img.shields.io/github/stars/lilishop/lilishop.svg?style=social&logo=github" alt="GitHub Stars" /></a>
    <a href="https://gitee.com/beijing_hongye_huicheng/lilishop"><img src="https://gitee.com/beijing_hongye_huicheng/lilishop/badge/star.svg?theme=dark" alt="Gitee Stars" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="License" /></a>
    <a href="https://vuejs.org/"><img src="https://img.shields.io/badge/Vue-3.5-brightgreen.svg" alt="Vue 3" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-5-646CFF.svg" alt="Vite 5" /></a>
    <a href="https://element-plus.org/"><img src="https://img.shields.io/badge/Element%20Plus-2.x-409EFF.svg" alt="Element Plus" /></a>
    <a href="https://pinia.vuejs.org/"><img src="https://img.shields.io/badge/Pinia-4.x-yellow.svg" alt="Pinia" /></a>
  </p>

  <p>
    <a href="https://pickmall.cn">🏠 官方网站</a> ·
    <a href="https://bdwx2tfwwt.feishu.cn/wiki/space/7675179368632617952?ccm_open_type=lark_wiki_spaceLink&open_tab_from=wiki_home">📖 产品文档</a> ·
    <a href="#2-在线演示">💻 在线演示</a> ·
    <a href="#4-快速开始quick-start">🚀 快速开始</a> ·
    <a href="#8-社区与支持">💬 微信交流群</a>
  </p>

  <p>
    <b>简体中文</b> | <a href="./README.en.md">English</a>
  </p>
</div>

> ⭐ **如果觉得项目不错，请点击右上角 `Star` 收藏支持！您的 Star 是我们持续开源迭代的最大动力！**

**LILISHOP** 是基于 Spring Boot / Vue 3 / uni-app 开发的开源商城系统，支持 B2B2C 多商户商城、微信小程序商城、H5 商城、APP 商城、直播电商、分销返佣、秒杀活动。

### ✨ 为什么选择 Lilishop
- 🟢 **真 Apache-2.0 协议**：支持免费商用与私有化闭源二开，无版权后顾之忧。
- 🚀 **Vue 3 全新栈**：全面基于 `Vue 3.5 + Vite 5 + Pinia 4 + Vue Router 4 + Element Plus` 构建，告别老旧 Vue 2 / Webpack 架构。
- 🧩 **四端合一生产级闭环**：完整覆盖 **PC 买家端 (`buyer`)**、**商家端 (`seller`)**、**平台运营管理端 (`manager`)** 与 **在线客服端 (`im`)**，支持拖拽式可视化楼层装修与多维数据统计报表。

---

## 1. 项目简介

**Lilishop** 是一款功能完善的 B2B2C 多商户商城系统，采用前后端分离架构，全端代码开源。  
后端基于 **Spring Boot 4**（Java 21）构建，具备高内聚、低耦合的特性，支持分布式部署；前端覆盖 PC、管理后台、H5、小程序和 APP，基于 **Vue 3** 和 **uni-app** 开发。

本仓库（`lilishop-ui`）为 **Web 前端源码仓库**，包含 **PC 商城端、商家后台、平台管理后台、IM 在线客服** 四个独立子工程。

- **官方网站**: <https://pickmall.cn>
- **官方文档**: [产品文档](https://bdwx2tfwwt.feishu.cn/wiki/space/7675179368632617952?ccm_open_type=lark_wiki_spaceLink&open_tab_from=wiki_home)
- **Gitee 仓库**: <https://gitee.com/beijing_hongye_huicheng>
- **GitHub 主仓库**: <https://github.com/lilishop/lilishop>

---

## 2. 在线演示

> **注意**: 演示站手机验证码统一为 `111111`。演示环境部署于 `master` 分支。

| 演示站点 | 访问地址 | 演示账号 |
| :--- | :--- | :--- |
| **平台运营管理端 (`manager`)** | <https://admin-b2b2c.pickmall.cn> | 账号：`admin` / 密码：`123456` |
| **商家店铺管理端 (`seller`)** | <https://store-b2b2c.pickmall.cn> | 账号：`13011111111` / 密码：`111111` |
| **商城 PC 买家端 (`buyer`)** | <https://pc-b2b2c.pickmall.cn> | 可使用手机号验证码 `111111` 登录 |
| **移动端 H5 (`uni-app`)** | <https://m-b2b2c.pickmall.cn> | 可使用手机号验证码 `111111` 登录 |

| 微信小程序 | 移动端 H5（[点击直接访问](https://m-b2b2c.pickmall.cn)） |
| :---: | :---: |
| <img src="https://static.pickmall.cn/images/h5-qrcode.png" width="180" alt="微信小程序体验码" /> | <img src="https://lilishop-wechat.oss-cn-beijing.aliyuncs.com/h5-qrcode.png" width="180" alt="移动端 H5 体验二维码" /> |
| 微信扫码体验小程序 | 手机扫码或访问 <https://m-b2b2c.pickmall.cn> |

---

## 3. 核心特性与技术栈

### 核心特性
- **四端协同**: 涵盖平台管理端、商家管理端、PC 买家商城端、IM 客服端，角色边界清晰，开箱即用。
- **可视化拖拽装修**: 管理端与商家端内置可视化楼层编辑器（基于 `vuedraggable`），可同步配置 PC 端与移动端首页/专题页。
- **多商户入驻与结算**: 完整的商家入驻审核、商品审核、拆单发货、促销报名、财务对账与结算台账体系。
- **多维经营分析**: 集成 `@antv/g2` 图表引擎，提供营业概况、商品同比环比、会员分析、营销与分销数据统计。
- **即时通讯客服**: 集成腾讯云 IM / WebSocket 在线客服系统，支持买家、商家与平台实时沟通。

### Web 前端技术栈
| 类别 | 技术选型 | 说明 |
| :--- | :--- | :--- |
| 核心框架 | `Vue 3.5` + `Vue Router 4` | 基于 Composition API 的现代响应式前端框架 |
| 状态管理 | `Pinia 4` | 轻量、类型友好的 Vue 3 官方状态管理库 |
| UI 组件库 | `Element Plus 2.x` | 企业级中后台与桌面端 UI 组件库 |
| 网络请求 | `Axios 1.x` | 统一请求/响应拦截、Access/Refresh Token 自动续期与异常提示 |
| 数据可视化 | `@antv/g2` | 运营端与商家端数据统计图表渲染 |
| 可视化拖拽 | `vuedraggable 4` | 商城首页及专题楼层可视化拖拽装修 |
| 即时通讯 | 原生 `WebSocket`（首帧 `AUTH` 握手）+ `@tencentcloud/chat` | 在线客服消息收发、断线重连与直播聊天 |
| 音视频播放 | `dplayer` + `hls.js` | 商品视频与直播流播放支持 |
| 工程与样式 | `pnpm 9 Workspaces` + `Vite 5` + `TypeScript` + `Sass / Less` | Monorepo 共享 `@lilishop/shared`、快速热更新与主题样式定制 |
| 质量与契约 | `Vitest` + `@vue/test-utils` + `Playwright E2E` + `openapi-typescript` | 共享模块与组件单测、端到端冒烟与 OpenAPI 3.1 类型生成 |

---

## 4. 快速开始（Quick Start）

### 环境要求

- **Node.js 18+**（推荐 **20 / 22 LTS**）
- **pnpm 9+**（推荐 **`pnpm@9.11.0`**，仓库使用 pnpm Workspaces 管理四端与 `@lilishop/shared`）
- 配套运行中的后端 API（`buyer-api :8888`、`manager-api :8887`、`im-api :8885`，参见 [`docker` 仓库一键联调](https://gitee.com/beijing_hongye_huicheng/docker)）

### 安装依赖与本地启动

```bash
# 1. 在仓库根目录安装全部工作区依赖
pnpm install

# 2. 按需启动任意一端开发服务器
pnpm dev:buyer    # PC 买家商城端   -> http://127.0.0.1:10000
pnpm dev:seller   # 商家店铺管理端  -> http://127.0.0.1:10002
pnpm dev:manager  # 平台运营管理端  -> http://127.0.0.1:10003
pnpm dev:im       # 在线客服 IM 端  -> http://127.0.0.1:8000
```

> **本地接口覆盖说明**：`buyer` / `seller` / `manager` 默认读取各自 `public/config.js`，本地联调时可创建已 gitignore 的 `public/config.local.js`（开发态由共享 Vite 插件自动注入，生产构建自动剔除，不影响线上包）；`im` 支持 `.env.development.local` 与容器运行时 `window.__LILI_IM_CONFIG__`。

### 构建、测试与容器化

```bash
# 四端生产构建（也可以按需执行 pnpm build:buyer / build:seller / build:manager / build:im）
pnpm build

# 单元测试、类型检查与代码规范检查
pnpm test
pnpm typecheck
pnpm lint

# 同步后端 OpenAPI 3.1 契约生成 TypeScript 类型
pnpm gen:types

# 使用根目录统一多阶段 Dockerfile 构建单端 Nginx 镜像
docker build --build-arg APP=buyer   -t lilishop/buyer:latest .
docker build --build-arg APP=seller  -t lilishop/seller:latest .
docker build --build-arg APP=manager -t lilishop/manager:latest .
docker build --build-arg APP=im      -t lilishop/im:latest .
```

---

## 5. 目录结构

```text
lilishop-ui
├── shared/                   # 【工作区共享包 @lilishop/shared】安全/认证/金额工具、Vite 共享插件与单测
├── buyer/                    # 【PC 买家商城端 :10000】源码工程
│   ├── public/               # 静态资源与运行时配置 (config.js)
│   └── src/
│       ├── api/              # 买家端接口定义（商品、购物车、订单、会员、促销等）
│       ├── components/       # 公共业务组件（楼层渲染、导航栏、商品卡片等）
│       ├── pages/            # PC 商城各业务页面（首页、商品详情、结算、个人中心等）
│       ├── router/           # 路由配置与守卫
│       ├── stores/           # Pinia 状态管理
│       └── utils/            # 请求封装与通用工具函数
├── seller/                   # 【商家店铺管理端 :10002】源码工程
│   ├── public/               # 静态资源与运行时配置 (config.js)
│   └── src/
│       ├── api/              # 商家端接口定义
│       ├── components/       # 商家端公共组件与装修组件
│       ├── views/            # 商家端业务视图（商品管理、订单发货、售后、促销、店铺设置、统计等）
│       ├── router/           # 动态权限路由
│       └── stores/           # Pinia 状态管理
├── manager/                  # 【平台运营管理端 :10003】源码工程
│   ├── public/               # 静态资源与运行时配置 (config.js)
│   └── src/
│       ├── api/              # 运营端接口定义
│       ├── components/       # 平台公共组件、富文本、可视化楼层装修编辑器
│       ├── views/            # 运营端业务视图（会员、商品、订单、商家、营销、分销、财务、统计、系统设置）
│       ├── router/           # 菜单与权限路由
│       └── stores/           # Pinia 状态管理
├── im/                       # 【IM 在线客服 Web 端 :8000】源码工程
│   └── src/
│       ├── api/              # 客服会话与消息接口
│       ├── components/       # 聊天窗口、消息列表、商品/订单卡片组件
│       ├── im-server/        # WebSocket 首帧 AUTH 握手与重连管理
│       └── views/            # 客服工作台页面
├── e2e/                      # 【端到端冒烟测试】Playwright E2E 用例与基线配置
├── docker/                   # 容器启动运行时配置注入脚本 (40-lilishop-config.sh)
├── scripts/                  # OpenAPI 类型生成等工程脚本
├── Dockerfile                # 四端统一多阶段构建镜像（Node 22 + pnpm 9 + Nginx 1.27）
├── pnpm-workspace.yaml       # pnpm Workspaces 工作区定义
├── package.json              # 根工作区统一命令入口
├── build.sh                  # 多端统一构建脚本
└── docker-build.sh           # Docker 镜像构建脚本
```

---

## 6. 配套源码仓库

本仓库专注于 **PC / 商家端 / 运营端 / IM Web**（`lilishop-ui`）。完整系统由以下四个核心仓库组成：

| 仓库名称 | 职责说明 | 仓库地址 |
| :--- | :--- | :--- |
| **`lilishop`** | 后端服务源码（Spring Boot 4 / Java 21） | [Gitee](https://gitee.com/beijing_hongye_huicheng/lilishop) · [GitHub](https://github.com/lilishop/lilishop) |
| **`lilishop-ui`** | PC 商城 / 商家端 / 运营管理端 / IM Web 前端 | [Gitee](https://gitee.com/beijing_hongye_huicheng/lilishop-ui) · [GitHub](https://github.com/lilishop/lilishop-ui) |
| **`lilishop-uniapp`** | 买家端 H5 / 微信小程序 / Android & iOS APP | [Gitee](https://gitee.com/beijing_hongye_huicheng/lilishop-uniapp) |
| **`docker`** | 容器化部署编排、镜像与数据库脚本 | [Gitee](https://gitee.com/beijing_hongye_huicheng/docker) · [MySQL 脚本](https://gitee.com/beijing_hongye_huicheng/docker/tree/master/init/mysql) |

---

## 7. 开源与授权

本项目遵循 [Apache-2.0](./LICENSE) 开源协议（版权声明见 [NOTICE](./NOTICE)），版权归 **北京宏业汇成科技有限公司** 所有。允许个人及企业免费用于学习、研究、修改和商业用途（需保留原始版权和许可声明）。参与贡献与安全漏洞上报请参见 [CONTRIBUTING.md](./CONTRIBUTING.md) 与 [SECURITY.md](./SECURITY.md)。

---

## 8. 社区与支持

我们欢迎任何形式的交流与贡献。在提问前，请先查阅 [产品文档](https://bdwx2tfwwt.feishu.cn/wiki/space/7675179368632617952?ccm_open_type=lark_wiki_spaceLink&open_tab_from=wiki_home)，并参考 [《提问的智慧》](https://github.com/ryanhanwu/How-To-Ask-Questions-The-Smart-Way/blob/master/README-zh_CN.md) 以便高效沟通。

- **[在线客服](https://work.weixin.qq.com/kfid/kfc4d8dc24a73c15f44)**
- **微信交流群**:  
  <img src="https://lilishop-wechat.oss-cn-beijing.aliyuncs.com/wechat.jpg" width="200" alt="微信群" />

---

## 9. 升级计划

### ✅ 已完成功能

按可核实的实现或完善时间倒序记录；日期表示代码完成或功能更新时间，不代表生产上线时间。

| 时间 | 功能模块 | 完成内容 |
| :--- | :--- | :--- |
| 2026-11-27 | 售后投诉 | 售后被商家拒绝或终止后，买家可在售后详情申请平台介入。 |
| 2026-11-24 | 抽奖活动扩展 | 支持免费或积分抽奖，可抽取积分、优惠券和商品。 |
| 2026-11-20 | 支付成功页设置 | 在“运营 → 楼层装修 → 支付成功页”配置推荐商品、店铺范围、推广图片和有效时间，复用装修目标选择器并预览效果。 |
| 2026-11-14 | 单品立减 | 支持设置商品每件立减，买家购买时直接享受优惠。 |
| 2026-11-14 | 多件优惠 | 支持满件减钱，买家可混选活动商品凑件享优惠。 |
| 2026-11-14 | 每日免费抽奖 | 独立管理抽奖活动，支持新增、查看、草稿编辑、上下架、奖池配置及记录查询。 |
| 2026-11-14 | 积分兑换优惠券 | 支持配置积分兑券活动，买家可用积分兑换优惠券并查看兑换记录。 |
| 2026-11-12 | 优惠券礼包 | 支持配置多券礼包，生成推广二维码并复制领取链接。 |
| 2026-11-12 | 出库单 / 库存流水 | 支持商家管理出库单、查询商品库存变动。 |
| 2026-11-06 | 提货卡 | 支持设置可提货商品、制卡发卡、兑换核销和使用记录查询。 |
| 2026-11-05 | 付费会员 | 支持付费开通和续费会员，享受指定商家及商品折扣。 |
| 2026-11-04 | 客户等级体系 / 客户权益 | 客户可通过任务积累经验值，升级并享受对应权益。 |
| 2026-11-04 | 小程序订单管理 | 支持查询小程序订单、设置微信订单自动上报。 |
| 2026-11-04 | 立减优惠券 | 支持发放和领取立减券，下单时抵扣商品金额。 |
| 2026-11-04 | 商品定时上下架 | 支持设置商品自动上架、下架时间并管理执行计划。 |
| 2026-11-04 | 微信小程序原生能力 | 接入微信地址导入、头像选择和昵称填写。 |
| 2026-11-02 | 消息模板 | 支持按业务场景配置站内信、短信及微信消息通知。 |
| 2026-10-30 | PC 页面装修 | 支持可视化装修 PC 页面，设置楼层高度和图片热区。 |
| 2026-10-29 | 定时任务管理 | 支持在运营后台配置和维护定时任务。 |
| 2026-10-29 | 敏感词管理 | 支持管理敏感词，并按业务场景开启或关闭过滤。 |
| 2026-10-29 | PC 店铺搜索 | 支持按商品或店铺搜索，查看店铺列表。 |
| 2026-10-22 | 分类设置 | 支持选择分类页模板，自定义商品展示字段并预览效果。 |
| 2026-10-20 | 移动端页面装修 | 支持可视化装修移动端页面，配置商品、优惠券、店铺等楼层。 |
| 2026-10-09 | 主题色管理 | 支持自定义商城主题色。 |
| 2026-10-02 | 预约服务商品 | 支持管理预约服务商品、预约下单和查看订单详情。 |
| 2026-08-05 | 二级分销 | 支持二级分销关系管理、节点配置及分销员中心。 |
| 2026-08-03 | 卡密商品 | 支持卡密商品销售、订单发货和卡池管理。 |
| 2026-07-23 | 素材库管理 | 支持按分类和目录管理素材。 |
| 2026-07-20 | 经营统计报表 | 支持查看店铺业绩、商品销售趋势及订单明细报表。 |
| 2026-07-13 | 腾讯云直播 | 支持直播、直播间聊天和直播商品管理。 |
| 2026-06-30 | 移动端技术升级 | 升级 Vue 3 与 uView Plus，适配组件和页面。 |
| 2026-06-29 | 电子面单发货 | 支持快递鸟电子面单发货，自动关联运单号。 |
| 2026-06-05 | 后端与管理端框架升级 | 5 月 25 日至 6 月 5 日完成 Spring Boot 4、管理端 Vue 3 与 Element Plus 升级。 |
| 2026-05-22 | 购物卡 | 支持购物卡选择、绑定、激活和列表管理。 |
| 2026-05-20 | 微信提现 | 支持微信提现、转账状态查询和重试，规则说明配置待补充。 |
| 2026-04-16 | 置顶评论 | 支持管理商品评价、置顶指定评论。 |
| 2026-04-13 | 专用发票（发票上传） | 支持上传专用发票、填写发票信息和查看发票详情。 |
| 2026-04-01 | 商品虚拟销量 | 支持按商品规格单独或批量设置虚拟销量。 |
| 2026-03-30 | 商品分组 | 支持创建商品分组并关联商品。 |
| 2026-03-24 | 会员分组 | 支持创建和管理会员分组。 |

### 🔜 近期规划中
- 🔜 微信小店对接
- 🔜 抖店对接
- 🔜 微信小程序原生重构与体验对齐（持续完善；已接入预约交易、分类多模板与首页楼层装修）
- 🔜 OpenAPI 开放平台与开发者中心
