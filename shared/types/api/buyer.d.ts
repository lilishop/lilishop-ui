/**
 * PC 买家端 (buyer-api) OpenAPI 3.1.0 自动生成类型定义
 * 数据来源: http://127.0.0.1:8888/v3/api-docs
 * 请勿手工修改本文件；后端接口变更后请执行 `pnpm gen:types` 重新生成。
 */
/* eslint-disable */
export type paths = {
    "/buyer/appointment/checkout/bind": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 绑定预约结算上下文（立即购买前调用） */
        post: operations["bindCheckout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/appointment/goods/{goodsId}/ext": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 预约商品扩展配置（买家下单页） */
        get: operations["getGoodsExt"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/appointment/order/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 买家预约订单详情（时段/核销码） */
        get: operations["getBuyerOrderDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/appointment/slots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询可预约时段 */
        get: operations["listSlots"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/broadcast/studio": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取店铺直播间列表 */
        get: operations["page_4"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/broadcast/studio/getLiveInfo/{roomId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取店铺直播间回放地址 */
        get: operations["getLiveInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/IM": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取IM接口前缀 */
        get: operations["getUrl"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/region/allCity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取所有的省-市 */
        get: operations["getAllCity"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/region/item/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取子地区 */
        get: operations["getItem"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/region/name": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 根据名字获取地区地址id */
        get: operations["getItemByLastName"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/region/region": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 点地图获取地址信息 */
        get: operations["getRegion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/site": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取站点基础信息 */
        get: operations["baseSetting"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/site/category-page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取分类页配置 */
        get: operations["categoryPageSetting"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/site/theme": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取主题色配置 */
        get: operations["themeSetting"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/slider/{verificationEnums}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取校验接口,一分钟同一个ip请求10次 */
        get: operations["getSliderImage"];
        put?: never;
        /** 验证码预校验 */
        post: operations["verificationImage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/sms/{verificationEnums}/{mobile}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 发送短信验证码,一分钟同一个ip请求1次 */
        get: operations["getSmsCode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/common/upload/file": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 文件上传 */
        post: operations["upload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/bank-card": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询我的银行卡列表 */
        get: operations["list"];
        put?: never;
        /** 添加银行卡 */
        post: operations["add_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/bank-card/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除银行卡 */
        delete: operations["delete_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/bank-card/{id}/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 设置默认银行卡 */
        put: operations["setDefault"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/cash": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分销员提现历史 */
        get: operations["casHistory"];
        put?: never;
        /** 分销员提现 */
        post: operations["cash"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/cash/walletLog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分销钱包流水分页 */
        get: operations["walletLog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 获取当前客户的分销员信息
         * @description 可根据分销员信息查询待提现金额以及冻结金额等信息
         */
        get: operations["getDistribution"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/bindingDistribution/{distributionId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 绑定分销员 */
        get: operations["bindingDistribution"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/customers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 我的客户列表 */
        get: operations["customers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/customers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 客户详情 */
        get: operations["customerDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/customers/{id}/starred": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 设置/取消客户星标 */
        put: operations["updateCustomerStarred"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/grades": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 等级列表（附带是否展示各等级规则与权益） */
        get: operations["gradeList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/invite-card": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 邀请卡上下文（招募下级分销员） */
        get: operations["inviteCard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/invite/invitees": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 我邀请的下级分销员列表 */
        get: operations["invitees"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/parent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 上级分销员信息（附带是否展示上级） */
        get: operations["parentInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/performance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 业绩统计 */
        get: operations["performance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/promotion-poster": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 推广海报上下文（邀请好友锁客） */
        get: operations["promotionPoster"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/recruit/apply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 提交招募申请 */
        post: operations["recruitApply"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/recruit/inviter": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 招募页邀请人信息（无需登录） */
        get: operations["recruitInviter"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/recruit/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 招募页信息 */
        get: operations["recruitPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/recruit/pending-token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 上报招募邀请 token（登录后供自动申请使用） */
        put: operations["savePendingRecruitToken"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/recruit/progress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 招募条件进度 */
        get: operations["recruitProgress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/distribution/share-visit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分享商品访问（记录访问并绑定客户关系） */
        get: operations["shareVisit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/goods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 获取分销员商品列表
         * @description 获取分销员商品列表
         */
        get: operations["distributionGoods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/goods/featured": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取主推商品列表 */
        get: operations["featuredGoods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/goods/poster-context": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取分销商品海报上下文（生成葵花码并记录分享） */
        get: operations["posterContext"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/goods/setting": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取分销商品设置 */
        get: operations["goodsSetting"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/goods/share-context": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取分销商品分享上下文 */
        get: operations["shareContext"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/order/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 推广/邀请订单分页列表 */
        get: operations["buyerOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/distribution/order/orders/detail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 推广/邀请订单详情 */
        get: operations["buyerOrderDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/category/get/{parentId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商品分类列表 */
        get: operations["list_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商品分页列表 */
        get: operations["getByPage_10"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods/get/{goodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取商品信息 */
        get: operations["get_12"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods/hot-words": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取搜索热词 */
        get: operations["getGoodsHotWords"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 商品搜索分页
         * @description pageSize 上限 100，超出被静默压到 100。promotionType、promotionsId、currentGoodsId、nameIds 当前 MySQL 搜索未实现。
         */
        get: operations["searchGoods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods/search/related": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 商品搜索筛选器
         * @description promotionType、promotionsId、currentGoodsId、nameIds 当前 MySQL 搜索未实现。
         */
        get: operations["searchGoodsRelated"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods/sku": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商品sku列表 */
        get: operations["getSkuByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/goods/goods/sku/{goodsId}/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取商品信息 */
        get: operations["getSku"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/live/message": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 发送直播消息 */
        post: operations["sendMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/live/room/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取直播间 */
        get: operations["getById"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/live/room/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取直播间列表 */
        get: operations["getList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/live/room/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取直播间列表 */
        get: operations["getByPage_9"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/live/room/polling/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取直播轮询聚合数据 */
        get: operations["pollingData"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/live/user/view": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 观看的同时注册用户 */
        post: operations["viewUser"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/address": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取客户收件地址分页列表 */
        get: operations["page"];
        /** 修改客户收件地址 */
        put: operations["editShippingAddress"];
        /** 新增客户收件地址 */
        post: operations["addShippingAddress"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/address/delById/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除客户收件地址 */
        delete: operations["delShippingAddressById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/address/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 根据ID获取客户收件地址 */
        get: operations["getShippingAddress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/address/get/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户默认收件地址 */
        get: operations["getDefaultShippingAddress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/benefit/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户权益及等级升级经验进度 */
        get: operations["current_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/collection/add/GOODS/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 添加客户收藏 */
        post: operations["addGoodsCollection_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/collection/delete/GOODS/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除客户收藏 */
        delete: operations["deleteGoodsCollection_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/collection/GOODS": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询客户收藏列表 */
        get: operations["goodsList_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/collection/isCollection/GOODS/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询客户是否收藏 */
        get: operations["isCollection_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/evaluation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看当前客户评价列表 */
        get: operations["queryMineEvaluation"];
        put?: never;
        /** 添加客户评价 */
        post: operations["save_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/evaluation/{goodsId}/evaluationNumber": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看某一个商品的评价数量 */
        get: operations["queryEvaluationNumber"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/evaluation/{goodsId}/goodsEvaluation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看某一个商品的评价列表 */
        get: operations["queryGoodsEvaluation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/evaluation/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看客户评价详情 */
        get: operations["get_11"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/footprint": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取 */
        get: operations["getByPage_8"];
        put?: never;
        post?: never;
        /** 清空足迹 */
        delete: operations["deleteAll"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/footprint/delByIds/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 根据id删除 */
        delete: operations["delAllByIds"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/footprint/getFootprintNum": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户足迹数量 */
        get: operations["getFootprintNum"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/footprint/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取客户的历史足迹 */
        get: operations["getMemberHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/memberGrade/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户等级信息与经验值记录 */
        get: operations["current_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/memberGrade/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取客户等级列表（每项含关联权益信息） */
        get: operations["list_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/memberGrade/rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取经验值获取方式列表 */
        get: operations["rules"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/memberPointsHistory/getByPage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取 */
        get: operations["getByPage_7"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/memberPointsHistory/getMemberPointsHistoryVO": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取客户积分VO */
        get: operations["getMemberPointsHistoryVO"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/paid/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["current"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/paid/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["orders"];
        put?: never;
        post: operations["buy"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/paid/orders/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["order"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/paid/orders/{sn}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["cancel_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/paid/quotes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["quotes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/storeCollection/add/STORE/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 添加客户收藏 */
        post: operations["addGoodsCollection"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/storeCollection/delete/STORE/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除客户收藏 */
        delete: operations["deleteGoodsCollection"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/storeCollection/isCollection/STORE/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询客户是否收藏 */
        get: operations["isCollection"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/storeCollection/STORE": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询客户收藏列表 */
        get: operations["goodsList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/withdrawApply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取提现记录 */
        get: operations["getByPage_6"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/member/withdrawApply/wechat/transfer/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询微信转账信息 */
        get: operations["getWechatTransferInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/members/arrival-notice/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询SKU到货登记状态 */
        get: operations["state"];
        put?: never;
        /** 登记SKU到货提醒 */
        post: operations["register_1"];
        /** 取消SKU到货提醒 */
        delete: operations["cancel_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/members/sign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 根据时间查询客户签到表，类型是YYYYmm */
        get: operations["memberSign"];
        put?: never;
        /** 客户签到 */
        post: operations["memberSign_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/message/member": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取客户站内消息 */
        get: operations["page_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/message/member/{message_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看客户站内消息 */
        get: operations["get"];
        /** 消息已读 */
        put: operations["read"];
        post?: never;
        /** 消息放入回收站 */
        delete: operations["deleteMessage_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/message/wechatOfficialAccount": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取公众号通知配置及当前会员绑定状态 */
        get: operations["get_10"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/applyAfterSaleInfo/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取申请售后页面信息 */
        get: operations["applyAfterSaleInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/cancel/{afterSaleSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 售后，取消售后 */
        post: operations["cancel_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/delivery/{afterSaleSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 买家 退回 物流信息 */
        post: operations["delivery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/get/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看售后服务详情 */
        get: operations["get_9"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/get/afterSaleReason/{serviceType}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取售后原因 */
        get: operations["getAfterSaleReason"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/get/getAfterSaleLog/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取售后日志 */
        get: operations["getAfterSaleLog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/getStoreAfterSaleAddress/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家售后收件地址 */
        get: operations["getStoreAfterSaleAddress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取售后服务 */
        get: operations["getByPage_5"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/afterSale/save/{orderItemSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 申请售后 */
        post: operations["save_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/complain": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取 */
        get: operations["get_1"];
        put?: never;
        /** 添加交易投诉 */
        post: operations["add_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/complain/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取 */
        get: operations["get_8"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/complain/communication": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 添加交易投诉对话 */
        post: operations["addCommunication"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/complain/status/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 取消售后 */
        put: operations["cancel"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询客户订单列表 */
        get: operations["queryMineOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 订单明细 */
        get: operations["detail_2"];
        put?: never;
        post?: never;
        /** 删除订单 */
        delete: operations["deleteOrder"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/{orderSn}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 取消订单 */
        post: operations["cancel_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/{orderSn}/receiving": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 确认收货 */
        post: operations["receiving"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/getMapTraces/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 查询地图版物流踪迹 */
        post: operations["getMapTraces"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/getPackage/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看包裹列表 */
        get: operations["getPackage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/getTraces/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 查询物流踪迹 */
        post: operations["getTraces"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/getTracesList/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询物流踪迹 */
        get: operations["getTracesList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/payment-orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询本人微信支付关联订单 */
        get: operations["paymentOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/order/order/receipt/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 开票 */
        post: operations["invoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/appVersion/{appType}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取版本号 */
        get: operations["getAppVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/appVersion/appVersion/{appType}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取版本号列表 */
        get: operations["appVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/article": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取 */
        get: operations["getByPage_4"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/article/articleCategory/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取文章分类列表 */
        get: operations["getArticleCategoryList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/article/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取文章 */
        get: operations["get_7"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/article/type/{type}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 通过类型获取文章 */
        get: operations["getByType"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/feedback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 添加意见反馈 */
        post: operations["save_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/logistics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取物流公司 */
        get: operations["getByPage_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/pageData": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取页面数据 */
        get: operations["get_6"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/pageData/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取页面数据 */
        get: operations["getPage_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/pageData/getIndex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取首页数据 */
        get: operations["getIndex"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/pageData/getSpecial": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取专题页面数据（根据消息内容得知） */
        get: operations["getSpecial"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/pageData/getStore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取店铺首页 */
        get: operations["getShopPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/wechat/h5/callback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 微信公众号回调校验 */
        get: operations["h5CallbackCheck"];
        put?: never;
        /** 微信公众号回调接收 */
        post: operations["h5Callback"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/other/wechat/h5/qrcode": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取微信公众号二维码(base64) */
        get: operations["h5QrCode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/bind": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** unionID 绑定 */
        post: operations["unionIDBind"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/bind/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 绑定列表 */
        get: operations["bindList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/bind/unbind": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** unionID 解绑 */
        post: operations["unionIDBind_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/connect/app/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** APP-unionID登录 */
        post: operations["unionLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/connect/login/web/{type}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** WEB信任登录授权,包含PC、WAP */
        get: operations["webAuthorize"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/connect/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 信任登录响应结果获取 */
        get: operations["callBackResult"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/miniProgram/auto-login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 小程序自动登录 */
        get: operations["autoLogin_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/miniProgram/mp/qrcode": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 小程序二维码生成:只适用于少量场景，多数场景需要unlimited接口实现 */
        get: operations["qrcode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/miniProgram/mp/unlimited": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 小程序二维码生成：不限制数量，但是限制长度，只能存放32为长度 */
        get: operations["unlimited"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/miniProgram/mp/unlimited/scene": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 根据shortlink 获取页面参数 */
        get: operations["getScene"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/connect/miniProgram/subscribeMessage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 消息订阅 */
        get: operations["autoLogin"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前登录用户接口 */
        get: operations["getUserInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/app_confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** app扫码-登录确认：同意/拒绝 */
        post: operations["appSConfirm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/app_scanner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** app扫码 */
        post: operations["appScanner"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/bindMobile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 绑定手机号 */
        post: operations["bindMobile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/cancellation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 注销账号 */
        put: operations["cancellation"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/canInitPassword": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 初始设置密码 */
        put: operations["canInitPassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/editOwn": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改用户自己资料 */
        put: operations["editOwn"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/getImUser": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取用户信息 */
        get: operations["getImUser"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/getImUserDetail/{memberId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取IM用户信息（仅昵称/头像等公开字段） */
        get: operations["getImUserDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/initPassword": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 初始设置密码 */
        put: operations["initPassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 注销接口 */
        post: operations["logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/modifyPass": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改密码 */
        put: operations["modifyPass"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/pc_session": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** web-获取登录二维码 */
        post: operations["createPcSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/refresh/{refreshToken}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 刷新token */
        get: operations["refreshToken"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 注册用户 */
        post: operations["register"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/resetByMobile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 通过短信重置密码 */
        post: operations["resetByMobile_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/resetPassword": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 修改密码 */
        post: operations["resetByMobile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/session_login/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** web-二维码登录 */
        post: operations["loginWithSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/share/mall": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 分享商城页面赠送经验值 */
        post: operations["shareMall"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/share/register/code": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取分享注册码 */
        get: operations["getRegisterShareCode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/smsLogin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 短信登录接口 */
        post: operations["smsLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/passport/member/userLogin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 登录接口 */
        post: operations["userLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashier/callback/{paymentMethod}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 支付回调 */
        get: operations["callback"];
        put?: never;
        /** 支付回调 */
        post: operations["callback_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashier/notify/{paymentMethod}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 支付异步通知 */
        get: operations["notify_2"];
        put?: never;
        /** 支付异步通知 */
        post: operations["notify_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashier/pay/{paymentMethod}/{paymentClient}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 支付 */
        get: operations["payment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashier/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询支付结果 */
        get: operations["paymentResult"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashier/tradeDetail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取支付详情 */
        get: operations["paymentParams"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashier/transfer/notify/{paymentMethod}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 转账异步通知 */
        get: operations["transferNotifyUrl"];
        put?: never;
        /** 转账异步通知 */
        post: operations["transferNotifyUrl_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/cashierRefund/notify/{paymentMethod}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 退款通知 */
        get: operations["notify"];
        put?: never;
        /** 退款通知 */
        post: operations["notify_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/payment/success-page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询支付成功页 */
        get: operations["view"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取可领取优惠券列表 */
        get: operations["getCouponList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/activity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 自动领取优惠券 */
        get: operations["activity"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/canUse": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户的对于当前商品可使用的优惠券列表 */
        get: operations["getCouponsByCanUse"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取 */
        get: operations["get_5"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/getCoupons": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户的优惠券列表 */
        get: operations["getCoupons"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/getCouponsNum": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前客户可使用的优惠券数量 */
        get: operations["getMemberCouponsNum"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/package/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取优惠券礼包详情 */
        get: operations["getCouponPackageDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/package/receive/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 买家一键领取优惠券礼包 */
        post: operations["receiveCouponPackage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/receive/{couponId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 客户领取优惠券 */
        get: operations["receiveCoupon"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/coupon/receive/live/{liveRoomId}/{couponId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 客户领取直播优惠券 */
        get: operations["receiveLiveCoupon"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/giftCardCash/memberCard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页查询当前客户礼品卡 */
        get: operations["pageMemberCards"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/giftCardCash/memberCard/{memberCardId}/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 激活礼品卡（激活后方可使用） */
        post: operations["activateMemberCard"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/giftCardCash/memberCard/bind": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 绑定礼品卡（输入卡号和兑换码） */
        post: operations["bindMemberCard"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/kanjiaGoods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取砍价商品 */
        get: operations["kanjiaActivityGoodsPage"];
        put?: never;
        /** 发起砍价活动 */
        post: operations["launchKanJiaActivity"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/kanjiaGoods/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取砍价活动商品 */
        get: operations["getKanjiaActivityGoods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/kanjiaGoods/getKanjiaActivity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 获取砍价活动 */
        post: operations["getKanJiaActivity"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/kanjiaGoods/getKanjiaActivity/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取砍价活动-帮砍记录 */
        get: operations["getKanjiaActivityLog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/kanjiaGoods/help/{kanjiaActivityId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 帮砍一刀 */
        post: operations["helpKanJia"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/kanjiaGoods/kanjiaActivity/mine/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取已参与的砍价活动 */
        get: operations["getPointsGoodsPage_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 分页查询抽奖活动
         * @description 仅返回已上架且在有效期内的活动及公开奖池
         */
        get: operations["activities_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery/{id}/chances": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询今日抽奖次数
         * @description 身份取当前登录会员，次数按北京时间自然日统计
         */
        get: operations["chances"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery/{id}/draw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 参与抽奖
         * @description 核对确认费用后抽奖；重试复用请求号，不重复扣分或发奖
         */
        post: operations["draw"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery/claims/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询本人商品领奖详情 */
        get: operations["claimDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery/claims/{id}/address": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 填写商品领奖地址
         * @description 中奖时起14天内有效，提交后冻结地址
         */
        put: operations["claimAddress"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery/claims/{id}/receive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 确认商品奖品收货 */
        put: operations["receive"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/lottery/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 分页查询本人抽奖记录
         * @description 仅返回当前会员的记录，包含中奖及未中奖结果
         */
        get: operations["records_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pickupCard/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 提货卡兑换详情 */
        get: operations["detail_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pickupCard/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 提货卡兑换试算 */
        post: operations["preview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pickupCard/redeem": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 提货卡一次兑换 */
        post: operations["redeem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pintuan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取拼团商品 */
        get: operations["getPintuanCategory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pintuan/{pintuanId}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前拼团活动的未成团的客户 */
        get: operations["getPintuanMember"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pintuan/share": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前拼团订单的拼团分享信息 */
        get: operations["share"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pointsCoupon": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 分页查询积分兑券活动
         * @description 查询有效上架活动，包含所需积分和优惠券信息
         */
        get: operations["activities"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pointsCoupon/{id}/exchange": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 积分兑换优惠券
         * @description 每次兑换一张，扣积分、发券及记录共同提交；重试必须复用请求号
         */
        post: operations["exchange"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pointsCoupon/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 分页查询本人兑券记录
         * @description 仅查询当前登录会员的成功兑换记录
         */
        get: operations["records"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pointsGoods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取积分商品 */
        get: operations["getPointsGoodsPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pointsGoods/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取积分活动商品 */
        get: operations["getPointsGoodsPage_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/pointsGoods/category": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取积分商品分类分页 */
        get: operations["page_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/seckill": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当天秒杀活动信息 */
        get: operations["getSeckillTime"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/promotion/seckill/{timeline}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取某个时刻的秒杀活动商品信息 */
        get: operations["getSeckillGoods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/address/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家自提点信息 */
        get: operations["get_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/address/page/{storeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家自提点分页 */
        get: operations["get_4"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取店铺列表分页 */
        get: operations["getByPage_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/apply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前登录客户的店铺信息-入驻店铺 */
        get: operations["apply"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/apply/first": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 申请店铺第一步-填写企业信息 */
        put: operations["applyFirstStep_2"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/apply/second": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 申请店铺第二步-填写银行信息 */
        put: operations["applyFirstStep_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/apply/third": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 申请店铺第三步-填写其他信息 */
        put: operations["applyFirstStep"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/get/detail/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取店铺信息 */
        get: operations["detail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/get/licencePhoto/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取店铺详细信息-营业执照 */
        get: operations["licencePhoto"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/label/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取店铺商品分类 */
        get: operations["storeGoodsLabel"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** im-获取店铺信息 */
        get: operations["getStoreUser"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/store/store/store/{storeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** im-店铺ID获取店铺信息 */
        get: operations["getStoreUserDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 向购物车中添加一个产品 */
        post: operations["add_1"];
        /** 清空购物车 */
        delete: operations["clean"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取购物车页面购物车详情 */
        get: operations["cartAll"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/checked": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取结算页面购物车详情 */
        get: operations["cartChecked"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取购物车数量 */
        get: operations["cartCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/coupon/num": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取购物车可用优惠券数量 */
        get: operations["cartCouponNum"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/create/trade": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 创建交易 */
        post: operations["crateTrade"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/select/coupon": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 选择优惠券 */
        get: operations["selectCoupon"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/select/giftCard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 选择礼品卡 */
        get: operations["selectGiftCard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/select/receipt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 选择发票 */
        get: operations["selectReceipt"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/shippingAddress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 选择收货地址 */
        get: operations["shippingAddress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/shippingMethod": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 选择配送方式 */
        put: operations["shippingMethod"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/shippingMethodList": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取用户可选择的物流方式 */
        get: operations["shippingMethodList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/sku/checked": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 购物车选中设置 */
        post: operations["updateAll"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/sku/checked/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 更新购物车中单个产品 */
        post: operations["updateChecked"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/sku/num/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 更新购物车中单个产品数量 */
        post: operations["update_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/sku/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除购物车中的一个或多个产品 */
        delete: operations["delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/store/{storeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量设置某商家的商品为选中或不选中 */
        post: operations["updateStoreAll"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/carts/storeAddress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 选择自提地址 */
        get: operations["shippingSelfPickAddress"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/receipt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取发票分页信息 */
        get: operations["getPage"];
        put?: never;
        /** 保存发票信息 */
        post: operations["save"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/receipt/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取发票详情 */
        get: operations["getDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/trade/recharge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 创建余额充值订单 */
        post: operations["create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/log": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取预存款变动日志 */
        get: operations["getByPage_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/receipt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询客户发票列表 */
        get: operations["page_1"];
        put?: never;
        /** 新增客户发票 */
        post: operations["add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/receipt/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改客户发票 */
        put: operations["update"];
        post?: never;
        /** 客户发票删除 */
        delete: operations["deleteMessage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/recharge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取预存款充值记录 */
        get: operations["getByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/wallet": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询客户预存款余额 */
        get: operations["get_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/wallet/check": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 检测客户是否设置过支付密码,客户中心设置或者修改密码时使用 */
        get: operations["checkPassword"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/wallet/set-password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 设置支付密码 */
        post: operations["setPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/wallet/update-password/ordinary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 普通方式进行支付密码的修改 */
        post: operations["updatePassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/wallet/withdrawal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 客户中心余额提现 */
        post: operations["withdrawal"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/buyer/wallet/wallet/withdrawalSettingVO": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取提现设置VO */
        get: operations["minPrice"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        /** @description 售后 */
        AfterSale: {
            /**
             * @description 账号类型
             * @enum {string}
             */
            accountType?: "ALIPAY,WECHATPAY,BANKTRANSFER";
            /** @description 审核实际退款金额，单位元，含礼品卡返还；未审核旧记录可为空 */
            actualRefundPrice?: number;
            /** @description 评价图片 */
            afterSaleImage?: string;
            /** @description 本次申请退款金额，单位元，最后剩余商品沿用剩余额度消除分摊尾差 */
            applyRefundPrice?: number;
            /** @description 商家备注 */
            auditRemark?: string;
            /** @description 银行开户名 */
            bankAccountName?: string;
            /** @description 银行账户 */
            bankAccountNumber?: string;
            /** @description 银行开户行 */
            bankDepositName?: string;
            /** @description 订单项实付总额快照，单位元，包含现金与礼品卡，用于剩余可退额度核验 */
            flowPrice?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品图片 */
            goodsImage?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** Format: date-time */
            mdeliverTime?: string;
            /**
             * Format: date-time
             * @description 买家发货时间
             */
            mDeliverTime?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            mlogisticsCode?: string;
            mlogisticsName?: string;
            mlogisticsNo?: string;
            /**
             * Format: int32
             * @description 申请数量
             */
            num?: number;
            /** @description 订单货物编号 */
            orderItemSn?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单支付方式返回的交易号 */
            payOrderNo?: string;
            /** @description 问题描述 */
            problemDesc?: string;
            /** @description 申请原因 */
            reason?: string;
            /**
             * Format: int32
             * @description 退还积分
             */
            refundPoint?: number;
            /**
             * Format: date-time
             * @description 退款时间
             */
            refundTime?: string;
            /**
             * @description 退款方式
             * @enum {string}
             */
            refundWay?: "ORIGINAL,OFFLINE";
            /**
             * @description 售后单状态
             * @enum {string}
             */
            serviceStatus?: "APPLY,PASS,REFUSE,BUYER_RETURN,SELLER_RE_DELIVERY,BUYER_CONFIRM,SELLER_CONFIRM,COMPLETE";
            /**
             * @description 售后类型
             * @enum {string}
             */
            serviceType?: "RETURN_GOODS,RETURN_MONEY";
            /** @description 货品ID */
            skuId?: string;
            /** @description 售后服务单号 */
            sn?: string;
            /** @description 规格json */
            specs?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 交易编号 */
            tradeSn?: string;
        };
        AfterSaleAllowOperation: {
            /** @description 买家确认收货 */
            buyerConfirm?: boolean;
            /** @description 可以取消 */
            cancel?: boolean;
            /** @description 可以确认售后 */
            confirm?: boolean;
            /** @description 可以退款 */
            refund?: boolean;
            /** @description 可以回寄物流 */
            returnGoods?: boolean;
            /** @description 可以收货 */
            rog?: boolean;
        };
        AfterSaleApplyVO: {
            /**
             * @description 账号类型
             * @enum {string}
             */
            accountType?: "ALIPAY,WECHATPAY,MEMBERWALLET,BANKTRANSFER";
            /** @description 可申请退款金额，单位元；普通商品展示单件分摊金额，预约展示整单剩余额度 */
            applyRefundPrice?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品价格，单位元 */
            goodsPrice?: number;
            /** @description 商品图片 */
            image?: string;
            /** @description 客户ID */
            memberId?: string;
            /**
             * Format: int32
             * @description 可申请数量
             */
            num?: number;
            /** @description 订单子项编号 */
            orderItemSn?: string;
            /**
             * @description 退款方式
             * @enum {string}
             */
            refundWay?: "ORIGINAL,OFFLINE";
            /** @description 是否支持退货 */
            returnGoods?: boolean;
            /** @description 是否支持退款 */
            returnMoney?: boolean;
            /** @description 货品ID */
            skuId?: string;
        };
        AfterSaleDTO: {
            /**
             * @description 账号类型
             * @enum {string}
             */
            accountType?: "ALIPAY,WECHATPAY,BANKTRANSFER";
            /** @description 申请退款金额，单位元 */
            applyRefundPrice?: number;
            /** @description 银行开户名 */
            bankAccountName?: string;
            /** @description 银行卡号 */
            bankAccountNumber?: string;
            /** @description 银行开户行 */
            bankDepositName?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 售后图片 */
            images?: string;
            /**
             * Format: int32
             * @description 申请数量
             */
            num: number;
            /** @description 订单SN */
            orderItemSn?: string;
            /** @description 问题描述 */
            problemDesc?: string;
            /** @description 申请原因 */
            reason?: string;
            /**
             * @description 退款方式
             * @enum {string}
             */
            refundWay?: "ORIGINAL,OFFLINE";
            /**
             * @description 售后类型
             * @enum {string}
             */
            serviceType?: "RETURN_GOODS,EXCHANGE_GOODS,RETURN_MONEY";
            /** @description 货品ID */
            skuId?: string;
        };
        /** @description 售后日志 */
        AfterSaleLog: {
            /** @description 日志信息 */
            message?: string;
            /** @description 操作者id(可以是卖家) */
            operatorId?: string;
            /** @description 操作者名称 */
            operatorName?: string;
            /** @description 操作者类型 */
            operatorType?: string;
            /** @description 售后服务单号 */
            sn?: string;
        };
        /** @description 售后原因 */
        AfterSaleReason: {
            /** @description 售后原因 */
            reason: string;
            /**
             * @description 原因类型
             * @enum {string}
             */
            serviceType: "CANCEL,RETURN_GOODS,RETURN_MONEY,COMPLAIN";
        };
        AfterSaleSearchParams: {
            /** @description 实际退款金额,可以为范围，如10_1000 */
            actualRefundPrice?: string;
            /** @description 申请退款金额,可以为范围，如10_1000 */
            applyRefundPrice?: string;
            /**
             * Format: date-time
             * @description 结束时间
             */
            endDate?: string;
            /** @description 总价格,可以为范围，如10_1000 */
            flowPrice?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 关键字 */
            keywords?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /**
             * @description 售后单状态
             * @enum {string}
             */
            serviceStatus?: "APPLY,PASS,REFUSE,BUYER_RETURN,SELLER_RE_DELIVERY,BUYER_CONFIRM,SELLER_CONFIRM,COMPLETE";
            /**
             * @description 售后类型
             * @enum {string}
             */
            serviceType?: "CANCEL,RETURN_GOODS,EXCHANGE_GOODS,REISSUE_GOODS";
            /** @description 售后服务单号 */
            sn?: string;
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 开始时间
             */
            startDate?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
        };
        AfterSaleVO: {
            /**
             * @description 账号类型
             * @enum {string}
             */
            accountType?: "ALIPAY,WECHATPAY,BANKTRANSFER";
            /** @description 审核实际退款金额，单位元，含礼品卡返还；未审核旧记录可为空 */
            actualRefundPrice?: number;
            afterSaleAllowOperationVO?: components["schemas"]["AfterSaleAllowOperation"];
            /** @description 评价图片 */
            afterSaleImage?: string;
            /** @description 本次申请退款金额，单位元，最后剩余商品沿用剩余额度消除分摊尾差 */
            applyRefundPrice?: number;
            /** @description 商家备注 */
            auditRemark?: string;
            /** @description 银行开户名 */
            bankAccountName?: string;
            /** @description 银行账户 */
            bankAccountNumber?: string;
            /** @description 银行开户行 */
            bankDepositName?: string;
            /** @description 订单项实付总额快照，单位元，包含现金与礼品卡，用于剩余可退额度核验 */
            flowPrice?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品图片 */
            goodsImage?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** Format: date-time */
            mdeliverTime?: string;
            /**
             * Format: date-time
             * @description 买家发货时间
             */
            mDeliverTime?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            mlogisticsCode?: string;
            mlogisticsName?: string;
            mlogisticsNo?: string;
            /**
             * Format: int32
             * @description 申请数量
             */
            num?: number;
            /** @description 订单货物编号 */
            orderItemSn?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单支付方式返回的交易号 */
            payOrderNo?: string;
            /** @description 问题描述 */
            problemDesc?: string;
            /** @description 申请原因 */
            reason?: string;
            /**
             * Format: int32
             * @description 退还积分
             */
            refundPoint?: number;
            /**
             * Format: date-time
             * @description 退款时间
             */
            refundTime?: string;
            /**
             * @description 退款方式
             * @enum {string}
             */
            refundWay?: "ORIGINAL,OFFLINE";
            /**
             * @description 售后单状态
             * @enum {string}
             */
            serviceStatus?: "APPLY,PASS,REFUSE,BUYER_RETURN,SELLER_RE_DELIVERY,BUYER_CONFIRM,SELLER_CONFIRM,COMPLETE";
            /**
             * @description 售后类型
             * @enum {string}
             */
            serviceType?: "RETURN_GOODS,RETURN_MONEY";
            /** @description 货品ID */
            skuId?: string;
            /** @description 售后服务单号 */
            sn?: string;
            /** @description 规格json */
            specs?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 交易编号 */
            tradeSn?: string;
        };
        AllowOperation: {
            /** @description 可以取消 */
            cancel?: boolean;
            /** @description 是否允许更改收货人信息 */
            editConsignee?: boolean;
            /** @description 是否允许无需配送发货 */
            fulfillNoDelivery?: boolean;
            /** @description 是否允许拆单发货 */
            fulfillSplit?: boolean;
            /** @description 是否允许整单发货 */
            fulfillWhole?: boolean;
            /** @description 可以支付 */
            pay?: boolean;
            /** @description 可以收货 */
            rog?: boolean;
            /** @description 可以发货 */
            ship?: boolean;
            /** @description 是否允许查看物流信息 */
            showLogistics?: boolean;
            /** @description 是否可以进行核销 */
            take?: boolean;
        };
        /** @description 买家预约订单详情 */
        AppointmentBuyerOrderDetailVO: {
            /** @description 取消规则快照 */
            cancelPolicySnapshot?: string;
            /** @description 核销码列表 */
            codes?: components["schemas"]["AppointmentVerificationCodeVO"][];
            /** @description 联系人 */
            contactName?: string;
            /** @description 联系电话 */
            contactPhone?: string;
            /** @description 补充信息答案 JSON */
            formAnswerJson?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /**
             * Format: int32
             * @description 预约数量
             */
            quantity?: number;
            /** @description 上门服务地址快照 */
            serviceAddressSnapshot?: string;
            /** @description 服务方式 IN_STORE/ON_SITE */
            serviceMode?: string;
            /** @description SKU ID */
            skuId?: string;
            /**
             * Format: date-time
             * @description 预约日期
             */
            slotDate?: string;
            /** @description 时段结束 */
            slotEndTime?: string;
            /** @description 时段开始 */
            slotStartTime?: string;
            /** @description 工单服务状态 */
            workOrderStatus?: string;
        };
        /** @description 预约结算参数 */
        AppointmentCheckoutDTO: {
            /** @description 联系人 */
            contactName?: string;
            /** @description 联系电话 */
            contactPhone?: string;
            /** @description 补充表单答案 JSON */
            formAnswerJson?: string;
            /** @description 上门服务地址快照 */
            serviceAddressSnapshot?: string;
            /**
             * Format: double
             * @description 上门地址纬度，GCJ-02
             */
            serviceLatitude?: number;
            /**
             * Format: double
             * @description 上门地址经度，GCJ-02
             */
            serviceLongitude?: number;
            /** @description 服务方式 IN_STORE/ON_SITE */
            serviceMode: string;
            /** @description SKU ID */
            skuId: string;
            /**
             * Format: date-time
             * @description 预约日期
             */
            slotDate: string;
            /** @description 时段结束 */
            slotEndTime: string;
            /** @description 时段开始 */
            slotStartTime: string;
            /** @description 时段库存ID */
            slotStockId: string;
        };
        /** @description 预约商品扩展视图 */
        AppointmentGoodsExtVO: {
            /**
             * Format: int32
             * @description 须提前小时数
             */
            advanceBookingHours?: number;
            /** @description 提前预约模式 */
            advanceBookingMode?: string;
            /** @description 自动划分结束 */
            autoEndTime?: string;
            /** @description 自动划分开始 */
            autoStartTime?: string;
            /** @description 可预约日期模式 */
            bookableDateMode?: string;
            /**
             * Format: int32
             * @description 预约日期范围天数
             */
            bookingDateRangeDays?: number;
            /**
             * Format: int32
             * @description 取消规则小时数
             */
            cancelHours?: number;
            /** @description 取消规则模式 */
            cancelMode?: string;
            /**
             * Format: date-time
             * @description 自定义可约结束日
             */
            customDateEnd?: string;
            /**
             * Format: date-time
             * @description 自定义可约起始日
             */
            customDateStart?: string;
            /** @description 自定义周几 */
            customWeekdays?: string;
            /** @description 表单提交粒度 */
            formSubmitMode?: string;
            /** @description 商品 SPU ID */
            goodsId?: string;
            /** @description 上门服务已开启电子围栏，结算须地图选点 */
            serviceAreaRequired?: boolean;
            /**
             * Format: int32
             * @description 服务时长分钟
             */
            serviceDurationMinutes?: number;
            /** @description 服务模式 IN_STORE,ON_SITE */
            serviceModes?: string;
            /** @description 是否展示剩余可约数量 */
            showRemainingQty?: boolean;
            /** @description 时段划分模式 AUTO/CUSTOM */
            slotDivisionMode?: string;
            /** @description 时段模板列表 */
            slotTemplates?: components["schemas"]["AppointmentSlotTemplate"][];
            /** @description 店铺 ID */
            storeId?: string;
            /** @description 关联系统表单 ID */
            systemFormId?: string;
            /** @description 关联表单快照 JSON */
            systemFormSnapshot?: string;
        };
        /** @description 预约时段库存 */
        AppointmentSlotStockVO: {
            /**
             * Format: int32
             * @description 剩余可约数量
             */
            availableQty?: number;
            /**
             * Format: int32
             * @description 可约数量
             */
            capacity?: number;
            /** @description 时段库存ID */
            id?: string;
            /** @description 是否展示剩余可约数量 */
            showRemainingQty?: boolean;
            /** @description SKU ID */
            skuId?: string;
            /**
             * Format: date-time
             * @description 预约日期
             */
            slotDate?: string;
            /** @description 时段结束 */
            slotEndTime?: string;
            /** @description 时段开始 */
            slotStartTime?: string;
        };
        /** @description 预约时段模板 */
        AppointmentSlotTemplate: {
            /** Format: int32 */
            capacity?: number;
            enabled?: boolean;
            goodsId?: string;
            skuId?: string;
            slotEndTime?: string;
            slotStartTime?: string;
            /** Format: int32 */
            sortOrder?: number;
            storeId?: string;
        };
        /** @description 预约核销码视图 */
        AppointmentVerificationCodeVO: {
            /** @description 核销码 */
            code?: string;
            /** @description 核销码ID */
            id?: string;
            /**
             * Format: int32
             * @description 序号
             */
            seqNo?: number;
            /** @description 核销服务人员ID */
            staffId?: string;
            /** @description 核销服务人员姓名 */
            staffName?: string;
            /** @description 状态 UNUSED/USED/VOIDED */
            status?: string;
            /**
             * Format: date-time
             * @description 核销时间
             */
            verifiedTime?: string;
        };
        /** @description app版本控制 */
        AppVersion: {
            /** @description 更新内容 */
            content?: string;
            /** @description 下载地址 */
            downloadUrl?: string;
            /** @description 是否强制更新 */
            forceUpdate?: boolean;
            /** @description 类型 */
            type?: string;
            /** @description 版本号 */
            version?: string;
            /** @description 版本名称 */
            versionName?: string;
            /**
             * Format: date-time
             * @description 版本更新时间
             */
            versionUpdateDate?: string;
        };
        /** @description 文章 */
        Article: {
            /** @description 分类id */
            categoryId: string;
            /** @description 文章内容 */
            content: string;
            /** @description 状态 */
            openStatus?: boolean;
            /**
             * Format: int32
             * @description 文章排序
             */
            sort?: number;
            /** @description 文章标题 */
            title: string;
            /** @description 类型 */
            type?: string;
        };
        ArticleCategoryVO: {
            /** @description 分类名称 */
            articleCategoryName: string;
            /** @description 子菜单 */
            children?: components["schemas"]["ArticleCategoryVO"][];
            /**
             * Format: int32
             * @description 层级
             */
            level?: number;
            /** @description 父分类ID */
            parentId?: string;
            /**
             * Format: int32
             * @description 排序
             */
            sort: number;
            /** @description 类型 */
            type?: string;
        };
        ArticleSearchParams: {
            /** @description 分类ID */
            categoryId?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 排序字段 */
            sort?: string;
            /** @description 标题 */
            title?: string;
            /** @description 分类类型 */
            type?: string;
        };
        ArticleVO: {
            /** @description 分类名称 */
            articleCategoryName?: string;
            /** @description 文章ID */
            id?: string;
            /** @description 开启状态 */
            openStatus?: boolean;
            /**
             * Format: int32
             * @description 文章排序
             */
            sort?: number;
            /** @description 文章标题 */
            title?: string;
        };
        AuthToken: {
            accessCode?: string;
            accessToken?: string;
            /** Format: int32 */
            expireIn?: number;
            openId?: string;
            refreshToken?: string;
            scope?: string;
            uid?: string;
            unionId?: string;
        };
        /** @description 商品品牌 */
        Brand: {
            /** @description 品牌图标 */
            logo: string;
            /** @description 品牌名称 */
            name: string;
        };
        /** @description 卡密信息 */
        CardKeyVO: {
            /**
             * Format: date-time
             * @description 发卡时间
             */
            allocatedTime?: string;
            /** @description 卡号 */
            cardNo?: string;
            /** @description 卡密明文 */
            cardSecret?: string;
            /** @description 状态 */
            status?: string;
        };
        /** @description 购物车sku信息 */
        CartSkuVO: {
            /**
             * @description 购物车类型
             * @enum {string}
             */
            cartType?: "CART" | "BUY_NOW" | "VIRTUAL" | "PINTUAN" | "POINTS" | "KANJIA";
            /** @description 是否选中，要去结算 */
            checked?: boolean;
            /** @description 配送方式 */
            deliveryMethod?: string;
            distributionGoods?: components["schemas"]["DistributionGoods"];
            /** @description 购物车商品错误消息 */
            errorMessage?: string;
            goodsSku?: components["schemas"]["GoodsSku"];
            /** @description 是否失效 */
            invalid?: boolean;
            /** @description 是否免运费 */
            isFreeFreight?: boolean;
            /** @description 是否可配送 */
            isShip?: boolean;
            /** @description 砍价ID */
            kanjiaId?: string;
            notFilterPromotionMap?: {
                [key: string]: unknown;
            };
            /**
             * Format: int32
             * @description 购买数量
             */
            num?: number;
            /** @description 拼团id 如果是拼团购买 此值为拼团活动id，当pintuanId为空，则表示普通购买（或者拼团商品，单独购买） */
            pintuanId?: string;
            /**
             * Format: int64
             * @description 积分购买 积分数量
             */
            point?: number;
            /** @description 积分兑换ID */
            pointsId?: string;
            /** @description 此商品价格流水计算 */
            priceDetailDTO?: components["schemas"]["PriceDetailDTO"];
            /** @description 此商品价格展示 */
            priceDetailVO?: components["schemas"]["PriceDetailVO"];
            /** @description 商品促销活动集合，key 为 促销活动类型，value 为 促销活动实体信息 */
            promotionMap?: {
                [key: string]: unknown;
            };
            /** @description 购买时的成交价（元） */
            purchasePrice?: number;
            sn?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家姓名 */
            storeName?: string;
            /** @description 小计（元） */
            subTotal?: number;
            /** @description 单价（元） */
            utilPrice?: number;
        };
        /** @description 购物车展示信息 */
        CartVO: {
            /** @description 可领取的优惠券列表 */
            canReceiveCoupon?: components["schemas"]["CouponVO"][];
            /** @description 购物车页展示时，店铺内的商品是否全选状态.1为店铺商品全选状态,0位非全选 */
            checked?: boolean;
            checkedSkuList?: components["schemas"]["CartSkuVO"][];
            /** @description 使用的优惠券列表 */
            couponList?: components["schemas"]["MemberCoupon"][];
            /** @description 配送方式 */
            deliveryMethod?: string;
            /** @description 满优惠活动 */
            fullDiscount?: components["schemas"]["FullDiscountVO"];
            /** @description 当前店铺参与的满优惠活动列表 */
            fullDiscountList?: components["schemas"]["FullDiscountVO"][];
            /** @description 满优惠促销的商品 */
            fullDiscountSkuIds?: string[];
            /** @description 赠送优惠券列表 */
            giftCouponList?: string[];
            /** @description 满赠活动命中的赠品明细列表（含赠送件数） */
            giftItemList?: components["schemas"]["FullDiscountGiftItem"][];
            /** @description 赠品列表 */
            giftList?: string[];
            /**
             * Format: int32
             * @description 赠送积分
             */
            giftPoint?: number;
            /**
             * Format: int32
             * @description 购物车商品数量
             */
            goodsNum?: number;
            /** @description 是否满优惠 */
            isFull?: boolean;
            /** @description 此商品价格流水计算 */
            priceDetailDTO?: components["schemas"]["PriceDetailDTO"];
            /** @description 此商品价格展示 */
            priceDetailVO?: components["schemas"]["PriceDetailVO"];
            /** @description 已参与的的促销活动提示，直接展示给客户 */
            promotionNotice?: string;
            /** @description 购物车备注 */
            remark?: string;
            /** @description 购物车中的产品列表 */
            skuList?: components["schemas"]["CartSkuVO"][];
            /** @description sn */
            sn?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家姓名 */
            storeName?: string;
            /**
             * Format: double
             * @description 重量
             */
            weight?: number;
        };
        CategoryVO: {
            /** @description 分类关联的品牌列表 */
            brandList?: components["schemas"]["Brand"][];
            /** @description 子分类列表 */
            children?: components["schemas"]["CategoryVO"][];
            /**
             * Format: double
             * @description 佣金比例
             */
            commissionRate?: number;
            /** @description 分类图标 */
            image?: string;
            /**
             * Format: int32
             * @description 层级, 从0开始
             */
            level: number;
            /** @description 分类名称 */
            name: string;
            /** @description 父id, 根节点为0 */
            parentId: string;
            /** @description 父节点名称 */
            parentTitle?: string;
            /** @description 排序值 */
            sortOrder: number;
            /** @description 是否支持频道 */
            supportChannel?: boolean;
        };
        /** @description 直播商品 */
        Commodity: {
            /** @description 审核单ID */
            auditId?: string;
            /** @description 审核状态 */
            auditStatus?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 图片 */
            goodsImage?: string;
            /**
             * Format: int32
             * @description 微信程序直播商品ID
             */
            liveGoodsId?: number;
            /** @description 商品名称 */
            name?: string;
            /** @description 价格（元） */
            price?: number;
            /** @description 价格2（元） */
            price2?: number;
            /**
             * Format: int32
             * @description 价格类型
             */
            priceType?: number;
            /** @description 规格ID */
            skuId?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 商品详情页的小程序路径 */
            url?: string;
        };
        ConnectAuthUser: {
            avatar?: string;
            blog?: string;
            company?: string;
            /** @enum {string} */
            connectEnum?: "WECHAT" | "WECHAT_PC" | "QQ" | "ALIPAY" | "WEIBO";
            email?: string;
            /** @enum {string} */
            gender?: "MALE" | "FEMALE" | "UNKNOWN";
            location?: string;
            nickname?: string;
            phone?: string;
            rawUserInfo?: {
                empty?: boolean;
            } & {
                [key: string]: unknown;
            };
            remark?: string;
            /** @enum {string} */
            source?: "QQ" | "WEIBO" | "WECHAT" | "ALIPAY" | "APPLE";
            token?: components["schemas"]["AuthToken"];
            /** @enum {string} */
            type?: "H5" | "PC" | "WECHAT_MP" | "APP" | "UNKNOWN";
            username?: string;
            uuid?: string;
        };
        CouponActivityItemVO: {
            /** @description 优惠券活动ID */
            activityId?: string;
            /** @description 消费门槛（元），0表示无门槛 */
            consumeThreshold?: number;
            /**
             * Format: double
             * @description 折扣
             */
            couponDiscount?: number;
            /** @description 优惠券ID */
            couponId?: string;
            /** @description 优惠券名称 */
            couponName?: string;
            /** @description 优惠券类型 */
            couponType?: string;
            /**
             * Format: int32
             * @description 优惠券数量
             */
            num?: number;
            /** @description 面额（元） */
            price?: number;
        };
        /** @description 优惠券礼包详情展示VO */
        CouponPackageVO: {
            /** @description 券礼包活动名称 */
            activityName?: string;
            /** @description 优惠券子项列表 */
            couponItems?: components["schemas"]["CouponActivityItemVO"][];
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime?: string;
            /** @description 当前登录用户是否已领取：true已领取，false未领取 */
            hasReceived?: boolean;
            /** @description 券礼包活动ID */
            id?: string;
            /** @description 活动状态 */
            promotionStatus?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime?: string;
            /** @description 券礼包宣传总面额，单位：元 */
            totalAmount?: number;
        };
        CouponSearchParams: {
            /** @description 优惠券名称 */
            couponName?: string;
            /** @description 活动类型 */
            couponType?: string;
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 优惠券类型，分为免费领取和活动赠送 */
            getType?: string;
            /** @description 活动id */
            id?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 面额,可以为范围，如10_1000 */
            price?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 发行数量,可以为范围，如10_1000 */
            publishNum?: string;
            /** @description 已被领取的数量,可以为范围，如10_1000 */
            receivedNum?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
        };
        /** @description 优惠券 */
        CouponVO: {
            /** @description 消费门槛（元） */
            consumeThreshold?: number;
            /**
             * Format: double
             * @description 折扣
             */
            couponDiscount?: number;
            /**
             * Format: int32
             * @description 领取限制
             */
            couponLimitNum?: number;
            /** @description 优惠券名称 */
            couponName?: string;
            /** @description 优惠券类型 */
            couponType?: string;
            /** @description 活动描述 */
            description?: string;
            /**
             * Format: int32
             * @description 有效期
             */
            effectiveDays?: number;
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /** @description 优惠券类型，分为免费领取和活动赠送 */
            getType?: string;
            /** @description 面额（元） */
            price?: number;
            /** @description 优惠券关联商品集合 */
            promotionGoodsList?: components["schemas"]["PromotionGoods"][];
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /**
             * Format: int32
             * @description 发行数量,如果是0则是不限制
             */
            publishNum?: number;
            /** @description 时间范围类型 */
            rangeDayType?: string;
            /**
             * Format: int32
             * @description 已被领取的数量
             */
            receivedNum?: number;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime: string;
            /**
             * Format: double
             * @description 店铺承担比例,平台发布时可以提供一定返点
             */
            storeCommission?: number;
            /** @description 商家id，如果是平台，这个值为 0 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
            /**
             * Format: int32
             * @description 已被使用的数量
             */
            usedNum?: number;
        };
        /** @description 礼品卡抵扣明细 */
        DeductItem: {
            /** @description 礼品卡卡号 */
            cardNo?: string;
            /** @description 礼品卡ID（凭证ID） */
            credentialId?: string;
            /** @description 本次抵扣金额 */
            deductAmount?: number;
        };
        DiscountPriceItem: {
            /** @description 活动子类型快照，FULL_COUNT_MINUS表示满件减钱；历史记录可为空 */
            activityType?: string;
            /** @description 成交减免金额快照，单位元；保存实际分摊结果，不随活动规则变化重算；历史记录可为空 */
            discountPrice?: number;
            /** @description 优惠所属商品ID，对应li_goods.id */
            goodsId?: string;
            /** @description 优惠来源记录ID，对应promotionTypeEnum指定的活动或会员记录 */
            promotionId?: string;
            promotionName?: string;
            /** @description 成交命中阶梯的规则快照，如满3件减20元；活动后续调整不改变此记录 */
            promotionRule?: string;
            /**
             * @description 成交促销类型，对应PromotionTypeEnum；已退役类型的历史记录读取为null
             * @enum {string}
             */
            promotionTypeEnum?: "PINTUAN" | "SECKILL" | "COUPON" | "PLATFORM_COUPON" | "FULL_DISCOUNT" | "SINGLE_REDUCTION" | "PAID_MEMBER" | "MEMBER_BENEFIT" | "POINTS_GOODS" | "KANJIA" | "COUPON_ACTIVITY";
            /** @description 优惠所属SKU ID，对应li_goods_sku.id */
            skuId?: string;
        };
        /** @description 分销员 */
        Distribution: {
            /** @description 可提现金额，单位元 */
            canRebate?: number;
            /** @description 冻结金额，单位元 */
            commissionFrozen?: number;
            /**
             * Format: int32
             * @description 分销订单数
             */
            distributionOrderCount?: number;
            /** @description 分销订单金额，单位元 */
            distributionOrderPrice?: number;
            /** @description 分销员状态 */
            distributionStatus: string;
            /** @description 分销等级值（1-5，对应等级配置中的等级值） */
            gradeId?: string;
            /** @description 邀请码 */
            inviteCode?: string;
            /**
             * Format: int32
             * @description 累计邀请数
             */
            inviteCount?: number;
            /**
             * Format: date-time
             * @description 正式加入时间
             */
            joinTime?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 上级分销员ID */
            parentDistributionId?: string;
            /** @description 分销总额，单位元 */
            rebateTotal?: number;
            /** @description 累计有效佣金 */
            validCommissionAmount?: number;
            /**
             * Format: int32
             * @description 累计有效客户数
             */
            validCustomerCount?: number;
            /** @description 累计有效销售额 */
            validSalesAmount?: number;
            /** @description 提现冻结金额 */
            withdrawalFrozen?: number;
            /** @description 累计已提现金额 */
            withdrawnTotal?: number;
        };
        /** @description 分销员银行卡 */
        DistributionBankCard: {
            /** @description 银行名称 */
            bankName?: string;
            /** @description 银行卡号 */
            cardNo?: string;
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 收款人姓名 */
            holderName?: string;
            /** @description 是否默认卡 */
            isDefault?: boolean;
        };
        /** @description 分销员银行卡添加DTO */
        DistributionBankCardAddDTO: {
            /** @description 银行名称 */
            bankName: string;
            /** @description 银行卡号 */
            cardNo: string;
            /** @description 收款人姓名 */
            holderName: string;
        };
        DistributionBuyerCustomerDetailVO: {
            /** @description 客单价 */
            averageOrderAmount?: number;
            /** @description 关系ID */
            id?: string;
            /**
             * Format: date-time
             * @description 最后成交时间
             */
            lastTradeTime?: string;
            /** @description 客户头像 */
            memberAvatar?: string;
            /** @description 客户会员ID */
            memberId?: string;
            /** @description 客户手机号 */
            memberMobile?: string;
            /** @description 客户昵称 */
            memberNickname?: string;
            /**
             * Format: int64
             * @description 订单数量
             */
            orderCount?: number;
            /** @description 是否星标 */
            starred?: boolean;
            /** @description 成交金额 */
            tradeAmount?: number;
        };
        DistributionBuyerCustomerPageVO: {
            /**
             * Format: int64
             * @description 当前页
             */
            current?: number;
            /** @description 列表数据 */
            records?: components["schemas"]["DistributionBuyerCustomerVO"][];
            /**
             * Format: int64
             * @description 每页数量
             */
            size?: number;
            /**
             * Format: int64
             * @description 总记录数
             */
            total?: number;
        };
        DistributionBuyerCustomerQueryDTO: {
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /** @description 客户筛选类型 */
            filterType?: string;
            /** @description 手机号或昵称关键词 */
            keyword?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 时间范围类型 */
            rangeType?: string;
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
        };
        DistributionBuyerCustomerVO: {
            /**
             * Format: date-time
             * @description 绑定时间
             */
            bindTime?: string;
            /**
             * Format: date-time
             * @description 到期时间
             */
            expireAt?: string;
            /** @description 关系ID */
            id?: string;
            /** @description 客户头像 */
            memberAvatar?: string;
            /** @description 客户会员ID */
            memberId?: string;
            /** @description 客户手机号 */
            memberMobile?: string;
            /** @description 客户昵称 */
            memberNickname?: string;
            /** @description 是否有效 */
            relationEffective?: boolean;
            /** @description 关系状态 */
            relationStatus?: string;
            /** @description 状态文案 */
            relationStatusText?: string;
            /** @description 是否星标 */
            starred?: boolean;
        };
        DistributionBuyerGradeListVO: {
            /** @description 分销等级列表 */
            grades?: components["schemas"]["DistributionGrade"][];
            /** @description 是否展示各等级规则与权益 */
            upgradeConditionVisible?: boolean;
        };
        DistributionBuyerOrderDetailVO: {
            /** @description 佣金金额 */
            commissionAmount?: number;
            /** @description 佣金标签文案 */
            commissionLabel?: string;
            /**
             * Format: date-time
             * @description 下单时间
             */
            createTime?: string;
            /** @description 发货状态 */
            deliverStatus?: string;
            /** @description 配送方式 */
            deliveryMethod?: string;
            /** @description 实付金额 */
            finalPrice?: number;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品图片 */
            image?: string;
            /** @description 物流公司名称 */
            logisticsName?: string;
            /** @description 物流单号 */
            logisticsNo?: string;
            /** @description 买家名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 商品数量
             */
            num?: number;
            /** @description 子订单编号 */
            orderItemSn?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 订单类型：PROMOTION / INVITE */
            orderType?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            paymentTime?: string;
            /** @description 付款状态 */
            payStatus?: string;
            /** @description 是否已退款 */
            refunded?: boolean;
            /** @description 结算状态文案 */
            settlementStatusText?: string;
            /**
             * @description 结算状态类型
             * @enum {string}
             */
            settlementStatusType?: "SETTLED,PENDING,NOT_SETTLE";
            /**
             * Format: date-time
             * @description 结算时间
             */
            settleTime?: string;
            /** @description 规格 */
            specs?: string;
            /**
             * Format: int32
             * @description 商品总件数
             */
            totalGoodsNum?: number;
            /** @description 订单总价 */
            totalOrderPrice?: number;
        };
        DistributionBuyerOrderPageVO: {
            /**
             * Format: int64
             * @description 当前页
             */
            current?: number;
            /** @description 列表数据 */
            records?: components["schemas"]["DistributionBuyerOrderVO"][];
            /**
             * Format: int64
             * @description 每页数量
             */
            size?: number;
            /**
             * Format: int64
             * @description 总记录数
             */
            total?: number;
            /** @description 佣金合计 */
            totalCommission?: number;
        };
        DistributionBuyerOrderQueryDTO: {
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /** @description 搜索关键词：手机号、订单号、商品名称 */
            keyword?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 订单类型：推广订单/邀请订单 */
            orderType?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 时间范围类型 */
            rangeType?: string;
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
        };
        DistributionBuyerOrderVO: {
            /** @description 佣金金额 */
            commissionAmount?: number;
            /**
             * Format: date-time
             * @description 下单时间
             */
            createTime?: string;
            /** @description 实付金额 */
            finalPrice?: number;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品图片 */
            image?: string;
            /** @description 买家名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 商品数量
             */
            num?: number;
            /** @description 子订单编号 */
            orderItemSn?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 是否已退款 */
            refunded?: boolean;
            /** @description 结算状态文案 */
            settlementStatusText?: string;
            /**
             * @description 结算状态类型
             * @enum {string}
             */
            settlementStatusType?: "SETTLED,PENDING,NOT_SETTLE";
            /**
             * Format: date-time
             * @description 结算时间
             */
            settleTime?: string;
            /** @description 规格 */
            specs?: string;
        };
        DistributionBuyerPerformanceQueryDTO: {
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /** @description 时间范围类型 */
            rangeType?: string;
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
        };
        DistributionBuyerPerformanceVO: {
            /** @description 商品佣金（含待结算） */
            directCommission?: number;
            /** @description 商品佣金待结算 */
            directPending?: number;
            /** @description 邀请奖励待结算 */
            invitePending?: number;
            /** @description 邀请奖励（含待结算） */
            inviteReward?: number;
            /** @description 待结算收益 */
            pendingEarnings?: number;
            /** @description 已结算收益 */
            settledEarnings?: number;
            /**
             * Format: int64
             * @description 累计客户数
             */
            totalCustomers?: number;
            /** @description 累计收益（含待结算） */
            totalEarnings?: number;
            /**
             * Format: int64
             * @description 累计邀请数
             */
            totalInvites?: number;
            /**
             * Format: int64
             * @description 累计推广订单数
             */
            totalOrders?: number;
            /** @description 累计销售额 */
            totalSales?: number;
        };
        /** @description 分销佣金 */
        DistributionCash: {
            /** @description 状态 */
            distributionCashStatus?: string;
            /** @description 分销员id */
            distributionId?: string;
            /** @description 分销员名称 */
            distributionName?: string;
            /** @description 身份证号 */
            idNumber?: string;
            /** @description 客户姓名 */
            name?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            payTime?: string;
            /** @description 分销佣金，单位元 */
            price?: number;
            /** @description 结算银行开户行名称 */
            settlementBankAccountName?: string;
            /** @description 结算银行开户账号 */
            settlementBankAccountNum?: string;
            /** @description 结算银行开户支行名称 */
            settlementBankBranchName?: string;
            /** @description 分销佣金sn */
            sn?: string;
        };
        DistributionFeaturedGoodsItemVO: {
            /** @description 佣金金额（元） */
            commission?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 分销商品ID */
            id?: string;
            /** @description 商品价格（元） */
            price?: number;
            /**
             * Format: int32
             * @description 销量
             */
            salesCount?: number;
            /** @description 规格ID */
            skuId?: string;
            /** @description 规格 */
            specs?: string;
            /** @description 商品图片 */
            thumbnail?: string;
        };
        DistributionFeaturedGoodsSetting: {
            /** @description 分销员个人中心是否展示主推商品 */
            centerVisible?: boolean;
            /** @description 商品默认分享文案 */
            defaultShareText?: string;
            /** @description 商品默认排序 */
            defaultSort?: string;
            /**
             * Format: int32
             * @description 主推商品数量：5或10
             */
            displayCount?: number;
            /** @description 自动匹配规则：HIGHEST_COMMISSION最高佣金 HIGHEST_SALES最高销量 */
            matchRule?: string;
            /** @description 是否展示主推商品销量 */
            showSales?: boolean;
            /** @description 自定义主推商品规格ID列表（按展示顺序） */
            skuIds?: string[];
            /** @description 主推商品来源：AUTO自动匹配 CUSTOM自定义 */
            sourceMode?: string;
        };
        /** @description 分销商品 */
        DistributionGoods: {
            /** @description 审核备注 */
            authRemark?: string;
            /** @description 审核状态 */
            authStatus?: string;
            /** @description 佣金金额，单位元 */
            commission: number;
            /** @description 商品ID */
            goodsId: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品价格，单位元 */
            price?: number;
            /** @description 规格ID */
            skuId: string;
            /** @description 店铺ID */
            storeId: string;
            /** @description 店铺名称 */
            storeName: string;
            /** @description 缩略图路径 */
            thumbnail?: string;
        };
        DistributionGoodsPosterVO: {
            /** @description 小程序葵花码（Base64） */
            qrCode?: string;
            /** @description 分享标识（用于访问归因） */
            shareId?: string;
        };
        DistributionGoodsSearchParams: {
            /** @description 审核状态 */
            authStatus?: string;
            /** @description 品牌ID */
            brandId?: string;
            /** @description 平台类目ID */
            categoryId?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品类型 */
            goodsType?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 排序字段 */
            sort?: string;
            /** @description 排序字段：COMMISSION LATEST SALES PRICE */
            sortField?: string;
            /** @description 排序方向：ASC DESC */
            sortOrder?: string;
            /** @description 店铺分类 */
            storeCategoryPath?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        DistributionGoodsShareVO: {
            /** @description 默认分享文案 */
            defaultShareText?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品卖点 */
            goodsSellingPoint?: string;
            /** @description 商品图片列表 */
            images?: string[];
            /** @description 链接来源：WXMP_URL=小程序短链，H5=H5回退链接 */
            linkSource?: string;
            /** @description 分享链接（H5 完整地址或小程序页面路径） */
            miniProgramLink?: string;
            /** @description 商品价格（元） */
            price?: number;
            /** @description 小程序页面路径（不含域名） */
            sharePath?: string;
            /** @description 商品缩略图 */
            thumbnail?: string;
        };
        DistributionGoodsVO: {
            /** @description 审核备注 */
            authRemark?: string;
            /** @description 审核状态 */
            authStatus?: string;
            /** @description 品牌 */
            brandName?: string;
            /** @description 佣金金额（元） */
            commission?: number;
            /**
             * Format: date-time
             * @description 添加时间
             */
            createTime?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品类型 */
            goodsType?: string;
            /** @description 分销商品ID */
            id?: string;
            /** @description 平台类目 */
            platformCategoryName?: string;
            /** @description 商品价格（元） */
            price?: number;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 规格ID */
            skuId?: string;
            /** @description 商品编号 */
            sn?: string;
            /** @description 规格 */
            specs?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 商品图片 */
            thumbnail?: string;
        };
        /** @description 分销等级 */
        DistributionGrade: {
            /** @description 升级收益额阈值 */
            commissionThreshold?: number;
            /** @description 是否启用收益额升级条件 */
            enableCommissionCondition?: boolean;
            /** @description 是否启用邀请人数升级条件 */
            enableInviteCondition?: boolean;
            /** @description 是否启用销售额升级条件 */
            enableSalesCondition?: boolean;
            /** @description 商品佣金比例（0～1，0.1 表示 10%） */
            goodsCommissionRate?: number;
            /** @description 等级名称 */
            gradeName?: string;
            /** @description 邀请佣金比例（0～1，0.1 表示 10%） */
            inviteCommissionRate?: number;
            /**
             * Format: int32
             * @description 升级邀请人数阈值
             */
            inviteThreshold?: number;
            /** @description 升级销售额阈值 */
            salesThreshold?: number;
            /**
             * Format: int32
             * @description 等级值（1-5，越小等级越低）
             */
            sortOrder?: number;
        };
        DistributionInviteCardVO: {
            /** @description 邀请卡背景图 */
            backgroundImage?: string;
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 邀请码 */
            inviteCode?: string;
            /** @description 头像 */
            memberAvatar?: string;
            /** @description 是否展示头像昵称 */
            memberInfoVisible?: boolean;
            /** @description 展示名称 */
            memberName?: string;
            /** @description 小程序码跳转页面 */
            sharePage?: string;
            /** @description 小程序码 scene 参数 */
            shareScene?: string;
            /** @description 推荐语 */
            slogan?: string;
            /** @description 文字颜色 */
            textColor?: string;
        };
        DistributionInviteeQueryDTO: {
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 时间范围类型 */
            rangeType?: string;
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
        };
        DistributionInviteeVO: {
            /** @description 下级分销员ID */
            childDistributionId?: string;
            /**
             * Format: int32
             * @description 绑客数
             */
            customerCount?: number;
            /**
             * Format: date-time
             * @description 成为下级时间
             */
            effectiveTime?: string;
            /** @description 等级名称 */
            gradeName?: string;
            /** @description 邀请奖励金额 */
            inviteRewardAmount?: number;
            /** @description 头像 */
            memberAvatar?: string;
            /** @description 展示名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 订单数
             */
            orderCount?: number;
            /** @description 销售额 */
            salesAmount?: number;
        };
        DistributionInvitePageVO: {
            /**
             * Format: int64
             * @description 当前页
             */
            current?: number;
            /** @description 列表数据 */
            records?: components["schemas"]["DistributionInviteeVO"][];
            /**
             * Format: int64
             * @description 每页数量
             */
            size?: number;
            /**
             * Format: int64
             * @description 总记录数
             */
            total?: number;
            /** @description 邀请奖励合计 */
            totalInviteReward?: number;
        };
        DistributionParentInfoVO: {
            /** @description 上级分销员ID */
            parentDistributionId?: string;
            /** @description 是否展示上级分销员信息 */
            parentDistributorVisible?: boolean;
            /** @description 上级昵称 */
            parentNickname?: string;
        };
        DistributionPromotionPosterVO: {
            /** @description 海报背景图 */
            backgroundImage?: string;
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 头像 */
            memberAvatar?: string;
            /** @description 是否展示头像昵称 */
            memberInfoVisible?: boolean;
            /** @description 展示名称 */
            memberName?: string;
            /** @description 小程序码跳转页面 */
            sharePage?: string;
            /** @description 小程序码 scene 参数 */
            shareScene?: string;
            /** @description 海报副标题/标语 */
            slogan?: string;
            /** @description 文字颜色 */
            textColor?: string;
        };
        /** @description 分销招募申请 */
        DistributionRecruitApplication: {
            /**
             * Format: date-time
             * @description 协议接受时间
             */
            agreementAcceptTime?: string;
            /** @description 申请时服务协议内容快照（富文本） */
            agreementContent?: string;
            /** @description 申请状态 */
            applicationStatus?: string;
            /** @description 动态填写内容快照(JSON) */
            applyFormSnapshot?: string;
            /** @description 申请来源：MANUAL_ENTRY AUTO_ENTRY ADMIN */
            applySource?: string;
            /** @description 审核方式快照 */
            auditMode?: string;
            /** @description 审核备注 */
            auditRemark?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            auditTime?: string;
            /** @description 审核人ID */
            auditUserId?: string;
            /** @description 原客户绑定分销员ID */
            boundDistributorId?: string;
            /** @description 条件完成快照(JSON) */
            conditionSnapshot?: string;
            /** @description 关联分销员ID */
            distributionId?: string;
            /** @description 会员ID */
            memberId?: string;
            /** @description 分销招募设置ID */
            planId?: string;
            /**
             * Format: int32
             * @description 分销招募设置版本号
             */
            planVersion?: number;
            /** @description 招募邀请方分销员ID */
            recruitInviterId?: string;
            /** @description 招募邀请令牌 */
            recruitToken?: string;
            /** @description 拒绝原因 */
            rejectReason?: string;
        };
        DistributionRecruitApplyDTO: {
            /** @description 是否已同意分销推广服务协议 */
            agreementAccepted?: boolean;
            /** @description 动态填写内容（后台配置什么字段，用户就填什么） */
            formItems?: components["schemas"]["FormItem"][];
            /** @description 招募邀请令牌 */
            recruitToken?: string;
        };
        DistributionRecruitConditionProgressVO: {
            /**
             * Format: int32
             * @description 当前消费笔数
             */
            currentConsumeCount?: number;
            /** @description 当前自购金额 */
            currentSelfPurchaseAmount?: number;
            /** @description 加入条件类型 */
            joinConditionType?: string;
            /**
             * Format: int32
             * @description 消费笔数门槛
             */
            minConsumeCount?: number;
            /** @description 自购金额门槛 */
            minSelfPurchaseAmount?: number;
            /** @description 是否已购买指定商品 */
            purchaseGoodsSatisfied?: boolean;
            /** @description 是否满足条件 */
            satisfied?: boolean;
        };
        DistributionRecruitFieldSetting: {
            /** @description 字段名称 */
            fieldName?: string;
            /** @description 字段类型 */
            fieldType?: string;
            /** @description 字段ID（稳定标识，用于申请提交关联） */
            id?: string;
            /** @description 提示文案 */
            placeholder?: string;
            /** @description 是否必填 */
            required?: boolean;
            /**
             * Format: int32
             * @description 排序值
             */
            sortOrder?: number;
        };
        DistributionRecruitInviterVO: {
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 邀请人头像 */
            memberAvatar?: string;
            /** @description 邀请人昵称 */
            memberName?: string;
        };
        DistributionRecruitPageVO: {
            /** @description 当前会员最新招募申请 */
            currentApplication?: components["schemas"]["DistributionRecruitApplication"];
            /** @description 当前会员分销员状态 */
            distributionStatus?: string;
            /** @description 动态字段 */
            fields?: components["schemas"]["DistributionRecruitFieldSetting"][];
            /** @description 是否展示线上入口 */
            onlineEntryVisible?: boolean;
            /** @description 分销招募设置 */
            plan?: components["schemas"]["DistributionRecruitSetting"];
        };
        DistributionRecruitPlanGoodsItemVO: {
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品价格（元） */
            price?: number;
            /** @description SKU规格信息 */
            simpleSpecs?: string;
            /** @description SKU ID */
            skuId?: string;
            /** @description 商品编码 */
            sn?: string;
            /** @description 商品缩略图 */
            thumbnail?: string;
        };
        DistributionRecruitSetting: {
            /** @description 分销推广服务协议（富文本） */
            agreementContent?: string;
            /** @description 申请方式 */
            applyMode?: string;
            /** @description 审核方式 */
            auditMode?: string;
            /** @description 申请动态字段配置 */
            fields?: components["schemas"]["DistributionRecruitFieldSetting"][];
            /** @description 加入条件类型 */
            joinConditionType?: string;
            /**
             * Format: int32
             * @description 消费笔数门槛
             */
            minConsumeCount?: number;
            /** @description 自购金额门槛 */
            minSelfPurchaseAmount?: number;
            /** @description 是否展示线上招募入口 */
            onlineEntryVisible?: boolean;
            /**
             * Format: int32
             * @description 设置版本号（每次保存递增，申请记录快照用）
             */
            planVersion?: number;
            /** @description 海报背景图 */
            posterBackground?: string;
            /** @description 海报权益文案 */
            posterBenefitText?: string;
            /** @description 海报联系方式 */
            posterContact?: string;
            /** @description 是否启用招募海报 */
            posterEnabled?: boolean;
            /** @description 海报二维码位置配置(JSON) */
            posterQrcodePosition?: string;
            /** @description 海报规则文案 */
            posterRuleText?: string;
            /** @description 海报模板 */
            posterTemplate?: string;
            /** @description 海报标题 */
            posterTitle?: string;
            /** @description 指定商品展示列表 */
            recruitGoods?: components["schemas"]["DistributionRecruitPlanGoodsItemVO"][];
            /** @description 是否需要填写申请信息 */
            requireApplyInfo?: boolean;
            /** @description 是否启用消费笔数门槛 */
            requireConsumeCount?: boolean;
            /** @description 是否启用需购买指定商品 */
            requirePurchaseGoods?: boolean;
            /** @description 是否启用自购金额门槛 */
            requireSelfPurchaseAmount?: boolean;
        };
        /** @description 分销钱包流水 */
        DistributionWalletLog: {
            /** @description 变动后可提现余额 */
            afterCanRebate?: number;
            /** @description 变动后佣金冻结余额 */
            afterCommissionFrozen?: number;
            /** @description 变动后提现冻结余额 */
            afterWithdrawalFrozen?: number;
            /** @description 变动后累计已提现金额 */
            afterWithdrawnTotal?: number;
            /** @description 变动前可提现余额 */
            beforeCanRebate?: number;
            /** @description 变动前佣金冻结余额 */
            beforeCommissionFrozen?: number;
            /** @description 变动前提现冻结余额 */
            beforeWithdrawalFrozen?: number;
            /** @description 变动前累计已提现金额 */
            beforeWithdrawnTotal?: number;
            /** @description 业务单号 */
            bizSn?: string;
            /** @description 业务类型 */
            bizType?: string;
            /** @description 变动金额 */
            changeAmount?: number;
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 幂等键 */
            idempotentKey?: string;
            /** @description 操作者ID */
            operatorId?: string;
            /** @description 备注 */
            remark?: string;
        };
        EvaluationNumberVO: {
            /**
             * Format: int32
             * @description 全部评价
             */
            all?: number;
            /**
             * Format: int32
             * @description 好评数量
             */
            good?: number;
            /**
             * Format: int64
             * @description 有图数量
             */
            haveImage?: number;
            /**
             * Format: int32
             * @description 中评数量
             */
            moderate?: number;
            /**
             * Format: int32
             * @description 差评数量
             */
            worse?: number;
        };
        EvaluationQueryParams: {
            /** @description 评论日期--结束时间 */
            endTime?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * @description 好中差评 , GOOD：好评，MODERATE：中评，WORSE：差评
             * @enum {string}
             */
            grade?: "GOOD" | "MODERATE" | "WORSE";
            /** @description 是否有图 */
            haveImage?: string;
            /** @description ID */
            id?: string;
            /** @description 买家ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 回复状态 */
            replyStatus?: boolean;
            /** @description skuID */
            skuId?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 评论日期--开始时间 */
            startTime?: string;
            /** @description 状态 */
            status?: string;
            /** @description 卖家ID */
            storeId?: string;
            /** @description 卖家名称 */
            storeName?: string;
        };
        ExperienceRuleProgressListVO: {
            /** @description 经验值说明 */
            description?: string;
            /** @description 经验值规则列表 */
            items?: components["schemas"]["ExperienceRuleProgressVO"][];
        };
        ExperienceRuleProgressVO: {
            /** @description 是否已完成 */
            completed?: boolean;
            /**
             * Format: int64
             * @description 已获得经验值
             */
            gainedExperience?: number;
            /**
             * Format: int32
             * @description 限额
             */
            maxValue?: number;
            /** @description 规则编码 */
            ruleKey?: string;
            /** @description 规则名称 */
            ruleName?: string;
            /**
             * Format: int32
             * @description 规则值
             */
            value?: number;
        };
        /** @description 意见反馈 */
        Feedback: {
            /** @description 反馈内容 */
            context: string;
            /** @description 图片，多个图片使用：(，)分割 */
            images?: string;
            /** @description 手机号 */
            mobile?: string;
            /**
             * @description 类型
             * @enum {string}
             */
            type?: "FUNCTION,OPTIMIZE,OTHER";
        };
        FootPrintQueryParams: {
            /** @description 用户Id */
            memberId?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 排序字段 */
            sort?: string;
            /** @description 店铺Id */
            storeId?: string;
        };
        FormItem: {
            /** @description 字段ID */
            fieldId?: string;
            /** @description 填写内容 */
            fieldValue?: string;
        };
        /** @description 满赠阶梯赠品项 */
        FullDiscountGiftItem: {
            /** @description 赠品商品ID */
            goodsId?: string;
            /** @description 赠品名称 */
            goodsName?: string;
            /** @description 赠品商品类型 */
            goodsType?: string;
            /**
             * Format: int32
             * @description 赠送数量（1~10件）
             */
            num?: number;
            /** @description 赠品原价（元） */
            price?: number;
            /** @description 赠品规格简述 */
            simpleSpecs?: string;
            /** @description 赠品SKU ID */
            skuId?: string;
            /** @description 赠品缩略图 */
            thumbnail?: string;
        };
        /** @description 满额活动阶梯规则项 */
        FullDiscountRuleDTO: {
            /** @description 减现金金额（元，最多2位小数，满减及多件优惠为最高档总减额；单品立减为每件减额，不带门槛） */
            fullMinus?: number;
            /** @description 优惠门槛金额（元） */
            fullMoney?: number;
            /**
             * Format: double
             * @description 购买数量门槛（件，仅FULL_COUNT_MINUS有效，2~999999的整数；同活动SKU可混买累计）
             */
            fullNum?: number;
            /**
             * Format: double
             * @description 优惠折扣（0.1~9.9折，仅满折活动有效）
             */
            fullRate?: number;
            /** @description 满赠赠品列表（每阶梯最多3个赠品，每个1~10件） */
            giftItems?: components["schemas"]["FullDiscountGiftItem"][];
        };
        FullDiscountVO: {
            /** @description 活动子类型：FULL_MINUS-满减，FULL_RATE-满折，FULL_GIFT-满赠，FULL_COUNT_MINUS-满件减钱，SINGLE_REDUCTION-单品立减 */
            activityType?: string;
            countMinus?: boolean;
            /** @description 是否赠优惠券 */
            couponFlag?: boolean;
            /** @description 优惠券id */
            couponId?: string;
            /** @description 活动说明 */
            description?: string;
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /** @description 是否包邮 */
            freeFreightFlag?: boolean;
            /** @description 减现金（元） */
            fullMinus?: number;
            /** @description 活动是否减现金 */
            fullMinusFlag?: boolean;
            /** @description 首档优惠门槛金额（元）；多件优惠及单品立减固定为0，实际件数门槛保存在rulesJson.fullNum中 */
            fullMoney?: number;
            /**
             * Format: double
             * @description 打折
             */
            fullRate?: number;
            /** @description 是否打折 */
            fullRateFlag?: boolean;
            /** @description 是否有赠品 */
            giftFlag?: boolean;
            /** @description 赠品id */
            giftId?: string;
            /** @description 赠品skuId */
            giftSkuId?: string;
            /** @description 赠品名称 */
            giftSkuName?: string;
            /** @description 赠品路径 */
            giftSkuThumbnail?: string;
            /**
             * Format: int32
             * @description 赠送多少积分
             */
            point?: number;
            /** @description 是否赠送积分 */
            pointFlag?: boolean;
            /** @description 促销关联的商品列表 */
            promotionGoodsList?: components["schemas"]["PromotionGoods"][];
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /** @description 阶梯规则列表（1~3级） */
            ruleList?: components["schemas"]["FullDiscountRuleDTO"][];
            /** @description 阶梯规则JSON列表（最多3级） */
            rulesJson?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime: string;
            /** @description 商家id，如果是平台，这个值为 0 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
            /** @description 活动标题 */
            title?: string;
        };
        /** @description 会员绑定礼品卡参数 */
        GiftCardCashBindDTO: {
            /** @description 卡号 */
            cardNo: string;
            /** @description 兑换码/卡密 */
            cardSecret: string;
        };
        /** @description 会员礼品卡分页查询 */
        GiftCardCashMemberCardSearchParams: {
            /** @description 会员礼品卡状态：AVAILABLE/UNAVAILABLE/PENDING_ACTIVATION */
            memberCardStatus?: string;
        };
        /** @description 会员礼品卡分页VO */
        GiftCardCashMemberCardVO: {
            /** @description 激活会员ID */
            activateMemberId?: string;
            /**
             * Format: date-time
             * @description 激活时间（激活后方可使用）
             */
            activateTime?: string;
            /** @description 活动ID */
            activityId?: string;
            /** @description 当前余额（人民币元） */
            balance?: number;
            /**
             * Format: date-time
             * @description 绑定时间（用户兑换/领卡时写入）
             */
            bindTime?: string;
            /** @description 卡号 */
            cardNo?: string;
            /** @description 卡密 */
            cardSecret?: string;
            /** @description 卡类型快照：CASH 现金卡、PICKUP 提货卡；由活动写入，不允许买家指定 */
            cardType?: string;
            /** @description 制卡批次ID */
            createBatchId?: string;
            /**
             * Format: date-time
             * @description 卡到期时间（按活动有效期规则计算）
             */
            expireTime?: string;
            /** @description 单卡面额（人民币元）；现金卡保留发行面额，提货卡固定为零 */
            faceValue?: number;
            /** @description 礼品卡名称 */
            giftCardName?: string;
            /** @description 发卡批次ID */
            issueBatchId?: string;
            /** @description 会员礼品卡状态：AVAILABLE/UNAVAILABLE/PENDING_ACTIVATION */
            memberCardStatus?: string;
            /** @description 绑定会员ID */
            memberId?: string;
            /**
             * Format: int32
             * @description 本卡一次应兑换的 SKU 种数，每种一件
             */
            pickupCount?: number;
            /** @description 提货卡兑换方式：ONE、ALL、ANY */
            pickupMode?: string;
            /** @description 成功兑换的 li_trade.sn；一次核销后取消不恢复，重试返回原交易 */
            pickupTradeSn?: string;
            /**
             * @description 凭证状态：UNISSUED 未发卡、BOUND 已绑定、VOIDED 作废、EXPIRED 过期、REDEEMED 提货已用；提货已用不可恢复
             * @enum {string}
             */
            status?: "UNISSUED" | "BOUND" | "VOIDED" | "EXPIRED" | "REDEEMED";
        };
        /** @description 满赠电子卡券赠品子单摘要 */
        GiftECouponOrderSummaryVO: {
            /** @description 是否已发卡（与 cardKeys 非空一致） */
            cardKeyDelivered?: boolean;
            /** @description 履约说明（失败原因或待发放提示） */
            cardKeyFulfillMessage?: string;
            /** @description 卡密履约状态 PENDING/DELIVERED/FAILED */
            cardKeyFulfillStatus?: string;
            /** @description 已发放卡密（仅 DELIVERED 时有值） */
            cardKeys?: components["schemas"]["CardKeyVO"][];
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 赠品子单编号 */
            orderSn?: string;
            /** @description 子单状态 */
            orderStatus?: string;
            /** @description 主单编号 */
            parentOrderSn?: string;
            /** @description SKU ID */
            skuId?: string;
        };
        /** @description 商品 */
        Goods: {
            /** @description 审核状态 */
            authFlag?: string;
            /** @description 审核信息 */
            authMessage?: string;
            /** @description 品牌id */
            brandId?: string;
            /**
             * Format: int32
             * @description 购买数量
             */
            buyCount?: number;
            /** @description 分类path */
            categoryPath?: string;
            /**
             * Format: int32
             * @description 评论数量
             */
            commentNum?: number;
            /** @description 商品名称 */
            goodsName: string;
            /** @description 商品类型 */
            goodsType: string;
            /** @description 计量单位 */
            goodsUnit?: string;
            /** @description 商品视频 */
            goodsVideo?: string;
            /**
             * Format: double
             * @description 商品好评率
             */
            grade?: number;
            /** @description 详情 */
            intro?: string;
            /** @description 上架状态 */
            marketEnable?: string;
            /** @description 商品移动端详情 */
            mobileIntro?: string;
            /** @description 原图路径 */
            original?: string;
            /** @description 商品价格（元） */
            price: number;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 是否为推荐商品 */
            recommend: boolean;
            /**
             * @description 销售模式（兼容字段，固定零售）
             * @enum {string}
             */
            salesModel?: "RETAIL";
            /** @description 计划下架原因 */
            scheduledDownReason?: string;
            /**
             * Format: date-time
             * @description 计划下架时间（到秒，yyyy-MM-dd HH:mm:ss）
             */
            scheduledDownTime?: string;
            /** @description 计划上架原因 */
            scheduledUpperReason?: string;
            /**
             * Format: date-time
             * @description 计划上架时间（到秒，yyyy-MM-dd HH:mm:ss）
             */
            scheduledUpperTime?: string;
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 卖点 */
            sellingPoint?: string;
            /** @description 小图路径 */
            small?: string;
            /** @description SPU编码 */
            spuSn?: string;
            /** @description 店铺分类id */
            storeCategoryPath?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家名字 */
            storeName?: string;
            /** @description 运费模板id */
            templateId?: string;
            /** @description 缩略图路径 */
            thumbnail?: string;
            /** @description 下架原因 */
            underMessage?: string;
        };
        GoodsArrivalStateVO: {
            /** @description 当前会员是否有本 SKU 的有效登记 */
            registered?: boolean;
        };
        GoodsIndex: {
            attrList?: components["schemas"]["GoodsSearchAttribute"][];
            /** @description 审核状态 */
            authFlag?: string;
            /** @description 品牌id */
            brandId?: string;
            /** 品牌名称 */
            brandName?: string;
            /** 品牌图片地址 */
            brandUrl?: string;
            /**
             * Format: int32
             * @description 销量
             */
            buyCount?: number;
            /** 分类名称path */
            categoryNamePath?: string;
            /** @description 分类path */
            categoryPath?: string;
            /**
             * Format: int32
             * @description 评价数量
             */
            commentNum?: number;
            /** @description 商品Id */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品类型 */
            goodsType: string;
            /** @description 商品视频 */
            goodsVideo?: string;
            /**
             * Format: double
             * @description 好评率
             */
            grade?: number;
            /**
             * Format: int32
             * @description 好评数量
             */
            highPraiseNum?: number;
            /** @description 商品skuId */
            id?: string;
            /** @description 详情 */
            intro?: string;
            /** @description 上架状态 */
            marketEnable?: string;
            /** @description 划线价(市场价,取SKU成本价字段)（元） */
            marketPrice?: number;
            /** @description 商品移动端详情 */
            mobileIntro?: string;
            originPromotionMap?: {
                [key: string]: unknown;
            };
            /**
             * Format: int32
             * @description 积分商品需要使用的积分
             */
            point?: number;
            /** @description 商品价格（元） */
            price?: number;
            promotionMap?: {
                [key: string]: unknown;
            };
            /** @description 商品促销活动集合JSON，key 为 促销活动类型，value 为 促销活动实体信息 */
            promotionMapJson?: string;
            /** @description 促销价（元） */
            promotionPrice?: number;
            /** @description 是否为推荐商品 */
            recommend?: boolean;
            /**
             * Format: date-time
             * @description 商品发布时间
             */
            releaseTime?: string;
            /** @description 销售模式 */
            salesModel?: string;
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 卖点 */
            sellingPoint?: string;
            /**
             * Format: int32
             * @description 商品sku基础分数
             */
            skuSource: number;
            /** @description 小图 */
            small?: string;
            /** @description 商品编号 */
            sn?: string;
            /** 店铺分类名称 */
            storeCategoryNamePath?: string;
            /** @description 店铺分类id */
            storeCategoryPath?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家名称 */
            storeName?: string;
            /** @description 缩略图 */
            thumbnail?: string;
        };
        /** @description 商品参数列表 */
        GoodsParamsItemDTO: {
            /**
             * Format: int32
             * @description 是否可索引，0 不索引 1 索引
             */
            isIndex?: number;
            /** @description 参数ID */
            paramId?: string;
            /** @description 参数名字 */
            paramName?: string;
            /** @description 参数值 */
            paramValue?: string;
            /**
             * Format: int32
             * @description 是否必填，0 不显示 1 显示
             */
            required?: number;
            /**
             * Format: int32
             * @description 排序
             */
            sort?: number;
        };
        GoodsRelatedInfo: {
            brands?: components["schemas"]["SelectorOptions"][];
            categories?: components["schemas"]["SelectorOptions"][];
            paramOptions?: components["schemas"]["ParamOptions"][];
        };
        GoodsSearchAttribute: {
            name?: string;
            nameId?: string;
            /** Format: int32 */
            sort?: number;
            /** Format: int32 */
            type?: number;
            value?: string;
            valueId?: string;
        };
        GoodsSearchDTO: {
            /** @description 品牌,可以多选 品牌Id@品牌Id@品牌Id */
            brandId?: string;
            /** @description 分类 */
            categoryId?: string;
            /** @description 当前商品skuId,根据当前浏览的商品信息来给用户推荐可能喜欢的商品。当前 MySQL 搜索未实现，传入无效 */
            currentGoodsId?: string;
            /** @description 商品类型 */
            goodsType?: string;
            /** 商品Ids */
            ids?: string;
            /** @description 关键字 */
            keyword?: string;
            /** @description 规格项列表。当前 MySQL 搜索未实现，传入无效 */
            nameIds?: string[];
            /** @description 除了当前商品类型之外 */
            neGoodsType?: string;
            /** @description 除了销售模式当前销售模式之外 */
            neSalesModel?: string;
            /**
             * @description 价格
             * @example 10_30
             */
            price?: string;
            /** @description 促销活动id。当前 MySQL 搜索未实现，传入无效 */
            promotionsId?: string;
            /** @description 促销活动类型。当前 MySQL 搜索未实现，传入无效 */
            promotionType?: string;
            /**
             * @description 属性:参数名_参数值@参数名_参数值
             * @example 屏幕类型_LED@屏幕尺寸_15英寸
             */
            prop?: string;
            /** @description 是否为推荐商品 */
            recommend?: boolean;
            /** @description 销售模式 */
            salesModel?: string;
            /** @description 商家分组id，搜索店铺商品的时候使用 */
            storeCatId?: string;
            /** @description 卖家id，搜索店铺商品的时候使用 */
            storeId?: string;
        };
        GoodsSearchParams: {
            /** @description 预警库存 */
            alertQuantity?: boolean;
            /** @description 审核状态 */
            authFlag?: string;
            /** @description 品牌ID */
            brandId?: string;
            /** @description 分类path */
            categoryPath?: string;
            /** @description 创建结束时间 */
            endDate?: string;
            /**
             * Format: int32
             * @description 销量下限
             */
            geBuyCount?: number;
            /**
             * Format: int32
             * @description 库存数量
             */
            geQuantity?: number;
            /** @description 商品编号 */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品状态 */
            goodsStatus?: string;
            /** @description 商品类型 */
            goodsType?: string;
            /** @description 商品分组ID */
            groupId?: string;
            /** @description 商品编号 */
            id?: string;
            /** @description 商品编号 */
            ids?: string[];
            /**
             * Format: int32
             * @description 销量上限
             */
            leBuyCount?: number;
            /**
             * Format: int32
             * @description 库存数量
             */
            leQuantity?: number;
            /** @description 上下架状态 */
            marketEnable?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 价格,可以为范围，如10_1000 */
            price?: string;
            /** @description 是否为推荐商品 */
            recommend?: boolean;
            /** @description 销售模式 */
            salesModel: string;
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 规格简短信息 */
            simpleSpecs?: string;
            /** @description 商品规格ID */
            skuId?: string;
            /** @description 商品规格ID集合 */
            skuIds?: string[];
            /** @description SKU名称 */
            skuName?: string;
            /** @description SKU货号 */
            skuSn?: string;
            /** @description 商品规格货号 */
            sn?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 创建开始时间 */
            startDate?: string;
            /** @description 店铺分类id */
            storeCategoryPath?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 卖家名字 */
            storeName?: string;
            /** @description 是否已设置虚拟销量：true 大于0，false 为0或空，不传查询全部 */
            virtualSalesSet?: boolean;
        };
        /** @description 商品SKU */
        GoodsSku: {
            /**
             * Format: int32
             * @description 预警数量
             */
            alertQuantity?: number;
            /** @description 审核状态 */
            authFlag?: string;
            /** @description 审核信息 */
            authMessage?: string;
            /** @description 大图路径 */
            big?: string;
            /** @description 品牌id */
            brandId?: string;
            /**
             * Format: int32
             * @description 购买数量
             */
            buyCount?: number;
            /** @description 分类path */
            categoryPath?: string;
            /**
             * Format: int32
             * @description 评论数量
             */
            commentNum?: number;
            /** @description 成本价格（元） */
            cost?: number;
            /** @description 配送模版id */
            freightTemplateId?: string;
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品类型 */
            goodsType: string;
            /** @description 计量单位 */
            goodsUnit?: string;
            /** @description 商品视频 */
            goodsVideo?: string;
            /**
             * Format: double
             * @description 商品好评率
             */
            grade?: number;
            /** @description 商品详情 */
            intro?: string;
            /** @description 上架状态 */
            marketEnable?: string;
            /** @description 商品移动端详情 */
            mobileIntro?: string;
            /** @description 原图路径 */
            original?: string;
            /** @description 商品价格（元） */
            price?: number;
            /** @description 是否是促销商品 */
            promotionFlag?: boolean;
            /** @description 促销价（元） */
            promotionPrice?: number;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 是否为推荐商品 */
            recommend: boolean;
            /**
             * @description 销售模式（兼容字段，固定零售）
             * @enum {string}
             */
            salesModel?: "RETAIL";
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 卖点 */
            sellingPoint?: string;
            /** @description 规格信息 */
            simpleSpecs?: string;
            /** @description 小图路径 */
            small?: string;
            /** @description 商品编号 */
            sn?: string;
            /** @description 店铺分类id */
            storeCategoryPath?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家名字 */
            storeName?: string;
            /** @description 运费模板id */
            templateId?: string;
            /** @description 缩略图路径 */
            thumbnail?: string;
            /** @description 下架原因 */
            underMessage?: string;
            /**
             * Format: int32
             * @description 浏览数量
             */
            viewCount?: number;
            /**
             * Format: int32
             * @description 虚拟销量
             */
            virtualSales?: number;
            /**
             * Format: double
             * @description 重量
             */
            weight?: number;
        };
        GoodsSkuVO: {
            /**
             * Format: int32
             * @description 预警数量
             */
            alertQuantity?: number;
            /** @description 审核状态 */
            authFlag?: string;
            /** @description 审核信息 */
            authMessage?: string;
            /** @description 大图路径 */
            big?: string;
            /** @description 品牌id */
            brandId?: string;
            /**
             * Format: int32
             * @description 购买数量
             */
            buyCount?: number;
            /** @description 分类path */
            categoryPath?: string;
            /**
             * Format: int32
             * @description 评论数量
             */
            commentNum?: number;
            /** @description 成本价格（元） */
            cost?: number;
            /** @description 配送模版id */
            freightTemplateId?: string;
            /** @description 商品图片 */
            goodsGalleryList?: string[];
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品类型 */
            goodsType: string;
            /** @description 计量单位 */
            goodsUnit?: string;
            /** @description 商品视频 */
            goodsVideo?: string;
            /**
             * Format: double
             * @description 商品好评率
             */
            grade?: number;
            /** @description 商品详情 */
            intro?: string;
            /** @description 上架状态 */
            marketEnable?: string;
            /** @description 商品移动端详情 */
            mobileIntro?: string;
            /** @description 原图路径 */
            original?: string;
            /** @description 商品价格（元） */
            price?: number;
            /** @description 是否是促销商品 */
            promotionFlag?: boolean;
            /** @description 促销价（元） */
            promotionPrice?: number;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 是否为推荐商品 */
            recommend: boolean;
            /**
             * @description 销售模式（兼容字段，固定零售）
             * @enum {string}
             */
            salesModel?: "RETAIL";
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 卖点 */
            sellingPoint?: string;
            /** @description 规格信息 */
            simpleSpecs?: string;
            /** @description 预约时段可约数量（发品回显） */
            slotCapacities?: {
                [key: string]: unknown;
            }[];
            /** @description 小图路径 */
            small?: string;
            /** @description 商品编号 */
            sn?: string;
            /** @description 规格列表 */
            specList?: components["schemas"]["SpecValueVO"][];
            /** @description 店铺分类id */
            storeCategoryPath?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家名字 */
            storeName?: string;
            /** @description 运费模板id */
            templateId?: string;
            /** @description 缩略图路径 */
            thumbnail?: string;
            /** @description 下架原因 */
            underMessage?: string;
            /**
             * Format: int32
             * @description 浏览数量
             */
            viewCount?: number;
            /**
             * Format: int32
             * @description 虚拟销量
             */
            virtualSales?: number;
            /**
             * Format: double
             * @description 重量
             */
            weight?: number;
        };
        GoodsVO: {
            /** @description 预约商品设置（编辑回显） */
            appointmentSettings?: {
                [key: string]: unknown;
            };
            /** @description 预约时段模板（编辑回显） */
            appointmentSlotTemplate?: {
                [key: string]: unknown;
            };
            /** @description 审核状态 */
            authFlag?: string;
            /** @description 审核信息 */
            authMessage?: string;
            /** @description 品牌id */
            brandId?: string;
            /**
             * Format: int32
             * @description 购买数量
             */
            buyCount?: number;
            /** @description 分类名称 */
            categoryName?: string[];
            /** @description 分类path */
            categoryPath?: string;
            /**
             * Format: int32
             * @description 评论数量
             */
            commentNum?: number;
            /** @description 商品图片 */
            goodsGalleryList?: string[];
            /** @description 商品名称 */
            goodsName: string;
            /** @description 商品参数 */
            goodsParamsDTOList?: components["schemas"]["GoodsParamsItemDTO"][];
            /** @description 商品类型 */
            goodsType: string;
            /** @description 计量单位 */
            goodsUnit?: string;
            /** @description 商品视频 */
            goodsVideo?: string;
            /**
             * Format: double
             * @description 商品好评率
             */
            grade?: number;
            /** @description 详情 */
            intro?: string;
            /** @description 上架状态 */
            marketEnable?: string;
            /** @description 商品移动端详情 */
            mobileIntro?: string;
            /** @description 原图路径 */
            original?: string;
            /** @description 商品价格（元） */
            price: number;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 是否为推荐商品 */
            recommend: boolean;
            /**
             * @description 销售模式（兼容字段，固定零售）
             * @enum {string}
             */
            salesModel?: "RETAIL";
            /** @description 计划下架原因 */
            scheduledDownReason?: string;
            /**
             * Format: date-time
             * @description 计划下架时间（到秒，yyyy-MM-dd HH:mm:ss）
             */
            scheduledDownTime?: string;
            /** @description 计划上架原因 */
            scheduledUpperReason?: string;
            /**
             * Format: date-time
             * @description 计划上架时间（到秒，yyyy-MM-dd HH:mm:ss）
             */
            scheduledUpperTime?: string;
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 卖点 */
            sellingPoint?: string;
            /** @description sku列表 */
            skuList?: components["schemas"]["GoodsSkuVO"][];
            /** @description 小图路径 */
            small?: string;
            /** @description SPU编码 */
            spuSn?: string;
            /** @description 店铺分类id */
            storeCategoryPath?: string;
            /** @description 卖家id */
            storeId?: string;
            /** @description 卖家名字 */
            storeName?: string;
            /** @description 运费模板id */
            templateId?: string;
            /** @description 缩略图路径 */
            thumbnail?: string;
            /** @description 下架原因 */
            underMessage?: string;
        };
        ImUserDetailVO: {
            /** @description 客户头像 */
            face?: string;
            /** @description 唯一标识 */
            id?: string;
            /** @description 昵称 */
            nickName?: string;
        };
        IPageAfterSaleVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["AfterSaleVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageAppVersion: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["AppVersion"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageArticleVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["ArticleVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageCouponVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["CouponVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageDistributionCash: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["DistributionCash"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageDistributionGoodsVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["DistributionGoodsVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageDistributionWalletLog: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["DistributionWalletLog"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGiftCardCashMemberCardVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GiftCardCashMemberCardVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGoods: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["Goods"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGoodsIndex: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsIndex"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageKanjiaActivity: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["KanjiaActivity"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageKanjiaActivityGoodsListVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["KanjiaActivityGoodsListVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageKanjiaActivityLog: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["KanjiaActivityLog"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageLiveRoom: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["LiveRoom"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberAddress: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberAddress"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberCoupon: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberCoupon"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberEvaluation: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberEvaluation"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberMessage: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberMessage"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberPointsHistory: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberPointsHistory"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberWithdrawApply: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberWithdrawApply"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageOrderComplaint: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["OrderComplaint"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageOrderReceiptDTO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["OrderReceiptDTO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageOrderSimpleVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["OrderSimpleVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePointsCouponRecord: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["PointsCouponRecord"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePointsCouponVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["PointsCouponVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePointsGoods: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["PointsGoods"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePointsGoodsCategory: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["PointsGoodsCategory"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePromotionGoods: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["PromotionGoods"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageRecharge: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["Recharge"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStoreAddress: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StoreAddress"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStoreVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StoreVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStudioVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StudioVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageWalletLog: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["WalletLog"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        ISqlSegment: {
            sqlSegment?: string;
        };
        /** @description 砍价活动参与对象 */
        KanjiaActivity: {
            /** @description 货品名称 */
            goodsName?: string;
            /** @description 砍价商品id */
            kanjiaActivityGoodsId?: string;
            /** @description 发起砍价活动客户id */
            memberId?: string;
            /** @description 发起砍价活动客户名称 */
            memberName?: string;
            /** @description 砍价最低购买金额（元） */
            purchasePrice?: number;
            /** @description 砍价商品skuId */
            skuId?: string;
            /** @description 砍价活动状态 */
            status?: string;
            /** @description 剩余购买金额（元） */
            surplusPrice?: number;
            /** @description 缩略图 */
            thumbnail?: string;
        };
        KanjiaActivityGoodsListVO: {
            /** @description 货品名称 */
            goodsName?: string;
            /** @description 砍价活动商品id */
            id?: string;
            /** @description 最低购买金额（元） */
            purchasePrice?: number;
            /**
             * Format: int32
             * @description 活动库存
             */
            stock?: number;
            /** @description 缩略图 */
            thumbnail?: string;
        };
        KanjiaActivityGoodsParams: {
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 活动商品 */
            goodsName?: string;
            /** @description 活动id */
            id?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description skuId */
            skuId?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
        };
        KanjiaActivityGoodsVO: {
            /** @description 商品规格详细信息 */
            goodsSku?: components["schemas"]["GoodsSku"];
            /** @description 最低购买金额（元） */
            purchasePrice?: number;
            /**
             * Format: int32
             * @description 活动库存
             */
            stock?: number;
        };
        /** @description 砍价活动日志 */
        KanjiaActivityLog: {
            /** @description 砍价活动参与记录id */
            kanjiaActivityId?: string;
            /** @description 砍价客户头像 */
            kanjiaMemberFace?: string;
            /** @description 砍价客户id */
            kanjiaMemberId?: string;
            /** @description 砍价客户名称 */
            kanjiaMemberName?: string;
            /** @description 砍价金额（元） */
            kanjiaPrice?: number;
            /** @description 剩余购买金额（元） */
            surplusPrice?: number;
        };
        /** @description 砍价活动参与记录查询对象 */
        KanJiaActivityLogQuery: {
            /** @description 砍价发起活动id */
            kanJiaActivityId?: string;
        };
        /** @description 砍价活动参与记录查询对象 */
        KanjiaActivityQuery: {
            /** @description 货品名称 */
            goodsName?: string;
        };
        KanjiaActivitySearchParams: {
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 砍价活动ID */
            id?: string;
            /** @description 砍价商品SkuID */
            kanjiaActivityGoodsId?: string;
            /** @description 邀请活动ID，有值说明是被邀请人 */
            kanjiaActivityId?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 状态 */
            status?: string;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
        };
        /** @description 砍价活动VO */
        KanjiaActivityVO: {
            /** @description 货品名称 */
            goodsName?: string;
            /** @description 是否可以砍价 */
            help?: boolean;
            /** @description 砍价商品id */
            kanjiaActivityGoodsId?: string;
            /** @description 是否已发起砍价 */
            launch?: boolean;
            /** @description 发起砍价活动客户id */
            memberId?: string;
            /** @description 发起砍价活动客户名称 */
            memberName?: string;
            /** @description 是否可购买 */
            pass?: boolean;
            /** @description 砍价最低购买金额（元） */
            purchasePrice?: number;
            /** @description 砍价商品skuId */
            skuId?: string;
            /** @description 砍价活动状态 */
            status?: string;
            /** @description 剩余购买金额（元） */
            surplusPrice?: number;
            /** @description 缩略图 */
            thumbnail?: string;
        };
        /** 直播优惠券 */
        LiveCoupon: {
            /** 优惠券ID */
            couponId?: string;
            /** 优惠券名称 */
            couponName?: string;
            /** @description 优惠券金额（元） */
            couponPrice?: number;
            /** 是否隐藏 */
            hideFlag?: boolean;
            /** 直播间ID */
            liveRoomId?: string;
            /** 直播间名称 */
            liveRoomName?: string;
            /** 是否推荐 */
            recommend?: boolean;
        };
        /** 直播间商品 */
        LiveGoods: {
            /** 是否可购买 */
            canBuyFlag?: boolean;
            /** 商品ID */
            goodsId?: string;
            /** 商品名称 */
            goodsName?: string;
            /** 是否隐藏 */
            hideFlag?: boolean;
            /** 直播流ID */
            liveRoomId?: string;
            /** @description 原价（元） */
            originPrice?: number;
            /**
             * 热度
             * Format: int32
             */
            popularity?: number;
            /** @description 商品价格（元） */
            price?: number;
            /** 是否推荐 */
            recommend?: boolean;
            /**
             * 销售量
             * Format: int32
             */
            salesCount?: number;
            sellOutFlag?: boolean;
            /** 卖点 */
            sellPoint?: string;
            /** SKU ID */
            skuId?: string;
            /** 是否售罄 */
            soldOutFlag?: boolean;
            /** 库存数量 */
            stock?: string;
            /** 店铺ID */
            storeId?: string;
            /** 店铺名称 */
            storeName?: string;
            /** 商品图片 */
            thumbnail?: string;
        };
        /** 直播间消息 */
        LiveMessage: {
            /** 审核状态 */
            authStatus?: string;
            /** IM群ID */
            imGroupId?: string;
            /** 直播名称 */
            liveName?: string;
            /** 直播间ID */
            liveRoomId?: string;
            /** 直播用户ID */
            liveUserId?: string;
            /** 消息内容 */
            message?: string;
            /** 用户头像 */
            userFace?: string;
            /** 用户ID */
            userId?: string;
            /** 用户名 */
            userName?: string;
        };
        /** 直播聚合 */
        LivePollingDataVO: {
            /** 直播商品列表 */
            goodsList?: components["schemas"]["LiveGoods"][];
            /** 直播优惠券配置 */
            liveCoupon?: components["schemas"]["LiveCoupon"][];
            /** 当前用户直播优惠券领取记录 */
            liveCouponReceives?: components["schemas"]["MemberCoupon"][];
            /** 直播详情 */
            liveDetail?: components["schemas"]["LiveRoom"];
        };
        /** 直播间 */
        LiveRoom: {
            /**
             * 真实直播观看人数
             * Format: int64
             */
            actualViewNumber?: number;
            /** 审核标识 是否审核评论 */
            authFlag?: boolean;
            /**
             * 评论人数
             * Format: int32
             */
            commentPeopleNumber?: number;
            /** 直播封面 */
            coverImg?: string;
            /** 直播描述 */
            description?: string;
            /** 展示模式: 0 横屏 1 竖屏 2 三分屏 */
            displayMode?: string;
            /**
             * 直播结束时间
             * Format: date-time
             */
            endTime?: string;
            /**
             * 商品数
             * Format: int32
             */
            goodsCount?: number;
            /** IM群Id */
            imGroupId?: string;
            /** 直播介绍 */
            liveIntroduce?: string;
            /** 直播状态 */
            liveStatus?: string;
            /**
             * 订单数
             * Format: int32
             */
            orderCount?: number;
            /** 拉流地址 */
            pullStreamUrl?: string;
            /** 推流码 */
            pushStreamCode?: string;
            /** 推流服务器 */
            pushStreamServer?: string;
            /** 直播编号 */
            sn?: string;
            /**
             * 直播开始时间
             * Format: date-time
             */
            startTime?: string;
            /** 店铺Id */
            storeId?: string;
            /** 店铺名称 */
            storeName?: string;
            /** 直播标题 */
            title?: string;
            /**
             * 直播评论数
             * Format: int32
             */
            totalComments?: number;
            /**
             * 直播点赞数
             * Format: int32
             */
            totalLikes?: number;
            /**
             * 直播观看人数
             * Format: int32
             */
            viewerCount?: number;
        };
        LiveRoomDetailVO: {
            /**
             * 真实直播观看人数
             * Format: int64
             */
            actualViewNumber?: number;
            /** 审核标识 是否审核评论 */
            authFlag?: boolean;
            /**
             * 评论人数
             * Format: int32
             */
            commentPeopleNumber?: number;
            /** 直播封面 */
            coverImg?: string;
            /** 直播描述 */
            description?: string;
            /** 展示模式: 0 横屏 1 竖屏 2 三分屏 */
            displayMode?: string;
            /**
             * 直播结束时间
             * Format: date-time
             */
            endTime?: string;
            /**
             * 商品数
             * Format: int32
             */
            goodsCount?: number;
            /** IM群Id */
            imGroupId?: string;
            imSdkAppid?: string;
            /** 直播介绍 */
            liveIntroduce?: string;
            /** 直播状态 */
            liveStatus?: string;
            /**
             * 订单数
             * Format: int32
             */
            orderCount?: number;
            /** 拉流地址 */
            pullStreamUrl?: string;
            /** 推流码 */
            pushStreamCode?: string;
            /** 推流服务器 */
            pushStreamServer?: string;
            secretId?: string;
            /** 直播编号 */
            sn?: string;
            /**
             * 直播开始时间
             * Format: date-time
             */
            startTime?: string;
            /** 店铺Id */
            storeId?: string;
            /** 店铺名称 */
            storeName?: string;
            /** 直播标题 */
            title?: string;
            /**
             * 直播评论数
             * Format: int32
             */
            totalComments?: number;
            /**
             * 直播点赞数
             * Format: int32
             */
            totalLikes?: number;
            /**
             * 直播观看人数
             * Format: int32
             */
            viewerCount?: number;
        };
        LiveRoomSearchDTO: {
            /** 结束时间 */
            endTime?: string;
            /**
             * 直播id
             * Format: int32
             */
            liveId?: number;
            /** 直播名称 */
            liveName?: string;
            /** 直播状态 */
            liveStatus?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            queryWrapper?: components["schemas"]["QueryWrapperLiveRoom"];
            /** @description 排序字段 */
            sort?: string;
            /** 开始时间 */
            startTime?: string;
        };
        /** 直播间用户 */
        LiveUser: {
            /** @description 消费金额（元） */
            amount?: number;
            /** 直播流ID */
            liveRoomId?: string;
            /** 禁言标识 */
            muteFlag?: boolean;
            /** 用户头像 */
            userFace?: string;
            /** 用户ID */
            userId?: string;
            /** 用户名 */
            userName?: string;
            /** 用户腾讯云Sig */
            userSig?: string;
            /** 观看时间 */
            watchTime?: string;
        };
        /** @description 物流公司 */
        Logistics: {
            /** @description 物流公司code */
            code: string;
            /** @description 禁用状态 OPEN：开启，CLOSE：禁用 */
            disabled?: string;
            /** @description 物流公司电子面单表单 */
            formItems?: string;
            /** @description 物流公司名称 */
            name: string;
            /** @description 支持电子面单 */
            standBy?: string;
        };
        /** @description 客户 */
        Member: {
            /**
             * Format: date-time
             * @description 客户生日
             */
            birthday?: string;
            /** @description 客户端 */
            clientEnum?: string;
            /** @description 客户状态 */
            disabled?: boolean;
            /**
             * Format: int64
             * @description 经验值数量
             */
            experience?: number;
            /** @description 客户头像 */
            face?: string;
            /** @description 客户等级ID */
            gradeId?: string;
            /** @description 是否开通店铺 */
            haveStore?: boolean;
            /**
             * Format: date-time
             * @description 最后一次登录时间
             */
            lastLoginDate?: string;
            /** @description 手机号码 */
            mobile: string;
            /** @description 昵称 */
            nickName?: string;
            /** @description 客户密码 */
            password?: string;
            /**
             * Format: int64
             * @description 积分数量
             */
            point?: number;
            /** @description 客户地址 */
            region?: string;
            /** @description 客户地址ID */
            regionId?: string;
            /**
             * Format: int32
             * @description 客户性别,1为男，0为女
             */
            sex?: number;
            /** @description 店铺ID */
            storeId?: string;
            /**
             * Format: int64
             * @description 积分总数量
             */
            totalPoint?: number;
            /** @description 客户用户名 */
            username?: string;
        };
        /** @description 客户地址 */
        MemberAddress: {
            /** @description 地址别名 */
            alias?: string;
            /** @description 地址id，'，'分割 */
            consigneeAddressIdPath: string;
            /** @description 地址名称， '，'分割 */
            consigneeAddressPath: string;
            /** @description 详细地址 */
            detail: string;
            /** @description 是否为默认收货地址 */
            isDefault?: boolean;
            /** @description 纬度 */
            lat?: string;
            /** @description 经度 */
            lon?: string;
            /** @description 手机号码 */
            mobile?: string;
            /** @description 收货人姓名 */
            name: string;
        };
        /** @description 客户权益 */
        MemberBenefit: {
            /** @description 扩展配置(JSON)。GIFT_POINT 示例：{"giftPoint":100}；COUPON_PACKAGE 示例：{"coupons":[{"couponId":"优惠券ID","quantity":2}]}，quantity 每券 1-10 */
            benefitConfig?: string;
            /** @description 权益说明 */
            benefitDesc?: string;
            /** @description 权益LOGO地址 */
            benefitLogo?: string;
            /** @description 权益名称 */
            benefitName: string;
            /**
             * Format: int32
             * @description 排序
             */
            benefitSort: number;
            /** @description 状态 OPEN/CLOSE */
            benefitState: string;
            /** @description 权益类型 */
            benefitType?: string;
        };
        /** @description 客户优惠券 */
        MemberCoupon: {
            /** @description 消费门槛（元） */
            consumeThreshold?: number;
            /**
             * Format: date-time
             * @description 核销时间
             */
            consumptionTime?: string;
            /** @description 从哪个模版领取的优惠券 */
            couponId?: string;
            /** @description 活动类型 */
            couponType?: string;
            /**
             * Format: double
             * @description 折扣
             */
            discount?: number;
            /**
             * Format: date-time
             * @description 使用截止时间
             */
            endTime?: string;
            /** @description 优惠券类型，分为免费领取和活动赠送 */
            getType?: string;
            /** @description 领取来源直播间ID */
            liveRoomId?: string;
            /** @description 领取来源直播间名称 */
            liveRoomName?: string;
            /** @description 客户优惠券状态 */
            memberCouponStatus?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 是否是平台优惠券 */
            platformFlag?: boolean;
            /** @description 面额（元） */
            price?: number;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: date-time
             * @description 使用起始时间
             */
            startTime?: string;
            /**
             * Format: double
             * @description 店铺承担比例
             */
            storeCommission?: number;
            /** @description 商家id，如果是平台发送，这个值为 0 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
        };
        MemberCouponDTO: {
            /** @description 已选会员优惠券，对应li_member_coupon记录；资格及抵扣结果以服务端校验为准 */
            memberCoupon?: components["schemas"]["MemberCoupon"];
            /** @description 优惠券分摊基数，值为十进制元金额；购物车键为li_goods_sku.id，整笔跨店结算键为li_store.id；渲染时按当前计价规则刷新 */
            skuDetail?: {
                [key: string]: number;
            };
        };
        MemberCouponSearchParams: {
            /** @description 消费门槛（元） */
            consumeThreshold?: number;
            /** @description 优惠券id */
            couponId?: string;
            /** @description 优惠券名称 */
            couponName?: string;
            /** @description 活动类型 */
            couponType?: string;
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 优惠券类型，分为免费领取和活动赠送 */
            getType?: string;
            /** @description 活动id */
            id?: string;
            /** @description 领取来源直播间ID */
            liveRoomId?: string;
            /** @description 客户优惠券状态 */
            memberCouponStatus?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 面额,可以为范围，如10_1000 */
            price?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
        };
        MemberCouponVO: {
            /** @description 消费门槛（元） */
            consumeThreshold?: number;
            /**
             * Format: date-time
             * @description 核销时间
             */
            consumptionTime?: string;
            /** @description 从哪个模版领取的优惠券 */
            couponId?: string;
            /** @description 优惠券名称 */
            couponName?: string;
            /** @description 活动类型 */
            couponType?: string;
            /**
             * Format: double
             * @description 折扣
             */
            discount?: number;
            /**
             * Format: date-time
             * @description 使用截止时间
             */
            endTime?: string;
            /** @description 优惠券类型，分为免费领取和活动赠送 */
            getType?: string;
            /** @description 领取来源直播间ID */
            liveRoomId?: string;
            /** @description 领取来源直播间名称 */
            liveRoomName?: string;
            /** @description 客户优惠券状态 */
            memberCouponStatus?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 是否是平台优惠券 */
            platformFlag?: boolean;
            /** @description 面额（元） */
            price?: number;
            /** @description 无法使用原因 */
            reason?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: date-time
             * @description 使用起始时间
             */
            startTime?: string;
            /**
             * Format: double
             * @description 店铺承担比例
             */
            storeCommission?: number;
            /** @description 商家id，如果是平台发送，这个值为 0 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
        };
        /** @description 当前客户权益信息 */
        MemberCurrentBenefitVO: {
            /** @description 当前等级绑定的权益列表 */
            benefits?: components["schemas"]["MemberBenefit"][];
            /**
             * Format: int64
             * @description 当前累计经验值，最小为0
             */
            experience?: number;
            /** @description 当前等级信息 */
            grade?: components["schemas"]["MemberGrade"];
            /** @description 当前等级ID */
            gradeId?: string;
            /** @description 是否已处于最高启用等级；未配置当前等级时为false */
            highestGrade?: boolean;
            /** @description 下一启用等级，按经验门槛选择；最高等级时为空 */
            nextGrade?: components["schemas"]["MemberGrade"];
            /**
             * Format: int64
             * @description 距下一等级所差经验值，最高等级时为0
             */
            remainingExperience?: number;
            /**
             * Format: int32
             * @description 当前等级至下一等级的升级进度，整数0～100；最高等级为100
             */
            upgradeProgress?: number;
        };
        MemberEditDTO: {
            /** @description 详细地址 */
            address?: string;
            /**
             * Format: date-time
             * @description 客户生日
             */
            birthday?: string;
            /** @description 客户头像 */
            face?: string;
            /** @description 昵称 */
            nickName: string;
            /** @description 客户地址 */
            region?: string;
            /** @description 客户地址ID */
            regionId?: string;
            /**
             * Format: int32
             * @description 客户性别,1为男，0为女
             */
            sex: number;
        };
        /** @description 客户商品评价 */
        MemberEvaluation: {
            /** @description 评价内容 */
            content: string;
            /**
             * Format: int32
             * @description 物流评分
             */
            deliveryScore?: number;
            /**
             * Format: int32
             * @description 描述评分
             */
            descriptionScore?: number;
            /** @description 商品ID */
            goodsId: string;
            /** @description 商品图片 */
            goodsImage: string;
            /** @description 商品名称 */
            goodsName: string;
            /**
             * @description 好中差评 , GOOD：好评，MODERATE：中评，WORSE：差评
             * @enum {string}
             */
            grade: "GOOD,MODERATE,WORSE";
            /** @description 评论是否有图片 true 有 ,false 没有 */
            haveImage?: boolean;
            /** @description 回复是否有图片 true 有 ,false 没有 */
            haveReplyImage?: boolean;
            /** @description 评价图片 */
            images?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName: string;
            /** @description 客户头像 */
            memberProfile: string;
            /** @description 订单号 */
            orderNo: string;
            /** @description 评价回复 */
            reply?: string;
            /** @description 评价回复图片 */
            replyImage?: string;
            /** @description 回复状态 */
            replyStatus?: boolean;
            /**
             * Format: int32
             * @description 服务评分
             */
            serviceScore?: number;
            /** @description SKU ID */
            skuId: string;
            /** @description 状态  OPEN 正常 ,CLOSE 关闭 */
            status: string;
            /** @description 店铺ID */
            storeId: string;
            /** @description 店铺名称 */
            storeName: string;
            /** @description 是否置顶 */
            top?: boolean;
        };
        MemberEvaluationDTO: {
            /** @description 评论内容 */
            content: string;
            /**
             * Format: int32
             * @description 物流评分
             */
            deliveryScore?: number;
            /**
             * Format: int32
             * @description 描述评分
             */
            descriptionScore?: number;
            /** @description 商品ID */
            goodsId: string;
            /** @description 好中差评价 */
            grade: string;
            /** @description 评论图片 */
            images?: string;
            /** @description 子订单编号 */
            orderItemSn: string;
            /**
             * Format: int32
             * @description 服务评分
             */
            serviceScore?: number;
            /** @description 规格ID */
            skuId: string;
        };
        MemberEvaluationVO: {
            /** @description 评价内容 */
            content: string;
            /**
             * Format: int32
             * @description 物流评分
             */
            deliveryScore?: number;
            /**
             * Format: int32
             * @description 描述评分
             */
            descriptionScore?: number;
            /** @description 评论图片 */
            evaluationImages?: string[];
            /** @description 商品ID */
            goodsId: string;
            /** @description 商品图片 */
            goodsImage: string;
            /** @description 商品名称 */
            goodsName: string;
            /**
             * @description 好中差评 , GOOD：好评，MODERATE：中评，WORSE：差评
             * @enum {string}
             */
            grade: "GOOD,MODERATE,WORSE";
            /** @description 评论是否有图片 true 有 ,false 没有 */
            haveImage?: boolean;
            /** @description 回复是否有图片 true 有 ,false 没有 */
            haveReplyImage?: boolean;
            /** @description 评价图片 */
            images?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName: string;
            /** @description 客户头像 */
            memberProfile: string;
            /** @description 订单号 */
            orderNo: string;
            /** @description 评价回复 */
            reply?: string;
            /** @description 回复评论图片 */
            replyEvaluationImages?: string[];
            /** @description 评价回复图片 */
            replyImage?: string;
            /** @description 回复状态 */
            replyStatus?: boolean;
            /**
             * Format: int32
             * @description 服务评分
             */
            serviceScore?: number;
            /** @description SKU ID */
            skuId: string;
            /** @description 状态  OPEN 正常 ,CLOSE 关闭 */
            status: string;
            /** @description 店铺ID */
            storeId: string;
            /** @description 店铺名称 */
            storeName: string;
            /** @description 是否置顶 */
            top?: boolean;
        };
        /** @description 客户等级 */
        MemberGrade: {
            /** @description 会员权益ID，多个用英文逗号分隔 */
            benefitIds?: string;
            /** @description 等级背景图URL */
            gradeBackground?: string;
            /** @description 等级字体颜色 */
            gradeFontColor?: string;
            /** @description 等级图标URL */
            gradeImage: string;
            /** @description 等级名称 */
            gradeName: string;
            /**
             * Format: int32
             * @description 等级排序
             */
            gradeSort: number;
            /** @description 等级开关 OPEN/CLOSE */
            gradeState: string;
            /** @description 是否默认等级 */
            isDefault?: boolean;
            /**
             * Format: int32
             * @description 所需经验值
             */
            requiredExperience: number;
        };
        /** @description 客户等级详情 */
        MemberGradeDetailVO: {
            /** @description 关联的客户权益列表（顺序与等级 benefitIds 配置一致；买家端列表仅含启用权益） */
            benefits?: components["schemas"]["MemberBenefit"][];
            /** @description 等级基础信息 */
            grade?: components["schemas"]["MemberGrade"];
        };
        /** @description 客户消息 */
        MemberMessage: {
            /** @description 业务记录ID，GOODS_ARRIVAL对应li_goods_sku.id且messageId为li_goods.id，LOTTERY_CLAIM对应li_lottery_claim.id；打开页面仍校验归属及业务状态 */
            businessId?: string;
            /** @description 业务跳转类型：GOODS_ARRIVAL到货商品、LOTTERY_CLAIM抽奖领奖；为空沿用普通站内信行为 */
            businessType?: string;
            /** @description 消息内容 */
            content?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 关联消息id */
            messageId?: string;
            /** @description 状态 */
            status?: string;
            /** @description 消息标题 */
            title?: string;
        };
        /** @description 客户接收消息查询vo */
        MemberMessageQueryVO: {
            /** @description 客户id */
            memberId?: string;
            /** @description 消息id */
            messageId?: string;
            /** @description 状态 */
            status?: string;
            /** @description 消息标题 */
            title?: string;
        };
        /** @description 客户积分历史 */
        MemberPointsHistory: {
            /**
             * Format: int64
             * @description 消费之前积分
             */
            beforePoint?: number;
            /** @description content */
            content?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * Format: int64
             * @description 当前积分
             */
            point?: number;
            /** @description 积分来源 */
            pointSource?: string;
            /** @description 积分类型 */
            pointType?: string;
            /**
             * Format: int64
             * @description 变动积分
             */
            variablePoint?: number;
        };
        MemberPointsHistoryVO: {
            /**
             * Format: int64
             * @description 当前客户积分
             */
            point?: number;
            /**
             * Format: int64
             * @description 累计获得积分
             */
            totalPoint?: number;
        };
        /** @description 客户发票 */
        MemberReceiptAddVO: {
            /**
             * Format: int32
             * @description 是否为默认选项 0：否，1：是
             */
            isDefault?: number;
            /** @description 发票内容 */
            receiptContent?: string;
            /** @description 发票抬头 */
            receiptTitle?: string;
            /** @description 发票类型 */
            receiptType?: string;
            /** @description 纳税人识别号 */
            taxpayerId?: string;
        };
        /** @description 客户发票 */
        MemberReceiptVO: {
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 发票类型 */
            receiptType?: string;
        };
        /** @description 客户签到 */
        MemberSign: {
            /**
             * Format: int32
             * @description 签到日 为数字 从现在减去19700101 的日期
             */
            day?: number;
            /** @description 客户用户ID */
            memberId?: string;
            /** @description 客户用户名 */
            memberName?: string;
            /**
             * Format: int32
             * @description 连续签到天数
             */
            signDay?: number;
        };
        /** @description 客户预存款 */
        MemberWalletVO: {
            /** @description 客户预存款冻结金额,提现使用，单位元 */
            memberFrozenWallet?: number;
            /** @description 客户预存款，单位元 */
            memberWallet?: number;
        };
        /** @description 会员提现申请 */
        MemberWithdrawApply: {
            /** @description 申请提现金额，单位元 */
            applyMoney?: number;
            /** @description 提现状态 */
            applyStatus?: string;
            /** @description 第三方平台账号 */
            connectNumber?: string;
            /** @description 第三方错误消息 */
            errorMessage?: string;
            /** @description 审核备注 */
            inspectRemark?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            inspectTime?: string;
            /** @description 会员id */
            memberId?: string;
            /** @description 会员名称 */
            memberName?: string;
            /** @description 第三方转账单号 */
            outBillNo?: string;
            /** @description 真实姓名 */
            realName?: string;
            /** @description sn */
            sn?: string;
            /** @description 微信等待用户确认信息 */
            wechatPackage?: string;
        };
        /** @description 余额提现记录查询条件 */
        MemberWithdrawApplyQueryVO: {
            /** @description 提现申请状态 */
            applyStatus?: string;
            /** @description 提现申请时间结束日期 */
            endDate?: string;
            /** @description 客户Id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 充值订单编号 */
            sn?: string;
            /** @description 提现申请时间起始日期 */
            startDate?: string;
        };
        MergeSegments: {
            groupBy?: components["schemas"]["ISqlSegment"][];
            having?: components["schemas"]["ISqlSegment"][];
            normal?: components["schemas"]["ISqlSegment"][];
            orderBy?: components["schemas"]["ISqlSegment"][];
            sqlSegment?: string;
        };
        /** @description 订单 */
        Order: {
            /** @description 订单取消原因 */
            cancelReason?: string;
            /** @description 订单是否支持原路退回 */
            canReturn?: boolean;
            /** @description 订单来源 */
            clientType?: string;
            /**
             * Format: date-time
             * @description 完成时间
             */
            completeTime?: string;
            /** @description 地址id，'，'分割 */
            consigneeAddressIdPath?: string;
            /** @description 地址名称， '，'分割 */
            consigneeAddressPath?: string;
            /** @description 详细地址 */
            consigneeDetail?: string;
            /** @description 收件人手机 */
            consigneeMobile?: string;
            /** @description 收件人姓名 */
            consigneeName?: string;
            /** @description 抵扣方式：GIFT_CARD-礼品卡抵扣 */
            deductionMethod?: string;
            /** @description 货运状态 */
            deliverStatus?: string;
            /** @description 配送方式 */
            deliveryMethod?: string;
            /** @description 活动优惠金额，单位元，对应li_order.discount_price，优惠券和礼品卡按价格快照规则另记 */
            discountPrice?: number;
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 现金实付金额，单位元，对应li_order.flow_price，价格明细中的礼品卡抵扣另记 */
            flowPrice?: number;
            /** @description 运费，单位元，对应li_order.freight_price */
            freightPrice?: number;
            /**
             * Format: int32
             * @description 商品数量
             */
            goodsNum?: number;
            /** @description 商品金额合计，单位元，对应li_order.goods_price */
            goodsPrice?: number;
            /** @description 直播间Id */
            liveRoomId?: string;
            /** @description 物流公司CODE */
            logisticsCode?: string;
            /** @description 物流公司名称 */
            logisticsName?: string;
            /** @description 发货单号 */
            logisticsNo?: string;
            /**
             * Format: date-time
             * @description 送货时间
             */
            logisticsTime?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 用户名 */
            memberName?: string;
            /** @description 是否需要发票 */
            needReceipt?: boolean;
            /** @description 订单促销类型 */
            orderPromotionType?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 订单类型 */
            orderType?: string;
            /** @description 是否为其他订单下的订单，如果是则为依赖订单的sn，否则为空 */
            parentOrderSn?: string;
            /** @description 支付方式 */
            paymentMethod?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            paymentTime?: string;
            /** @description 支付方式返回的交易号 */
            payOrderNo?: string;
            /** @description 付款状态 */
            payStatus?: string;
            /** @description 价格价格详情 */
            priceDetail?: string;
            priceDetailDTO?: components["schemas"]["PriceDetailDTO"];
            /** @description 是否为某订单类型的订单，如果是则为订单类型的id，否则为空 */
            promotionId?: string;
            /** @description qrCode  实物为提货码  虚拟货物为账号 */
            qrCode?: string;
            /** @description 第三方付款流水号 */
            receivableNo?: string;
            /** @description 买家订单备注 */
            remark?: string;
            /** @description 卖家订单备注 */
            sellerRemark?: string;
            /** @description 订单编号 */
            sn?: string;
            /** @description 自提点地址经纬度 */
            storeAddressCenter?: string;
            /** @description 自提点电话 */
            storeAddressMobile?: string;
            /** @description 自提点地址 */
            storeAddressPath?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 交易编号 关联Trade */
            tradeSn?: string;
            /** @description 人工改价差额，单位元，正数加价、负数减价，对应li_order.update_price */
            updatePrice?: number;
            /** @description 使用的平台客户优惠券id */
            usePlatformMemberCouponId?: string;
            /** @description 使用的店铺客户优惠券id(,区分) */
            useStoreMemberCouponIds?: string;
            /** @description 提货码 */
            verificationCode?: string;
            /**
             * Format: double
             * @description 订单商品总重量
             */
            weight?: number;
        };
        /** @description 订单交易投诉 */
        OrderComplaint: {
            /** @description 发起时商家审核或终止意见快照；后续售后操作不覆盖 */
            afterSaleRemark?: string;
            /** @description 关联li_after_sale.sn；历史订单投诉为空，不追溯匹配售后 */
            afterSaleSn?: string;
            /** @description 发起时售后状态快照：REFUSE商家拒绝、SELLER_TERMINATION商家终止；历史投诉为空 */
            afterSaleStatus?: string;
            /** @description 申诉商家内容 */
            appealContent?: string;
            /** @description 申诉商家上传的图片 */
            appealImages?: string;
            /**
             * Format: date-time
             * @description 申诉商家时间
             */
            appealTime?: string;
            /** @description 发起时售后申请退款金额快照，单位元；仅供争议处理，不作为退款指令 */
            applyRefundPrice?: number;
            /** @description 仲裁结果 */
            arbitrationResult?: string;
            /** @description 交易投诉状态 */
            complainStatus?: string;
            /** @description 投诉主题 */
            complainTopic?: string;
            /** @description 收货地址 */
            consigneeAddressPath?: string;
            /** @description 收货人手机 */
            consigneeMobile?: string;
            /** @description 收货人 */
            consigneeName?: string;
            /** @description 投诉内容 */
            content?: string;
            /** @description 运费（元） */
            freightPrice?: number;
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品图片 */
            goodsImage?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品价格（元） */
            goodsPrice?: number;
            /** @description 投诉凭证图片 */
            images?: string;
            /** @description 物流单号 */
            logisticsNo?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 新售后投诉为本次售后申请数量；历史订单投诉保持原购买数量口径
             */
            num?: number;
            /** @description 关联li_order_item.sn，由售后单确定；历史订单投诉为空 */
            orderItemSn?: string;
            /** @description 订单金额（元） */
            orderPrice?: number;
            /** @description 订单号 */
            orderSn?: string;
            /**
             * Format: date-time
             * @description 下单时间
             */
            orderTime?: string;
            /** @description sku主键 */
            skuId?: string;
            /** @description 商家id */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
        };
        /** @description 订单交易投诉通信 */
        OrderComplaintCommunication: {
            /** @description 投诉id */
            complainId?: string;
            /** @description 对话内容 */
            content?: string;
            /** @description 所属，买家/卖家 */
            owner?: string;
            /** @description 对话所属id,卖家id/买家id */
            ownerId?: string;
            /** @description 对话所属名称 */
            ownerName?: string;
        };
        OrderComplaintCommunicationVO: {
            /** @description 投诉id */
            complainId?: string;
            /** @description 对话内容 */
            content?: string;
            /** @description 所属，买家/卖家 */
            owner?: string;
            /** @description 对话所属id,卖家id/买家id */
            ownerId?: string;
            /** @description 对话所属名称 */
            ownerName?: string;
        };
        OrderComplaintDTO: {
            /** @description 关联li_after_sale.sn，仅允许投诉当前买家被商家拒绝或终止的售后单 */
            afterSaleSn: string;
            /** @description 投诉主题 */
            complainTopic: string;
            /** @description 投诉内容 */
            content: string;
            /** @description 投诉凭证图片 */
            images?: string;
        };
        OrderComplaintSearchParams: {
            /** @description true仅查未结束投诉，排除CANCEL已撤销和COMPLETE已完成；默认查询全部 */
            activeOnly?: boolean;
            /** @description 精确匹配li_after_sale.sn，历史订单投诉无售后单号 */
            afterSaleSn?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 订单号 */
            orderSn?: string;
            /** @description 交易投诉状态 */
            status?: string;
            /** @description 商家id */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
        };
        OrderComplaintVO: {
            /** @description 发起时商家审核或终止意见快照；后续售后操作不覆盖 */
            afterSaleRemark?: string;
            /** @description 关联li_after_sale.sn；历史订单投诉为空，不追溯匹配售后 */
            afterSaleSn?: string;
            /** @description 发起时售后状态快照：REFUSE商家拒绝、SELLER_TERMINATION商家终止；历史投诉为空 */
            afterSaleStatus?: string;
            /** @description 申诉商家内容 */
            appealContent?: string;
            /** @description 申诉商家上传的图片 */
            appealImages?: string;
            /** @description 申诉商家上传的图片 */
            appealImagesList?: string[];
            /**
             * Format: date-time
             * @description 申诉商家时间
             */
            appealTime?: string;
            /** @description 发起时售后申请退款金额快照，单位元；仅供争议处理，不作为退款指令 */
            applyRefundPrice?: number;
            /** @description 仲裁结果 */
            arbitrationResult?: string;
            /** @description 交易投诉状态 */
            complainStatus?: string;
            /** @description 投诉主题 */
            complainTopic?: string;
            /** @description 收货地址 */
            consigneeAddressPath?: string;
            /** @description 收货人手机 */
            consigneeMobile?: string;
            /** @description 收货人 */
            consigneeName?: string;
            /** @description 投诉内容 */
            content?: string;
            /** @description 运费（元） */
            freightPrice?: number;
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品图片 */
            goodsImage?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品价格（元） */
            goodsPrice?: number;
            /** @description 投诉凭证图片 */
            images?: string;
            /** @description 物流单号 */
            logisticsNo?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 新售后投诉为本次售后申请数量；历史订单投诉保持原购买数量口径
             */
            num?: number;
            /** @description 投诉对话 */
            orderComplaintCommunications?: components["schemas"]["OrderComplaintCommunication"][];
            /** @description 投诉图片 */
            orderComplaintImages?: string[];
            /** @description 关联li_order_item.sn，由售后单确定；历史订单投诉为空 */
            orderItemSn?: string;
            /** @description 订单金额（元） */
            orderPrice?: number;
            /** @description 订单号 */
            orderSn?: string;
            /**
             * Format: date-time
             * @description 下单时间
             */
            orderTime?: string;
            /** @description sku主键 */
            skuId?: string;
            /** @description 商家id */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
        };
        OrderDetailVO: {
            allowOperationVO?: components["schemas"]["AllowOperation"];
            deliverStatusValue?: string;
            deliveryMethodValue?: string;
            /** @description 满赠电子卡券赠品子单 */
            giftECouponOrders?: components["schemas"]["GiftECouponOrderSummaryVO"][];
            order?: components["schemas"]["Order"];
            orderItems?: components["schemas"]["OrderItem"][];
            orderLogs?: components["schemas"]["OrderLog"][];
            orderStatusValue?: string;
            paymentMethodValue?: string;
            payStatusValue?: string;
            /** @description 价格详情 */
            priceDetail?: string;
            receipt?: components["schemas"]["Receipt"];
        };
        /** @description 子订单 */
        OrderItem: {
            /** @description 售后状态 */
            afterSaleStatus?: string;
            /** @description 是否已发卡 */
            cardKeyDelivered?: boolean;
            /** @description 卡密履约说明 */
            cardKeyFulfillMessage?: string;
            /** @description 卡密履约状态 PENDING/DELIVERED/FAILED/NOT_APPLICABLE */
            cardKeyFulfillStatus?: string;
            /** @description 卡密列表 */
            cardKeys?: components["schemas"]["CardKeyVO"][];
            /** @description 分类ID */
            categoryId?: string;
            /** @description 评论状态:未评论(UNFINISHED),待追评(WAIT_CHASE),评论完成(FINISHED)， */
            commentStatus?: string;
            /** @description 交易投诉id */
            complainId?: string;
            /** @description 投诉状态 */
            complainStatus?: string;
            /**
             * Format: int32
             * @description 已发货数量
             */
            deliverNumber?: number;
            /** @description 明细现金实付金额，单位元，礼品卡抵扣在priceDetail成交快照另记 */
            flowPrice?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品售价依据，单位元，沿用原创建流程的商品售价赋值口径，对应li_order_item.goods_price */
            goodsPrice?: number;
            /** @description 图片 */
            image?: string;
            /** @description 退款状态 */
            isRefund?: string;
            /**
             * Format: int32
             * @description 销售量
             */
            num?: number;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 价格详情 */
            priceDetail?: string;
            priceDetailDTO?: components["schemas"]["PriceDetailDTO"];
            /** @description 促销id */
            promotionId?: string;
            /** @description 促销类型 */
            promotionType?: string;
            /** @description 已累计退款金额，单位元，对应li_order_item.refund_price，历史null读取为0 */
            refundPrice?: number;
            /**
             * Format: int32
             * @description 剩余待发数量
             */
            remainDeliverNumber?: number;
            /**
             * Format: int32
             * @description 退货商品数量
             */
            returnGoodsNumber?: number;
            /** @description 货品ID */
            skuId?: string;
            /** @description 子订单编号 */
            sn?: string;
            /** @description 快照id */
            snapshotId?: string;
            /** @description 规格json */
            specs?: string;
            /** @description 商品小计，单位元，沿用成交单价与数量的原口径 */
            subTotal?: number;
            /** @description 交易编号 */
            tradeSn?: string;
            /** @description 成交单价，单位元，对应li_order_item.unit_price */
            unitPrice?: number;
        };
        OrderItemVO: {
            /**
             * @description 售后状态
             * @enum {string}
             */
            afterSaleStatus?: "NOT_APPLIED(未申请),ALREADY_APPLIED(已申请),EXPIRED(已失效不允许申请售后)";
            /** @description 评论状态:未评论(UNFINISHED),待追评(WAIT_CHASE),评论完成(FINISHED)， */
            commentStatus?: string;
            /** @description 投诉状态 */
            complainStatus?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品价格（元） */
            goodsPrice?: number;
            /** @description 图片 */
            image?: string;
            /** @description 退款状态 */
            isRefund?: string;
            /** @description 商品名称 */
            name?: string;
            /** @description 销售量 */
            num?: string;
            /** @description 退款金额 */
            refundPrice?: string;
            /** @description 货品ID */
            skuId?: string;
            /** @description 编号 */
            sn?: string;
            /** @description 规格 */
            specs?: string;
        };
        /** @description 订单日志 */
        OrderLog: {
            /** @description 日志信息 */
            message?: string;
            /** @description 操作者id(可以是卖家) */
            operatorId?: string;
            /** @description 操作者名称 */
            operatorName?: string;
            /** @description 操作者类型 */
            operatorType?: string;
            /** @description 订单编号 */
            orderSn?: string;
        };
        /** @description 订单发票 */
        OrderReceiptDTO: {
            /** @description 银行账户 */
            bankAccount?: string;
            /** @description 开户银行 */
            bankName?: string;
            /** @description 单位地址 */
            companyAddress?: string;
            /** @description 单位名称 */
            companyName?: string;
            /** @description 单位电话 */
            companyPhone?: string;
            /** @description 数电发票号码（开票完成后回填，数电票冲红必填） */
            digitInvoiceNo?: string;
            /** @description 电子发票开具或冲红失败原因 */
            failReason?: string;
            /** @description 发票地址(URL) */
            invoiceAddress?: string;
            /** @description 传统税控发票代码（非数电票时回填） */
            invoiceCode?: string;
            /** @description 传统税控发票号码（非数电票时回填） */
            invoiceNo?: string;
            /** @description 提交百望的蓝票开票单号（全局唯一，防重复提交） */
            invoiceOrderNo?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 电子发票 OFD 版式文件地址 */
            ofdUrl?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 个人名称 */
            personalName?: string;
            /** @description 发票内容 */
            receiptContent?: string;
            /** @description 发票详情 */
            receiptDetail?: string;
            /** @description 收票人邮箱 */
            receiptEmail?: string;
            /** @description 收票人手机号 */
            receiptPhone?: string;
            /** @description 发票金额（元） */
            receiptPrice?: number;
            /**
             * Format: int32
             * @description 发票状态：0-未开票，1-已开票，2-开票中，3-开票失败，4-已冲红
             */
            receiptStatus?: number;
            /** @description 发票抬头 */
            receiptTitle?: string;
            /**
             * @description 发票类型
             * @example 电子普通发票
             * @enum {string}
             */
            receiptType?: "电子普通发票" | "增值税专用发票";
            /** @description 提交百望的红票开票单号 */
            redOrderNo?: string;
            /** @description 红字发票 PDF 下载地址 */
            redPdfUrl?: string;
            /** @description 百望红字发票申请流水号 */
            redSerialNo?: string;
            /** @description 百望蓝票申请流水号 */
            serialNo?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 纳税人识别号 */
            taxpayerId?: string;
            /** @description 电子发票 XML 文件地址 */
            xmlUrl?: string;
        };
        OrderSearchParams: {
            /** @description 买家昵称 */
            buyerName?: string;
            /** @description 订单来源 */
            clientType?: string;
            /** @description 评论状态:未评论(UNFINISHED),待追评(WAIT_CHASE),评论完成(FINISHED)， */
            commentStatus?: string;
            /** @description 收货人手机 */
            consigneeMobile?: string;
            /**
             * Format: date-time
             * @description 下单结束时间
             */
            endDate?: string;
            /** @description 总价格,可以为范围，如10_1000 */
            flowPrice?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * @description 商品类型
             * @enum {string}
             */
            goodsType?: "PHYSICAL_GOODS,VIRTUAL_GOODS,E_COUPON,APPOINTMENT_GOODS";
            /** @description 关键字 商品名称/买家名称/店铺名称 */
            keywords?: string;
            /** @description 直播间Id */
            liveRoomId?: string;
            /** @description 客户ID */
            memberId?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 订单促销类型 */
            orderPromotionType?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 订单状态列表 */
            orderStatusList?: string[];
            /**
             * @description 订单类型
             * @enum {string}
             */
            orderType?: "NORMAL,VIRTUAL,GIFT,PINTUAN,POINT";
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 是否为其他订单下的订单，如果是则为依赖订单的sn，否则为空 */
            parentOrderSn?: string;
            /** @description 支付方式 */
            paymentMethod?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            paymentTime?: string;
            /** @description 付款状态 */
            payStatus?: string;
            /** @description 是否为某订单类型的订单，如果是则为订单类型的id，否则为空 */
            promotionId?: string;
            /** @description 收货人 */
            shipName?: string;
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 下单开始时间
             */
            startDate?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /**
             * @description 页面标签
             * @example ALL:全部,WAIT_PAY:待付款,WAIT_ROG:待收货,CANCELLED:已取消,COMPLETE:已完成
             */
            tag?: string;
        };
        OrderSimpleVO: {
            allowOperationVO?: components["schemas"]["AllowOperation"];
            /** @description 订单来源；取值参见 ClientTypeEnum */
            clientType?: string;
            /** @description 收货人手机 */
            consigneeMobile?: string;
            /** @description 收货人姓名 */
            consigneeName?: string;
            /**
             * Format: date-time
             * @description 创建时间
             */
            createTime?: string;
            /** @description 货运状态；取值参见 DeliverStatusEnum */
            deliverStatus?: string;
            /** @description 配送方式；取值参见 DeliveryMethodEnum */
            deliveryMethod?: string;
            /** @description 订单实付总金额，单位元，读取订单成交金额，不重新计算优惠 */
            flowPrice?: number;
            /** @description 是否退款 */
            groupIsRefund?: string;
            /** @description 退款金额 */
            groupRefundPrice?: string;
            /** @description 用户ID */
            memberId?: string;
            /** @description 用户名 */
            memberName?: string;
            /** @description 子订单信息 */
            orderItems?: components["schemas"]["OrderItemVO"][];
            /** @description 订单促销类型；取值参见 OrderPromotionTypeEnum */
            orderPromotionType?: string;
            /** @description 订单状态；取值参见 OrderStatusEnum */
            orderStatus?: string;
            /** @description 订单类型；取值参见 OrderTypeEnum */
            orderType?: string;
            /** @description 支付方式 */
            paymentMethod?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            paymentTime?: string;
            /** @description 付款状态；取值参见 PayStatusEnum */
            payStatus?: string;
            /** @description 提货卡凭据 ID，从原兑换流水批量查询，非订单表字段；买家取消时据此提示权益不恢复 */
            pickupCardId?: string;
            /** @description 卖家订单备注 */
            sellerRemark?: string;
            /** @description sn */
            sn?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        OrderVO: {
            /** @description 订单取消原因 */
            cancelReason?: string;
            /** @description 订单是否支持原路退回 */
            canReturn?: boolean;
            /** @description 订单来源 */
            clientType?: string;
            /**
             * Format: date-time
             * @description 完成时间
             */
            completeTime?: string;
            /** @description 地址id，'，'分割 */
            consigneeAddressIdPath?: string;
            /** @description 地址名称， '，'分割 */
            consigneeAddressPath?: string;
            /** @description 详细地址 */
            consigneeDetail?: string;
            /** @description 收件人手机 */
            consigneeMobile?: string;
            /** @description 收件人姓名 */
            consigneeName?: string;
            /** @description 抵扣方式：GIFT_CARD-礼品卡抵扣 */
            deductionMethod?: string;
            /** @description 货运状态 */
            deliverStatus?: string;
            /** @description 配送方式 */
            deliveryMethod?: string;
            /** @description 活动优惠金额，单位元，对应li_order.discount_price，优惠券和礼品卡按价格快照规则另记 */
            discountPrice?: number;
            /** @description 分销员ID */
            distributionId?: string;
            /** @description 现金实付金额，单位元，对应li_order.flow_price，价格明细中的礼品卡抵扣另记 */
            flowPrice?: number;
            /** @description 运费，单位元，对应li_order.freight_price */
            freightPrice?: number;
            /**
             * Format: int32
             * @description 商品数量
             */
            goodsNum?: number;
            /** @description 商品金额合计，单位元，对应li_order.goods_price */
            goodsPrice?: number;
            /** @description 直播间Id */
            liveRoomId?: string;
            /** @description 物流公司CODE */
            logisticsCode?: string;
            /** @description 物流公司名称 */
            logisticsName?: string;
            /** @description 发货单号 */
            logisticsNo?: string;
            /**
             * Format: date-time
             * @description 送货时间
             */
            logisticsTime?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 用户名 */
            memberName?: string;
            /** @description 是否需要发票 */
            needReceipt?: boolean;
            /** @description 订单商品项目 */
            orderItems?: components["schemas"]["OrderItem"][];
            /** @description 订单促销类型 */
            orderPromotionType?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 订单类型 */
            orderType?: string;
            /** @description 是否为其他订单下的订单，如果是则为依赖订单的sn，否则为空 */
            parentOrderSn?: string;
            /** @description 支付方式 */
            paymentMethod?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            paymentTime?: string;
            /** @description 支付方式返回的交易号 */
            payOrderNo?: string;
            /** @description 付款状态 */
            payStatus?: string;
            /** @description 价格价格详情 */
            priceDetail?: string;
            priceDetailDTO?: components["schemas"]["PriceDetailDTO"];
            /** @description 是否为某订单类型的订单，如果是则为订单类型的id，否则为空 */
            promotionId?: string;
            /** @description qrCode  实物为提货码  虚拟货物为账号 */
            qrCode?: string;
            /** @description 第三方付款流水号 */
            receivableNo?: string;
            /** @description 买家订单备注 */
            remark?: string;
            /** @description 卖家订单备注 */
            sellerRemark?: string;
            /** @description 订单编号 */
            sn?: string;
            /** @description 自提点地址经纬度 */
            storeAddressCenter?: string;
            /** @description 自提点电话 */
            storeAddressMobile?: string;
            /** @description 自提点地址 */
            storeAddressPath?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 交易编号 关联Trade */
            tradeSn?: string;
            /** @description 人工改价差额，单位元，正数加价、负数减价，对应li_order.update_price */
            updatePrice?: number;
            /** @description 使用的平台客户优惠券id */
            usePlatformMemberCouponId?: string;
            /** @description 使用的店铺客户优惠券id(,区分) */
            useStoreMemberCouponIds?: string;
            /** @description 提货码 */
            verificationCode?: string;
            /**
             * Format: double
             * @description 订单商品总重量
             */
            weight?: number;
        };
        /** @description 页面数据 */
        PageData: {
            /** @description 页面名称 */
            name?: string;
            /** @description 值 */
            num?: string;
            /**
             * @description 客户端类型
             * @enum {string}
             */
            pageClientType?: "PC,H5,WECHAT_MP,APP";
            /** @description 页面数据 */
            pageData?: string;
            /**
             * @description 页面开关状态
             * @enum {string}
             */
            pageShow?: "OPEN,CLOSE";
            /**
             * @description 页面类型
             * @enum {string}
             */
            pageType?: "INDEX,STORE,SPECIAL";
        };
        PageDataDTO: {
            /** @description 值 */
            num?: string;
            /**
             * @description 客户端类型
             * @enum {string}
             */
            pageClientType?: "PC,H5,WECHAT_MP,APP";
            /**
             * @description 页面类型
             * @enum {string}
             */
            pageType?: "INDEX,STORE,SPECIAL";
        };
        PageDataVO: {
            /** @description 页面数据 */
            pageData?: string;
        };
        PageGoodsIndex: {
            countId?: string;
            /** Format: int64 */
            current?: number;
            /** Format: int64 */
            maxLimit?: number;
            optimizeCountSql?: components["schemas"]["PageGoodsIndex"];
            optimizeJoinOfCountSql?: boolean;
            orders?: components["schemas"]["OrderItem"][];
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsIndex"][];
            searchCount?: components["schemas"]["PageGoodsIndex"];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageVO: {
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 排序字段 */
            sort?: string;
        };
        ParamOptions: {
            key?: string;
            values?: string[];
        };
        PaymentSuccessGoodsVO: {
            /** @description 当前是否可推荐：上架、审核通过、未删除且库存大于0 */
            available?: boolean;
            /**
             * Format: int32
             * @description 展示销量，包含虚拟销量，单位件
             */
            buyCount?: number;
            /** @description li_goods.id，同一商品的多个SKU按此ID去重 */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description li_goods_sku.id，商品详情跳转使用的SKU ID */
            id?: string;
            /** @description 商品当前售价（元），成交价格仍以下单服务端计算为准 */
            price?: number;
            /** @description 当前有效单品促销价（元），无活动时为空 */
            promotionPrice?: number;
            /**
             * Format: int32
             * @description 商品SKU当前库存，单位件，仅用于管理端选品状态提示
             */
            quantity?: number;
            /** @description 是否自营商品 */
            selfOperated?: boolean;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 商品缩略图地址 */
            thumbnail?: string;
        };
        PaymentSuccessPromotionVO: {
            /** @description GOODS目标对应li_goods.id，用于商品详情页跳转 */
            goodsId?: string;
            /** @description 推广图片地址 */
            image?: string;
            /** @description 商城内跳转目标ID，含义由targetType确定 */
            targetId?: string;
            /** @description 服务端确认的目标名称，用于文章页面标题，不作为推广卡片文案展示 */
            targetName?: string;
            /** @description 商城内目标类型：GOODS、CATEGORY、STORE、ARTICLE、SPECIAL、OTHER；兼容COUPON_CENTER、COUPON_PACKAGE、SECKILL、PINTUAN */
            targetType?: string;
        };
        PaymentSuccessQuery: {
            /** @description 访问客户端：H5、WECHAT_MP微信小程序、APP */
            clientType: string;
            /** @description 支付上下文类型：ORDER单订单、TRADE合并交易、RECHARGE充值仅确认结果不推广 */
            orderType: string;
            /** @description 支付业务编号，ORDER对应li_order.sn，TRADE对应li_trade.sn */
            sn: string;
        };
        PaymentSuccessViewVO: {
            /** @description 本次支付的订单实付总额快照，单位元，包含运费，未确认支付时为0 */
            amount?: number;
            /** @description 通过选品规则的商品列表，按配置排序，同一商品只展示一次 */
            goods?: components["schemas"]["PaymentSuccessGoodsVO"][];
            /** @description 商品推荐区域标题 */
            goodsTitle?: string;
            /** @description 服务端记录的支付方式：WECHAT、ALIPAY、WALLET等 */
            paymentMethod?: string;
            /** @description 通过支付、活动时间、金额及目标状态校验的推广卡片，不符合条件时为空 */
            promotion?: components["schemas"]["PaymentSuccessPromotionVO"];
            /** @description 支付状态：PENDING待确认、PAID已支付、CLOSED已关闭；不根据前端回调授予成功状态 */
            status?: string;
        };
        PayParam: {
            /** @description 客户端类型 */
            clientType: string;
            /**
             * @description 交易类型
             * @enum {string}
             */
            orderType: "TRADE,ORDER,RECHARGE,PAID_MEMBER";
            /** @description 订单号 */
            sn: string;
        };
        /** @description 会员提货卡兑换详情 */
        PickupCardDetailVO: {
            /** @description 提货卡凭证 ID，关联 li_gift_card_cash_credential */
            credentialId?: string;
            /** @description 礼品卡名称 */
            giftCardName?: string;
            /** @description 候选商品；已下架、删除或售罄仍展示但不可提交 */
            goods?: components["schemas"]["PickupCardSkuVO"][];
            /**
             * Format: int32
             * @description 一次必须兑换的不同 SKU 数，每种一件
             */
            pickupCount?: number;
            /** @description 兑换方式：ONE 任选一、ALL 全选、ANY 任选指定种数 */
            pickupMode?: string;
            /** @description 已成功兑换的交易号，关联 li_trade.sn；取消也不清空 */
            tradeSn?: string;
        };
        /** @description 提货卡兑换试算结果 */
        PickupCardPreviewVO: {
            /** @description 买家现金应付，单位元，成功校验的提货兑换固定为零 */
            cashPayAmount?: number;
            /** @description 买家应付运费，单位元，提货兑换固定为零 */
            freightAmount?: number;
            /**
             * Format: int32
             * @description 当前兑换不同 SKU 的种数，每种一件
             */
            skuCount?: number;
        };
        /** @description 提货卡兑换请求 */
        PickupCardRedeemDTO: {
            /** @description 当前会员收货地址 ID，对应 li_member_address.id */
            addressId: string;
            /** @description 客户端来源：PC/PC端、H5/移动网页、WECHAT_MP/微信小程序、APP/移动应用、UNKNOWN/未知；未传时记为 UNKNOWN */
            client?: string;
            /** @description 提货卡凭证 ID，对应 li_gift_card_cash_credential.id */
            credentialId: string;
            /** @description 本次兑换的不同 SKU ID 列表，对应 li_goods_sku.id；1～50 个，每种一件，种数须符合卡规则 */
            skuIds: string[];
        };
        /** @description 提货卡候选商品 */
        PickupCardSkuVO: {
            /** @description 是否为有效上架实物商品且当前有库存，不代表库存已预占 */
            available?: boolean;
            /** @description 商品名称；商品已删除时展示失效提示 */
            goodsName?: string;
            /** @description 商品 SKU ID，对应 li_goods_sku.id */
            id?: string;
            /** @description 当前销售单价（元）；兑换订单以提交时重新读取的单价为准 */
            price?: number;
            /** @description SKU 规格的既有 JSON 展示数据 */
            specs?: string;
            /** @description 所属店铺名称，用于跨店铺兑换前确认 */
            storeName?: string;
            /** @description 商品缩略图地址 */
            thumbnail?: string;
        };
        PintuanMemberVO: {
            /** @description 客户头像 */
            face?: string;
            /**
             * Format: int64
             * @description 已参团人数
             */
            groupedNum?: number;
            /**
             * Format: int64
             * @description 成团人数
             */
            groupNum?: number;
            /** @description 客户编号 */
            memberId?: string;
            /** @description 客户用户名 */
            memberName?: string;
            /** @description 昵称 */
            nickName?: string;
            /** @description 参团订单编号 */
            orderSn?: string;
            /**
             * Format: int64
             * @description 待参团人数
             */
            toBeGroupedNum?: number;
        };
        PintuanShareVO: {
            pintuanMemberVOS?: components["schemas"]["PintuanMemberVO"][];
            promotionGoods?: components["schemas"]["PromotionGoods"];
        };
        PointsCouponRecord: {
            /** @description 积分兑券活动ID，对应li_points_coupon.id */
            activityId?: string;
            /** @description 优惠券模板ID，对应li_coupon.id */
            couponId?: string;
            /** @description 兑换时优惠券名称快照 */
            couponName?: string;
            /** @description 已发放会员券ID，对应li_member_coupon.id，含金额、范围和有效期快照 */
            memberCouponId?: string;
            /** @description 兑换会员ID，对应li_member.id */
            memberId?: string;
            /**
             * Format: int64
             * @description 本次实际消耗的整数积分快照
             */
            points?: number;
            /** @description 客户端兑换请求号，1至64位字母数字或连字符，重试必须沿用 */
            requestId?: string;
        };
        PointsCouponVO: {
            /** @description 使用门槛金额，单位元，0表示无门槛 */
            consumeThreshold?: number;
            /**
             * Format: double
             * @description 折扣券折数，例如8.5表示八五折
             */
            couponDiscount?: number;
            /**
             * Format: date-time
             * @description 固定有效期券截止时间，Asia/Shanghai
             */
            couponEndTime?: string;
            /** @description 平台活动优惠券ID，对应li_coupon.id；创建后不可更换 */
            couponId?: string;
            /** @description 优惠券名称 */
            couponName?: string;
            /**
             * Format: date-time
             * @description 固定有效期券开始时间，Asia/Shanghai
             */
            couponStartTime?: string;
            /** @description 券类型：PRICE现金券、DISCOUNT折扣券 */
            couponType?: string;
            /** @description 券使用规则说明 */
            description?: string;
            /**
             * Format: int32
             * @description 领取后有效天数，含领取当日；仅动态有效期使用
             */
            effectiveDays?: number;
            /** @description 是否上架：true上架、false下架；仍受兑换时间和券有效性约束 */
            enabled?: boolean;
            /**
             * Format: date-time
             * @description 兑换结束时间，Asia/Shanghai，不含此时刻
             */
            endTime?: string;
            /**
             * Format: int32
             * @description 活动累计已成功兑换张数，失败事务不计数
             */
            exchanged?: number;
            /**
             * Format: int32
             * @description 每位会员在本活动累计限兑次数，必须大于0，使用或过期不恢复次数
             */
            memberLimit?: number;
            /** @description 兑换活动名称，最多100字 */
            name?: string;
            /**
             * Format: int64
             * @description 每张券消耗的整数积分，必须大于0
             */
            points?: number;
            /** @description 现金券抵扣金额，单位元 */
            price?: number;
            /** @description 是否曾上架发布：false草稿、true已发布；已下架后不允许再编辑或重新上架 */
            published?: boolean;
            /** @description 有效期类型：FIXEDTIME固定时间、DYNAMICTIME领取后生效 */
            rangeDayType?: string;
            /**
             * Format: int32
             * @description 当前展示可兑张数，取活动剩余数量和券模板剩余发行量的较小值；模板不限发行时取活动剩余量，实际以兑换事务校验为准
             */
            remaining?: number;
            /** @description 适用范围：ALL全品类、PORTION_GOODS指定商品、PORTION_GOODS_CATEGORY指定分类、PORTION_SHOP_CATEGORY指定店铺分类 */
            scopeType?: string;
            /**
             * Format: date-time
             * @description 兑换开始时间，Asia/Shanghai，含此时刻
             */
            startTime?: string;
            /**
             * Format: int32
             * @description 活动累计可兑换张数，必须大于0且不小于已兑数量
             */
            total?: number;
        };
        /** @description 积分商品 */
        PointsGoods: {
            /**
             * Format: int32
             * @description 活动库存数量
             */
            activeStock?: number;
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /** @description 商品编号 */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品原价（元） */
            originalPrice?: number;
            /**
             * Format: int64
             * @description 兑换积分
             */
            points?: number;
            /** @description 积分商品分类编号 */
            pointsGoodsCategoryId?: string;
            /** @description 分类名称 */
            pointsGoodsCategoryName?: string;
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description 结算价格（元） */
            settlementPrice?: number;
            /** @description 商品sku编号 */
            skuId?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime: string;
            /** @description 商家id，如果是平台，这个值为 0 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
            /** @description 缩略图 */
            thumbnail?: string;
        };
        /** @description 积分商品分类 */
        PointsGoodsCategory: {
            /**
             * Format: int32
             * @description 层级, 从0开始
             */
            level?: number;
            /** @description 分类名称 */
            name: string;
            /** @description 父id, 根节点为0 */
            parentId?: string;
            /** @description 排序值 */
            sortOrder?: number;
        };
        PointsGoodsSearchParams: {
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 活动id */
            id?: string;
            /** @description 积分,可以为范围，如10_1000 */
            points?: string;
            /** @description 积分商品分类编号 */
            pointsGoodsCategoryId?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description 商品skuId */
            skuId?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
        };
        PointsGoodsVO: {
            /**
             * Format: int32
             * @description 活动库存数量
             */
            activeStock?: number;
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /** @description 商品编号 */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品规格详细信息 */
            goodsSku?: components["schemas"]["GoodsSku"];
            /** @description 商品原价（元） */
            originalPrice?: number;
            /**
             * Format: int64
             * @description 兑换积分
             */
            points?: number;
            /** @description 积分商品分类编号 */
            pointsGoodsCategoryId?: string;
            /** @description 分类名称 */
            pointsGoodsCategoryName?: string;
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description 结算价格（元） */
            settlementPrice?: number;
            /** @description 商品sku编号 */
            skuId?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime: string;
            /** @description 商家id，如果是平台，这个值为 0 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
            /** @description 缩略图 */
            thumbnail?: string;
        };
        PriceDetailDTO: {
            /** @description 最终商家结算金额，单位元；普通订单为现金实付加礼品卡、会员补贴后减平台及分销佣金。 特殊指定结算金额大于0时取settlementPrice。 */
            billPrice?: number;
            /** @description 优惠券实际抵扣合计，单位元，包含适用的平台券及商家券抵扣。 */
            couponPrice?: number;
            /** @description 活动优惠合计，单位元，包含付费会员商品优惠；优惠券金额另存couponPrice，不能在此重复累计。 */
            discountPrice?: number;
            /** @description 逐项优惠来源明细，记录促销类型、来源主键及涉及商品；随商品项逐层汇总。 */
            discountPriceDetail?: components["schemas"]["DiscountPriceItem"][];
            discountPriceItem?: components["schemas"]["DiscountPriceItem"];
            /** @description 当前层级的分销佣金支出，单位元，从商家结算金额中扣除。 */
            distributionCommission?: number;
            /** @description 现金流水金额，单位元，由商品金额加运费减活动优惠、优惠券、礼品卡，再加人工改价差额计算。 会员补贴已包含在活动优惠中，不再次扣减；公开读取时空值或非正数按0返回。 */
            flowPrice?: number;
            /** @description 当前层级配送费用，单位元，计入买家实付金额。 */
            freightPrice?: number;
            /** @description 礼品卡抵扣金额，单位元；减少现金实付，商家结算及平台佣金计算时补回；历史空值读取为0 */
            giftCardPrice?: number;
            /** @description 当前层级商品总金额基数，单位元；会员优惠计入discountPrice，不能同时从此基数重复扣减。 */
            goodsPrice?: number;
            /** @description 当前商品项参与的促销活动及活动主键列表，供促销校验和库存检查使用；金额汇总不合并此列表。 */
            joinPromotion?: components["schemas"]["PromotionSkuVO"][];
            /** @description 订单或商品项原始总金额，单位元，用于改价及优惠展示；读取为0时回退到当前流水金额。 */
            originalPrice?: number;
            /** @description 平台承担的付费会员商品优惠，单位元；已计入discountPrice，商家结算基数补回；逐项汇总，历史缺失或空值读取为0，写入不单独触发重算 */
            paidMemberSubsidy?: number;
            /**
             * Format: int64
             * @description 购买积分兑换商品所支付的积分数量，不是购物赠送积分，不直接作为现金金额计算。
             */
            payPoint?: number;
            /** @description 平台交易佣金金额，单位元；佣金比例大于0时由结算基数乘比例再除100计算。 */
            platFormCommission?: number;
            /**
             * Format: double
             * @description 平台交易佣金比例，单位百分数，例如10表示10%；按现金实付加礼品卡及会员补贴的基数计佣。
             */
            platFormCommissionPoint?: number;
            /** @description 特殊活动指定的商家结算金额，单位元；大于0时优先作为最终结算额，不按普通佣金公式计算。 */
            settlementPrice?: number;
            /** @description 平台券按商家承担比例派生的承担金额，单位元；此DTO内与StoreFlow的平台承担金额口径不同。 当前两个关联setter的公式不一致，具体行为见对应方法，需统一后才可作为稳定的计算依据。 */
            siteCouponCommission?: number;
            /**
             * Format: double
             * @description 平台优惠券的商家承担比例，单位百分数，来自优惠券storeCommission；例如20表示商家承担20%。 与StoreFlow中经100减本比例得到的平台承担比例区分使用。
             */
            siteCouponPoint?: number;
            /** @description 实际使用的平台优惠券金额，单位元，是couponPrice中的平台券部分，不能再单独扣减实付。 */
            siteCouponPrice?: number;
            /** @description 订单人工改价差额，单位元，正数加价、负数减价，不是修改后的订单总金额。 */
            updatePrice?: number;
        };
        PriceDetailVO: {
            /** @description 活动优惠金额，单位元，不包含另记的优惠券抵扣 */
            discountPrice?: number;
            /** @description 现金实付金额，单位元，来自价格明细flowPrice */
            finalePrice?: number;
            /** @description 配送费，单位元 */
            freight?: number;
            /** @description 商品总金额，单位元，来自价格明细goodsPrice */
            originalPrice?: number;
            /**
             * Format: int64
             * @description 支付积分数量，单位分值，不是现金金额
             */
            payPoint?: number;
        };
        /** @description 促销商品 */
        PromotionGoods: {
            /** @description 分类path */
            categoryPath?: string;
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime?: string;
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品类型 */
            goodsType?: string;
            /**
             * Format: int32
             * @description 限购数量
             */
            limitNum?: number;
            /**
             * Format: int32
             * @description 卖出的商品数量
             */
            num?: number;
            /** @description 原价（元） */
            originalPrice?: number;
            /**
             * Format: int64
             * @description 兑换积分
             */
            points?: number;
            /** @description 促销价格（元） */
            price?: number;
            /** @description 活动id */
            promotionId?: string;
            /** @description 促销工具类型 */
            promotionType?: string;
            /**
             * Format: int32
             * @description 促销库存
             */
            quantity?: number;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description 规格 */
            simpleSpecs?: string;
            /** @description 商品SkuId */
            skuId?: string;
            /** @description SKU编码 */
            sn?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 缩略图 */
            thumbnail?: string;
            /** @description 活动标题 */
            title?: string;
        };
        PromotionSkuVO: {
            activityId?: string;
            promotionType?: string;
        };
        QueryWrapperLiveRoom: {
            customSqlSegment?: string;
            emptyOfEntity?: boolean;
            emptyOfNormal?: boolean;
            emptyOfWhere?: boolean;
            entity?: components["schemas"]["LiveRoom"];
            expression?: components["schemas"]["MergeSegments"];
            nonEmptyOfEntity?: boolean;
            nonEmptyOfNormal?: boolean;
            nonEmptyOfWhere?: boolean;
            paramAlias?: string;
            paramNameValuePairs?: {
                [key: string]: unknown;
            };
            sqlComment?: string;
            sqlFirst?: string;
            sqlSegment?: string;
            sqlSelect?: string;
            sqlSet?: string;
            targetSql?: string;
            useAnnotationOrderBy?: boolean;
        };
        /** @description 发票 */
        Receipt: {
            /** @description 银行账户 */
            bankAccount?: string;
            /** @description 开户银行 */
            bankName?: string;
            /** @description 单位地址 */
            companyAddress?: string;
            /** @description 单位名称 */
            companyName?: string;
            /** @description 单位电话 */
            companyPhone?: string;
            /** @description 数电发票号码（开票完成后回填，数电票冲红必填） */
            digitInvoiceNo?: string;
            /** @description 电子发票开具或冲红失败原因 */
            failReason?: string;
            /** @description 发票地址(URL) */
            invoiceAddress?: string;
            /** @description 传统税控发票代码（非数电票时回填） */
            invoiceCode?: string;
            /** @description 传统税控发票号码（非数电票时回填） */
            invoiceNo?: string;
            /** @description 提交百望的蓝票开票单号（全局唯一，防重复提交） */
            invoiceOrderNo?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 电子发票 OFD 版式文件地址 */
            ofdUrl?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 个人名称 */
            personalName?: string;
            /** @description 发票内容 */
            receiptContent?: string;
            /** @description 发票详情 */
            receiptDetail?: string;
            /** @description 收票人邮箱 */
            receiptEmail?: string;
            /** @description 收票人手机号 */
            receiptPhone?: string;
            /** @description 发票金额（元） */
            receiptPrice?: number;
            /**
             * Format: int32
             * @description 发票状态：0-未开票，1-已开票，2-开票中，3-开票失败，4-已冲红
             */
            receiptStatus?: number;
            /** @description 发票抬头 */
            receiptTitle?: string;
            /**
             * @description 发票类型
             * @example 电子普通发票
             * @enum {string}
             */
            receiptType?: "电子普通发票" | "增值税专用发票";
            /** @description 提交百望的红票开票单号 */
            redOrderNo?: string;
            /** @description 红字发票 PDF 下载地址 */
            redPdfUrl?: string;
            /** @description 百望红字发票申请流水号 */
            redSerialNo?: string;
            /** @description 百望蓝票申请流水号 */
            serialNo?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 纳税人识别号 */
            taxpayerId?: string;
            /** @description 电子发票 XML 文件地址 */
            xmlUrl?: string;
        };
        ReceiptSearchParams: {
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 订单号 */
            orderSn?: string;
            /** @description 发票状态 */
            receiptStatus?: string;
            /** @description 发票抬头 */
            receiptTitle?: string;
            /** @description 商家ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 纳税人识别号 */
            taxpayerId?: string;
        };
        /** @description 发票 */
        ReceiptVO: {
            /** @description 银行账户 */
            bankAccount?: string;
            /** @description 开户银行 */
            bankName?: string;
            /** @description 单位地址 */
            companyAddress?: string;
            /** @description 单位名称 */
            companyName?: string;
            /** @description 单位电话 */
            companyPhone?: string;
            /** @description 发票地址(URL) */
            invoiceAddress?: string;
            /** @description 个人名称 */
            personalName?: string;
            /** @description 发票内容 */
            receiptContent?: string;
            /** @description 收票人邮箱 */
            receiptEmail?: string;
            /** @description 收票人手机号 */
            receiptPhone?: string;
            /** @description 发票抬头 */
            receiptTitle?: string;
            /**
             * @description 发票类型
             * @example 电子普通发票
             * @enum {string}
             */
            receiptType?: "电子普通发票" | "增值税专用发票";
            /** @description 纳税人识别号 */
            taxpayerId?: string;
        };
        /** @description 预存款充值记录 */
        Recharge: {
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 支付插件id */
            paymentPluginId?: string;
            /** @description 支付状态 */
            payStatus?: string;
            /**
             * Format: date-time
             * @description 支付时间
             */
            payTime?: string;
            /** @description 第三方流水 */
            receivableNo?: string;
            /** @description 充值金额，单位元，创建时校验正数及分位精度，作为到账依据保存 */
            rechargeMoney: number;
            /** @description 充值订单编号 */
            rechargeSn?: string;
            /** @description 充值方式，如：支付宝，微信 */
            rechargeWay: string;
        };
        /** @description 行政地区 */
        Region: {
            /** @description 区域编码 */
            adCode: string;
            /** @description 区域中心点经纬度 */
            center: string;
            /** @description 城市代码 */
            cityCode?: string;
            /** @description 行政区划级别country:国家province:省份（直辖市会在province和city显示）city:市（直辖市会在province和city显示）district:区县street:街道 */
            level: string;
            /** @description 名称 */
            name: string;
            /**
             * Format: int32
             * @description 排序
             */
            orderNum: number;
            /** @description 父id */
            parentId: string;
            /** @description 行政地区路径，类似：1，2，3 */
            path: string;
        };
        RegionVO: {
            /** @description 区域编码 */
            adCode: string;
            /** @description 区域中心点经纬度 */
            center: string;
            children?: components["schemas"]["RegionVO"][];
            /** @description 城市代码 */
            cityCode?: string;
            /** @description 行政区划级别country:国家province:省份（直辖市会在province和city显示）city:市（直辖市会在province和city显示）district:区县street:街道 */
            level: string;
            /** @description 名称 */
            name: string;
            /**
             * Format: int32
             * @description 排序
             */
            orderNum: number;
            /** @description 父id */
            parentId: string;
            /** @description 行政地区路径，类似：1，2，3 */
            path: string;
        };
        ResultMessage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: unknown;
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAfterSale: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSale"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAfterSaleApplyVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSaleApplyVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAfterSaleVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSaleVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAppointmentBuyerOrderDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentBuyerOrderDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAppointmentGoodsExtVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentGoodsExtVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageArticle: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Article"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageBoolean: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: boolean;
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageCouponPackageVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["CouponPackageVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistribution: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Distribution"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBankCard: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBankCard"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBuyerCustomerDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBuyerCustomerDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBuyerCustomerPageVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBuyerCustomerPageVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBuyerGradeListVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBuyerGradeListVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBuyerOrderDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBuyerOrderDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBuyerOrderPageVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBuyerOrderPageVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionBuyerPerformanceVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBuyerPerformanceVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionFeaturedGoodsSetting: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionFeaturedGoodsSetting"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionGoodsPosterVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionGoodsPosterVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionGoodsShareVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionGoodsShareVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionInviteCardVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionInviteCardVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionInvitePageVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionInvitePageVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionParentInfoVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionParentInfoVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionPromotionPosterVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionPromotionPosterVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionRecruitApplication: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionRecruitApplication"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionRecruitConditionProgressVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionRecruitConditionProgressVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionRecruitInviterVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionRecruitInviterVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionRecruitPageVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionRecruitPageVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageEvaluationNumberVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["EvaluationNumberVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageExperienceRuleProgressListVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ExperienceRuleProgressListVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageGoodsArrivalStateVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsArrivalStateVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageGoodsRelatedInfo: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsRelatedInfo"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageGoodsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageImUserDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ImUserDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageAfterSaleVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageAfterSaleVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageAppVersion: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageAppVersion"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageArticleVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageArticleVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageCouponVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageCouponVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageDistributionCash: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageDistributionCash"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageDistributionGoodsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageDistributionGoodsVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageDistributionWalletLog: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageDistributionWalletLog"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGiftCardCashMemberCardVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGiftCardCashMemberCardVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGoods: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoods"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGoodsIndex: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsIndex"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageKanjiaActivity: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageKanjiaActivity"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageKanjiaActivityGoodsListVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageKanjiaActivityGoodsListVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageKanjiaActivityLog: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageKanjiaActivityLog"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageLiveRoom: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageLiveRoom"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberAddress: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberAddress"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberCoupon: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberCoupon"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberEvaluation: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberEvaluation"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberMessage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberMessage"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberPointsHistory: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberPointsHistory"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberWithdrawApply: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberWithdrawApply"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageOrderComplaint: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageOrderComplaint"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageOrderReceiptDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageOrderReceiptDTO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageOrderSimpleVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageOrderSimpleVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePointsCouponRecord: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePointsCouponRecord"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePointsCouponVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePointsCouponVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePointsGoods: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePointsGoods"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePointsGoodsCategory: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePointsGoodsCategory"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePromotionGoods: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePromotionGoods"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageRecharge: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageRecharge"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStoreAddress: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStoreAddress"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStoreVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStoreVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStudioVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStudioVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageWalletLog: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageWalletLog"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageKanjiaActivityGoodsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["KanjiaActivityGoodsVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageKanjiaActivityLog: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["KanjiaActivityLog"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageKanjiaActivityVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["KanjiaActivityVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListAfterSaleLog: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSaleLog"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListAfterSaleReason: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSaleReason"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListAppointmentSlotStockVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentSlotStockVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListArticleCategoryVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ArticleCategoryVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListCategoryVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["CategoryVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListDistributionBankCard: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionBankCard"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListDistributionFeaturedGoodsItemVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionFeaturedGoodsItemVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListGoodsSku: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsSku"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListLiveRoom: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["LiveRoom"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListLogistics: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Logistics"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListMemberCoupon: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberCoupon"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListMemberGradeDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberGradeDetailVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListMemberSign: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberSign"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListOrderSimpleVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderSimpleVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListPintuanMemberVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PintuanMemberVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListRegion: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Region"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListRegionVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["RegionVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListSeckillGoodsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["SeckillGoodsVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListSeckillTimelineVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["SeckillTimelineVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListStoreGoodsLabelVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreGoodsLabelVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListString: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: string[];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListWechatMPMessage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["WechatMPMessage"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageLiveMessage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["LiveMessage"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageLivePollingDataVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["LivePollingDataVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageLiveRoomDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["LiveRoomDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageLiveUser: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["LiveUser"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageLong: {
            /** Format: int32 */
            code?: number;
            message?: string;
            /** Format: int64 */
            result?: number;
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMapStringObject: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: {
                [key: string]: unknown;
            };
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMember: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Member"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberAddress: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberAddress"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberCoupon: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberCoupon"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberCurrentBenefitVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberCurrentBenefitVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberEvaluationDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberEvaluationDTO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberEvaluationVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberEvaluationVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberMessage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberMessage"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberPointsHistoryVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberPointsHistoryVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMemberWalletVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["MemberWalletVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageObject: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: unknown;
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageOrderComplaint: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderComplaint"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageOrderComplaintCommunicationVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderComplaintCommunicationVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageOrderComplaintVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderComplaintVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageOrderDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePageData: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PageData"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePageDataVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PageDataVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePageGoodsIndex: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PageGoodsIndex"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePaymentSuccessViewVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PaymentSuccessViewVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePickupCardDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PickupCardDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePickupCardPreviewVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PickupCardPreviewVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePintuanShareVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PintuanShareVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePointsCouponRecord: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PointsCouponRecord"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePointsGoodsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PointsGoodsVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageReceipt: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Receipt"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageRecharge: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Recharge"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStore: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Store"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreAddress: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreAddress"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreAfterSaleAddressDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreAfterSaleAddressDTO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreBasicInfoVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreBasicInfoVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreDetailVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreDetailVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreOtherVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreOtherVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageString: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: string;
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageToken: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Token"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageTradeDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["TradeDTO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageWechatOfficialAccountSettingVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["WechatOfficialAccountSettingVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageWechatTransferInfoVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["WechatTransferInfoVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        SeckillGoodsVO: {
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品图片 */
            goodsImage?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品原始价格（元） */
            originalPrice?: number;
            /**
             * Format: int32
             * @description 以积分渠道购买需要积分数量
             */
            point?: number;
            /** @description 价格（元） */
            price?: number;
            /**
             * Format: int32
             * @description 促销数量
             */
            quantity?: number;
            /**
             * Format: int32
             * @description 已售数量
             */
            salesNum?: number;
            /** @description 活动id */
            seckillId?: string;
            /** @description skuID */
            skuId?: string;
            /** @description 商家id */
            storeId?: string;
            /**
             * Format: int32
             * @description 时刻
             */
            timeLine?: number;
        };
        SeckillTimelineVO: {
            /**
             * Format: int64
             * @description 距离本组活动开始的时间，秒为单位。如果活动的开始时间是10点，服务器时间为8点，距离开始还有多少时间
             */
            distanceStartTime?: number;
            /** @description 本组活动内的秒杀活动商品列表 */
            seckillGoodsList?: components["schemas"]["SeckillGoodsVO"][];
            /**
             * Format: int64
             * @description 秒杀开始时间，这个是时间戳
             */
            startTime?: number;
            /**
             * Format: int32
             * @description 时刻
             */
            timeLine?: number;
        };
        SelectorOptions: {
            name?: string;
            otherOptions?: components["schemas"]["SelectorOptions"][];
            url?: string;
            value?: string;
        };
        SpecValueVO: {
            /** @description 规格的图片 */
            specImage?: string[];
            /** @description 规格项名字 */
            specName?: string;
            /**
             * Format: int32
             * @description 该规格是否有图片，1 有 0 没有
             */
            specType?: number;
            /** @description 规格值 */
            specValue?: string;
        };
        /** @description 店铺 */
        Store: {
            /**
             * Format: int32
             * @description 收藏数量
             */
            collectionNum?: number;
            /**
             * Format: double
             * @description 物流评分
             */
            deliveryScore?: number;
            /**
             * Format: double
             * @description 描述评分
             */
            descriptionScore?: number;
            /**
             * Format: int32
             * @description 商品数量
             */
            goodsNum?: number;
            /** @description 客户Id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description udesk IM标识 */
            merchantEuid?: string;
            /** @description 默认页面是否开启 */
            pageShow?: boolean;
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 是否开启自提 */
            selfPickFlag?: boolean;
            /**
             * Format: double
             * @description 服务评分
             */
            serviceScore?: number;
            /** @description 详细地址 */
            storeAddressDetail?: string;
            /** @description 地址id，'，'分割 */
            storeAddressIdPath?: string;
            /** @description 地址名称， '，'分割 */
            storeAddressPath?: string;
            /** @description 经纬度 */
            storeCenter: string;
            /** @description 店铺简介 */
            storeDesc: string;
            /** @description 店铺状态 */
            storeDisable?: string;
            /**
             * Format: date-time
             * @description 店铺关闭时间
             */
            storeEndTime?: string;
            /** @description 店铺logo */
            storeLogo?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 腾讯云智服小程序唯一标识 */
            yzfMpSign?: string;
            /** @description 腾讯云智服唯一标识 */
            yzfSign?: string;
        };
        /** @description 店铺自提点 */
        StoreAddress: {
            /** @description 地址 */
            address?: string;
            /** @description 自提点名称 */
            addressName: string;
            /** @description 经纬度 */
            center: string;
            /** @description 电话 */
            mobile?: string;
        };
        StoreAfterSaleAddressDTO: {
            /** @description 地址Id， '，'分割 */
            salesConsigneeAddressId?: string;
            /** @description 地址名称， '，'分割 */
            salesConsigneeAddressPath?: string;
            /** @description 详细地址 */
            salesConsigneeDetail?: string;
            /** @description 收件人手机 */
            salesConsigneeMobile?: string;
            /** @description 收货人姓名 */
            salesConsigneeName?: string;
        };
        StoreBankDTO: {
            /** @description 结算银行开户行名称 */
            settlementBankAccountName: string;
            /** @description 结算银行开户账号 */
            settlementBankAccountNum: string;
            /** @description 结算银行开户支行名称 */
            settlementBankBranchName: string;
            /** @description 结算银行支行联行号 */
            settlementBankJointName: string;
            /** @description 开户银行许可证电子版 */
            settlementBankLicencePhoto: string;
        };
        StoreBasicInfoVO: {
            /**
             * Format: int32
             * @description 收藏数量
             */
            collectionNum?: number;
            /** @description 地址名称， '，'分割 */
            companyAddressPath?: string;
            /**
             * Format: int32
             * @description 商品数量
             */
            goodsNum?: number;
            /** @description udesk标识 */
            merchantEuid?: string;
            /** @description 移动端页面 */
            mobilePageData?: string;
            pageShow?: string;
            /** @description PC端页面 */
            pcPageData?: string;
            /** @description 是否自营 */
            selfOperated?: string;
            /** @description 店铺简介 */
            storeDesc?: string;
            /** @description 店铺状态 */
            storeDisable?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺logo */
            storeLogo?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 腾讯云智服小程序唯一标识 */
            yzfMpSign?: string;
            /** @description 腾讯云智服唯一标识 */
            yzfSign?: string;
        };
        StoreCompanyDTO: {
            /** @description 公司地址 */
            companyAddress: string;
            /** @description 公司地址地区Id */
            companyAddressIdPath?: string;
            /** @description 公司地址地区 */
            companyAddressPath?: string;
            /**
             * Format: email
             * @description 电子邮箱
             */
            companyEmail?: string;
            /** @description 公司名称 */
            companyName: string;
            /** @description 公司电话 */
            companyPhone?: string;
            /**
             * Format: int32
             * @description 员工总数
             */
            employeeNum?: number;
            /** @description 法人身份证 */
            legalId: string;
            /** @description 法人姓名 */
            legalName: string;
            /** @description 法人身份证照片 */
            legalPhoto: string;
            /** @description 营业执照电子版 */
            licencePhoto: string;
            /** @description 营业执照号 */
            licenseNum?: string;
            /** @description 联系人姓名 */
            linkName: string;
            /** @description 联系人电话 */
            linkPhone: string;
            /** @description 注册资金（万元） */
            registeredCapital?: number;
            /** @description 法定经营范围 */
            scope?: string;
        };
        StoreDetailVO: {
            /** @description 公司地址 */
            companyAddress: string;
            /** @description 公司地址地区Id */
            companyAddressIdPath?: string;
            /** @description 公司地址地区 */
            companyAddressPath?: string;
            /** @description 电子邮箱 */
            companyEmail?: string;
            /** @description 公司名称 */
            companyName: string;
            /** @description 公司电话 */
            companyPhone?: string;
            /**
             * Format: date-time
             * @description 开店时间
             */
            createTime?: string;
            /** @description 同城配送达达店铺编码 */
            ddCode?: string;
            /**
             * Format: int32
             * @description 员工总数
             */
            employeeNum?: number;
            /** @description 店铺经营类目 */
            goodsManagementCategory: string;
            /** @description 法人身份证 */
            legalId: string;
            /** @description 法人姓名 */
            legalName: string;
            /** @description 法人身份证照片 */
            legalPhoto: string;
            /** @description 营业执照电子版 */
            licencePhoto: string;
            /** @description 营业执照号 */
            licenseNum?: string;
            /** @description 联系人姓名 */
            linkName: string;
            /** @description 联系人电话 */
            linkPhone: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 注册资金（万元） */
            registeredCapital?: number;
            /** @description 地址Id， '，'分割 */
            salesConsigneeAddressId?: string;
            /** @description 地址名称， '，'分割 */
            salesConsigneeAddressPath?: string;
            /** @description 详细地址 */
            salesConsigneeDetail?: string;
            /** @description 收件人手机 */
            salesConsigneeMobile?: string;
            /** @description 收货人姓名 */
            salesConsigneeName?: string;
            /** @description 法定经营范围 */
            scope?: string;
            /** @description 是否自营 */
            selfOperated: boolean;
            /** @description 结算银行开户行名称 */
            settlementBankAccountName: string;
            /** @description 结算银行开户账号 */
            settlementBankAccountNum: string;
            /** @description 结算银行开户支行名称 */
            settlementBankBranchName: string;
            /** @description 结算银行支行联行号 */
            settlementBankJointName: string;
            /** @description 结算日 */
            settlementCycle?: string;
            /** @description 详细地址 */
            storeAddressDetail?: string;
            /** @description 地址id，'，'分割 */
            storeAddressIdPath?: string;
            /** @description 地址名称， '，'分割 */
            storeAddressPath?: string;
            /** @description 经纬度 */
            storeCenter?: string;
            /** @description 店铺简介 */
            storeDesc: string;
            /** @description 店铺状态 */
            storeDisable?: string;
            /** @description 店铺id */
            storeId: string;
            /** @description 店铺logo */
            storeLogo?: string;
            /** @description 店铺名称 */
            storeName: string;
            /** @description 腾讯云智服小程序唯一标识 */
            yzfMpSign?: string;
            /** @description 腾讯云智服唯一标识 */
            yzfSign?: string;
        };
        StoreGoodsLabelVO: {
            /** @description 下级分类列表 */
            children?: components["schemas"]["StoreGoodsLabelVO"][];
            /** @description 店铺商品分类ID */
            id?: string;
            /** @description 店铺商品分类名称 */
            labelName?: string;
            /**
             * Format: int32
             * @description 层级, 从0开始
             */
            level?: number;
            /** @description 店铺商品分类排序 */
            sortOrder?: number;
        };
        StoreOtherInfoDTO: {
            /** @description 店铺经营类目 */
            goodsManagementCategory: string;
            /** @description 地址详情 */
            storeAddressDetail: string;
            /** @description 地址id，'，'分割 */
            storeAddressIdPath: string;
            /** @description 地址名称， '，'分割 */
            storeAddressPath: string;
            /** @description 经纬度 */
            storeCenter: string;
            /** @description 店铺简介 */
            storeDesc: string;
            /** @description 店铺logo */
            storeLogo?: string;
            /** @description 店铺名称 */
            storeName: string;
        };
        StoreOtherVO: {
            /** @description 公司地址 */
            companyAddress?: string;
            /** @description 公司地址地区 */
            companyAddressPath?: string;
            /** @description 公司名称 */
            companyName?: string;
            /**
             * Format: int32
             * @description 员工总数
             */
            employeeNum?: number;
            /** @description 营业执照电子版 */
            licencePhoto?: string;
            /** @description 法定经营范围 */
            scope?: string;
        };
        StoreRemarkDTO: {
            /** @description 备注 */
            remark?: string;
            /** @description 店铺id */
            storeId?: string;
        };
        StoreSearchParams: {
            /** @description 结束时间 */
            endDate?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /**
             * Format: int32
             * @description 页号
             */
            pageNumber?: number;
            /**
             * Format: int32
             * @description 页面大小
             */
            pageSize?: number;
            /** @description 是否自营，为空不限 */
            selfOperated?: boolean;
            /** @description 排序字段 */
            sort?: string;
            /** @description 开始时间 */
            startDate?: string;
            /** @description 店铺状态 */
            storeDisable?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        StoreVO: {
            /**
             * Format: int32
             * @description 收藏数量
             */
            collectionNum?: number;
            /**
             * Format: double
             * @description 物流评分
             */
            deliveryScore?: number;
            /**
             * Format: double
             * @description 描述评分
             */
            descriptionScore?: number;
            /**
             * Format: int32
             * @description 商品数量
             */
            goodsNum?: number;
            /** @description 客户Id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description udesk IM标识 */
            merchantEuid?: string;
            /** @description 登录用户的昵称 */
            nickName?: string;
            /**
             * Format: int64
             * @description 订单总数
             */
            orderNum?: number;
            /** @description 默认页面是否开启 */
            pageShow?: boolean;
            /** @description 是否自营 */
            selfOperated?: boolean;
            /** @description 是否开启自提 */
            selfPickFlag?: boolean;
            /**
             * Format: double
             * @description 服务评分
             */
            serviceScore?: number;
            /** @description 详细地址 */
            storeAddressDetail?: string;
            /** @description 地址id，'，'分割 */
            storeAddressIdPath?: string;
            /** @description 地址名称， '，'分割 */
            storeAddressPath?: string;
            /** @description 经纬度 */
            storeCenter: string;
            /** @description 店铺简介 */
            storeDesc: string;
            /** @description 店铺状态 */
            storeDisable?: string;
            /**
             * Format: date-time
             * @description 店铺关闭时间
             */
            storeEndTime?: string;
            /** @description 店铺logo */
            storeLogo?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 腾讯云智服小程序唯一标识 */
            yzfMpSign?: string;
            /** @description 腾讯云智服唯一标识 */
            yzfSign?: string;
        };
        StudioVO: {
            /** @description 主播昵称 */
            anchorName?: string;
            /** @description 主播微信号 */
            anchorWechat?: string;
            /** @description 直播间商品列表 */
            commodityList?: components["schemas"]["Commodity"][];
            /** @description 背景图 */
            coverImg?: string;
            /** @description 结束时间 */
            endTime?: string;
            /** @description 封面图 */
            feedsImg?: string;
            /** @description 回放视频链接 */
            mediaUrl?: string;
            /** @description 直播间名字 */
            name?: string;
            /** @description 小程序直播码 */
            qrCodeUrl?: string;
            /** @description 推荐直播间 */
            recommend?: boolean;
            /** @description 直播间商品(最多展示两个商品：name/goodsImage) */
            roomGoodsList?: string;
            /**
             * Format: int32
             * @description 直播间商品数量
             */
            roomGoodsNum?: number;
            /**
             * Format: int32
             * @description 房间ID
             */
            roomId?: number;
            /** @description 分享图 */
            shareImg?: string;
            /** @description 开始时间 */
            startTime?: string;
            /** @description 直播间状态 */
            status?: string;
            /** @description 店铺ID */
            storeId?: string;
        };
        Token: {
            accessToken?: string;
            refreshToken?: string;
        };
        TradeDTO: {
            /** @description 预约结算信息（时段 + 补充信息答案），创单时写入订单扩展 */
            appointmentCheckout?: components["schemas"]["AppointmentCheckoutDTO"];
            /** @description 不可用优惠券列表及不可用原因 */
            cantUseCoupons?: components["schemas"]["MemberCouponVO"][];
            /** @description 可用优惠券列表 */
            canUseCoupons?: components["schemas"]["MemberCoupon"][];
            /** @description 可用礼品卡列表 */
            canUseGiftCards?: components["schemas"]["GiftCardCashMemberCardVO"][];
            /** @description 购物车列表 */
            cartList?: components["schemas"]["CartVO"][];
            /**
             * @description 购物车类型
             * @enum {string}
             */
            cartTypeEnum?: "CART" | "BUY_NOW" | "VIRTUAL" | "PINTUAN" | "POINTS" | "KANJIA";
            /** @description 现金实付总金额（订单差额） */
            cashPayTotal?: number;
            checkedSkuList?: components["schemas"]["CartSkuVO"][];
            /** @description 客户端类型 */
            clientType?: string;
            /** @description 分销员id */
            distributionId?: string;
            /** @description 礼品卡抵扣明细 */
            giftCardDeductItems?: components["schemas"]["DeductItem"][];
            /** @description 礼品卡抵扣总金额 */
            giftCardDeductTotal?: number;
            /** @description 收货地址 */
            memberAddress?: components["schemas"]["MemberAddress"];
            /** @description 买家id */
            memberId?: string;
            /** @description 买家名称 */
            memberName?: string;
            /** @description 是否需要发票 */
            needReceipt?: boolean;
            /** @description 不支持配送方式 */
            notSupportFreight?: components["schemas"]["CartSkuVO"][];
            /** @description 订单vo */
            orderVO?: components["schemas"]["OrderVO"][];
            /** @description 是否为其他订单下的订单，如果是则为依赖订单的sn，否则为空 */
            parentOrderSn?: string;
            /** @description 提货卡凭证 ID，关联 li_gift_card_cash_credential；仅专用兑换服务写入 */
            pickupCardId?: string;
            /** @description 使用平台优惠券，一笔订单只能使用一个平台优惠券 */
            platformCoupon?: components["schemas"]["MemberCouponDTO"];
            /** @description 购物车车计算后的总价 */
            priceDetailDTO?: components["schemas"]["PriceDetailDTO"];
            /** @description 购物车车计算后的总价 */
            priceDetailVO?: components["schemas"]["PriceDetailVO"];
            /** @description 发票信息 */
            receiptVO?: components["schemas"]["ReceiptVO"];
            /** @description 已选礼品卡ID列表 */
            selectedGiftCardIds?: string[];
            /** @description 整笔交易中所有的规格商品 */
            skuList?: components["schemas"]["CartSkuVO"][];
            /** @description SKU 叠加促销关联（包含满优惠）：键为 sku_id + 下划线 + SuperpositionPromotionEnum 枚举值，值为活动 ID */
            skuPromotionDetail?: {
                [key: string]: string;
            };
            /** @description sn */
            sn?: string;
            /** @description 自提地址 */
            storeAddress?: components["schemas"]["StoreAddress"];
            /** @description 店铺优惠券，键为店铺 ID，值为对应店铺的会员优惠券 */
            storeCoupons?: {
                [key: string]: components["schemas"]["MemberCouponDTO"];
            };
            /** @description 店铺备注 */
            storeRemark?: components["schemas"]["StoreRemarkDTO"][];
        };
        /** @description 交易参数 */
        TradeParams: {
            /** @description 客户端：H5/移动端 PC/PC端,WECHAT_MP/小程序端,APP/移动应用端 */
            client?: string;
            /** @description 是否为其他订单下的订单，如果是则为依赖订单的sn，否则为空 */
            parentOrderSn?: string;
            /** @description 店铺备注 */
            remark?: components["schemas"]["StoreRemarkDTO"][];
            /** @description 购物车购买：CART/立即购买：BUY_NOW/拼团购买：PINTUAN / 积分购买：POINT */
            way?: string;
        };
        /** @description 钱包变动日志 */
        WalletLog: {
            /** @description 日志明细 */
            detail?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 流水变动金额，单位元，收入为正、支出或冻结扣减为负 */
            money?: number;
            /** @description 业务类型 */
            serviceType?: string;
        };
        WechatMPLoginParams: {
            code?: string;
            encryptedData?: string;
            image?: string;
            iv?: string;
            nickName?: string;
            uuid?: string;
        };
        /** @description 微信小程序消息订阅 */
        WechatMPMessage: {
            /** @description 微信模版码 */
            code?: string;
            /** @description 是否开启 */
            enable?: boolean;
            /** @description 关键字 */
            keywords?: string;
            /** @description 关键字描述（小程序发送消息时使用） */
            keywordsText?: string;
            /** @description 模版名称 */
            name?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 业务场景编码，与 li_notice_message.scene_code 一致 */
            sceneCode?: string;
            /** @description 模版id */
            templateId?: string;
        };
        WechatOfficialAccountSettingVO: {
            accountName?: string;
            articleUrl?: string;
            bound?: boolean;
            enabled?: boolean;
        };
        /** @description 微信转账信息 */
        WechatTransferInfoVO: {
            /** @description 微信应用ID */
            appId?: string;
            /** @description 微信支付商户号 */
            mchId?: string;
            /** @description 微信转账 package 信息 */
            wechatPackage?: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    bindCheckout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentCheckoutDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getGoodsExt: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                goodsId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAppointmentGoodsExtVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getBuyerOrderDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAppointmentBuyerOrderDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    listSlots: {
        parameters: {
            query: {
                skuId: string;
                slotDate: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListAppointmentSlotStockVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    page_4: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                /** @description 是否推荐 */
                recommend: number;
                /** @description 直播间状态 */
                status: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageStudioVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getLiveInfo: {
        parameters: {
            query: {
                roomId: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getUrl: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getAllCity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListRegionVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 地区ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListRegion"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getItemByLastName: {
        parameters: {
            query: {
                lastName: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getRegion: {
        parameters: {
            query: {
                /** @description 城市code */
                cityCode: string;
                /** @description 镇名称 */
                townName: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    baseSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    categoryPageSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    themeSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSliderImage: {
        parameters: {
            query?: never;
            header: {
                uuid: string;
            };
            path: {
                verificationEnums: "LOGIN" | "REGISTER" | "FIND_USER" | "UPDATE_PASSWORD" | "WALLET_PASSWORD" | "BIND_MOBILE";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    verificationImage: {
        parameters: {
            query: {
                xPos: number;
            };
            header: {
                uuid: string;
            };
            path: {
                verificationEnums: "LOGIN" | "REGISTER" | "FIND_USER" | "UPDATE_PASSWORD" | "WALLET_PASSWORD" | "BIND_MOBILE";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSmsCode: {
        parameters: {
            query?: never;
            header: {
                /** @description uuid */
                uuid: string;
            };
            path: {
                /** @description 手机号 */
                mobile: string;
                verificationEnums: "LOGIN" | "REGISTER" | "FIND_USER" | "UPDATE_PASSWORD" | "WALLET_PASSWORD" | "BIND_MOBILE";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    upload: {
        parameters: {
            query: {
                base64: string;
                directoryPath: string;
                file: string;
            };
            header: {
                accessToken: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListDistributionBankCard"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    add_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DistributionBankCardAddDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBankCard"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    delete_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 银行卡ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    setDefault: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 银行卡ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    casHistory: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageDistributionCash"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cash: {
        parameters: {
            query: {
                /** @description 申请金额 */
                price: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    walletLog: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageDistributionWalletLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getDistribution: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistribution"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    bindingDistribution: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 分销员ID */
                distributionId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    customers: {
        parameters: {
            query: {
                query: components["schemas"]["DistributionBuyerCustomerQueryDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBuyerCustomerPageVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    customerDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBuyerCustomerDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    updateCustomerStarred: {
        parameters: {
            query: {
                starred: boolean;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    gradeList: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBuyerGradeListVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    inviteCard: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionInviteCardVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    invitees: {
        parameters: {
            query: {
                query: components["schemas"]["DistributionInviteeQueryDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionInvitePageVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    parentInfo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionParentInfoVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    performance: {
        parameters: {
            query: {
                query: components["schemas"]["DistributionBuyerPerformanceQueryDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBuyerPerformanceVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    promotionPoster: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionPromotionPosterVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    recruitApply: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DistributionRecruitApplyDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionRecruitApplication"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    recruitInviter: {
        parameters: {
            query: {
                distributionId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionRecruitInviterVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    recruitPage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionRecruitPageVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    savePendingRecruitToken: {
        parameters: {
            query: {
                recruitToken: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    recruitProgress: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionRecruitConditionProgressVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shareVisit: {
        parameters: {
            query: {
                distributionId: string;
                goodsId: string;
                shareId?: string;
                skuId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    distributionGoods: {
        parameters: {
            query: {
                distributionGoodsSearchParams: components["schemas"]["DistributionGoodsSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageDistributionGoodsVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    featuredGoods: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListDistributionFeaturedGoodsItemVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    posterContext: {
        parameters: {
            query: {
                distributionId: string;
                goodsId: string;
                skuId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionGoodsPosterVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    goodsSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionFeaturedGoodsSetting"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shareContext: {
        parameters: {
            query: {
                distributionId: string;
                goodsId: string;
                skuId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionGoodsShareVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    buyerOrders: {
        parameters: {
            query: {
                query: components["schemas"]["DistributionBuyerOrderQueryDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBuyerOrderPageVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    buyerOrderDetail: {
        parameters: {
            query: {
                orderItemSn: string;
                orderType?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDistributionBuyerOrderDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    list_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 上级分类ID，全部分类为：0 */
                parentId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListCategoryVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_10: {
        parameters: {
            query: {
                goodsSearchParams: components["schemas"]["GoodsSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageGoods"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_12: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 商品ID */
                goodsId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageGoodsVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getGoodsHotWords: {
        parameters: {
            query: {
                count: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    searchGoods: {
        parameters: {
            query: {
                goodsSearchParams: components["schemas"]["GoodsSearchDTO"];
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePageGoodsIndex"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    searchGoodsRelated: {
        parameters: {
            query: {
                goodsSearchParams: components["schemas"]["GoodsSearchDTO"];
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageGoodsRelatedInfo"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSkuByPage: {
        parameters: {
            query: {
                goodsSearchParams: components["schemas"]["GoodsSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListGoodsSku"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSku: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 商品ID */
                goodsId: string;
                /** @description skuId */
                skuId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMapStringObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    sendMessage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LiveMessage"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageLiveMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageLiveRoomDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getList: {
        parameters: {
            query: {
                liveRoomSearchDTO: components["schemas"]["LiveRoomSearchDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListLiveRoom"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_9: {
        parameters: {
            query: {
                liveRoomSearchDTO: components["schemas"]["LiveRoomSearchDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageLiveRoom"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    pollingData: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageLivePollingDataVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    viewUser: {
        parameters: {
            query: {
                liveRoomId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageLiveUser"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    page: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    editShippingAddress: {
        parameters: {
            query: {
                shippingAddress: components["schemas"]["MemberAddress"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    addShippingAddress: {
        parameters: {
            query: {
                shippingAddress: components["schemas"]["MemberAddress"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    delShippingAddressById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 客户地址ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getShippingAddress: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 客户地址ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getDefaultShippingAddress: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    current_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberCurrentBenefitVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    addGoodsCollection_1: {
        parameters: {
            query?: {
                /** @description 值 */
                num?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    deleteGoodsCollection_1: {
        parameters: {
            query?: {
                /** @description 值 */
                num?: string;
                /**
                 * @description 类型
                 * @example GOODS:商品,STORE:店铺
                 */
                type?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    goodsList_1: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    isCollection_1: {
        parameters: {
            query?: {
                /**
                 * @description 类型
                 * @example GOODS:商品,STORE:店铺
                 */
                type?: string;
            };
            header?: never;
            path: {
                /** @description 值 */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    queryMineEvaluation: {
        parameters: {
            query: {
                evaluationQueryParams: components["schemas"]["EvaluationQueryParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberEvaluation"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    save_3: {
        parameters: {
            query: {
                memberEvaluationDTO: components["schemas"]["MemberEvaluationDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberEvaluationDTO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    queryEvaluationNumber: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 商品ID */
                goodsId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageEvaluationNumberVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    queryGoodsEvaluation: {
        parameters: {
            query: {
                evaluationQueryParams: components["schemas"]["EvaluationQueryParams"];
            };
            header?: never;
            path: {
                /** @description 商品ID */
                goodsId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberEvaluation"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_11: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 评价ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberEvaluationVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_8: {
        parameters: {
            query: {
                params: components["schemas"]["FootPrintQueryParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageGoodsIndex"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    deleteAll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    delAllByIds: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 商品ID */
                ids: string[];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getFootprintNum: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getMemberHistory: {
        parameters: {
            query: {
                params: components["schemas"]["FootPrintQueryParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageGoodsIndex"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    current_1: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
                /** @description 规则编码(可选) */
                ruleKey: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMapStringObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    list_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListMemberGradeDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    rules: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageExperienceRuleProgressListVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_7: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberPointsHistory"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getMemberPointsHistoryVO: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberPointsHistoryVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    current: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    orders: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    buy: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    order: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                sn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cancel_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                sn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    quotes: {
        parameters: {
            query: {
                skuIds: string[];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    addGoodsCollection: {
        parameters: {
            query?: {
                /** @description 值 */
                num?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    deleteGoodsCollection: {
        parameters: {
            query?: {
                /** @description 值 */
                num?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    isCollection: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 值 */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    goodsList: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_6: {
        parameters: {
            query: {
                /** @description 查询参数 */
                memberWithdrawApplyQueryVO: components["schemas"]["MemberWithdrawApplyQueryVO"];
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberWithdrawApply"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getWechatTransferInfo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 申请提现ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageWechatTransferInfoVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    state: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                skuId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageGoodsArrivalStateVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    register_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                skuId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageGoodsArrivalStateVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cancel_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                skuId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    memberSign: {
        parameters: {
            query: {
                time: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListMemberSign"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    memberSign_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    page_3: {
        parameters: {
            query: {
                memberMessageQueryVO: components["schemas"]["MemberMessageQueryVO"];
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get: {
        parameters: {
            query: {
                /** @description 客户消息id */
                messageId: string;
            };
            header?: never;
            path: {
                message_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    read: {
        parameters: {
            query: {
                /** @description 客户消息id */
                messageId: string;
            };
            header?: never;
            path: {
                message_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    deleteMessage_1: {
        parameters: {
            query: {
                /** @description 客户消息id */
                messageId: string;
            };
            header?: never;
            path: {
                message_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_10: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageWechatOfficialAccountSettingVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    applyAfterSaleInfo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单货物编号 */
                sn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAfterSaleApplyVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cancel_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 售后sn */
                afterSaleSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAfterSale"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    delivery: {
        parameters: {
            query: {
                /** @description 物流公司id */
                logisticsId: string;
                /** @description 发货单号 */
                logisticsNo: string;
                /** @description 买家发货时间 */
                mDeliverTime: string;
            };
            header?: never;
            path: {
                /** @description 售后sn */
                afterSaleSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAfterSale"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_9: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 售后单号 */
                sn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAfterSaleVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getAfterSaleReason: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 售后类型 */
                serviceType: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListAfterSaleReason"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getAfterSaleLog: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 售后编号 */
                sn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListAfterSaleLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getStoreAfterSaleAddress: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 售后单号 */
                sn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStoreAfterSaleAddressDTO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_5: {
        parameters: {
            query: {
                /** @description 售后查询参数 */
                searchParams: components["schemas"]["AfterSaleSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageAfterSaleVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    save_2: {
        parameters: {
            query: {
                afterSaleDTO: components["schemas"]["AfterSaleDTO"];
                /** @description 订单货物编号 */
                orderItemSn: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAfterSale"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_1: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                searchParams: components["schemas"]["OrderComplaintSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageOrderComplaint"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    add_2: {
        parameters: {
            query: {
                orderComplaintDTO: components["schemas"]["OrderComplaintDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageOrderComplaint"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_8: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 投诉单ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageOrderComplaintVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    addCommunication: {
        parameters: {
            query: {
                /** @description 投诉单ID */
                complainId: string;
                /** @description 内容 */
                content: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageOrderComplaintCommunicationVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 投诉单ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    queryMineOrder: {
        parameters: {
            query: {
                orderSearchParams: components["schemas"]["OrderSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageOrderSimpleVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    detail_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageOrderDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    deleteOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cancel_1: {
        parameters: {
            query: {
                /** @description 取消原因 */
                reason: string;
            };
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    receiving: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getMapTraces: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPackage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getTraces: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getTracesList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    paymentOrders: {
        parameters: {
            query: {
                payOrderNo: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListOrderSimpleVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    invoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单编号 */
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getAppVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description app类型 */
                appType: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    appVersion: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description app类型 */
                appType: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageAppVersion"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_4: {
        parameters: {
            query: {
                articleSearchParams: components["schemas"]["ArticleSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageArticleVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getArticleCategoryList: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListArticleCategoryVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_7: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 文章ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageArticle"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByType: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 文章类型 */
                type: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageArticle"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    save_1: {
        parameters: {
            query: {
                feedback: components["schemas"]["Feedback"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListLogistics"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_6: {
        parameters: {
            query: {
                pageDataDTO: components["schemas"]["PageDataDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePageDataVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPage_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePageData"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getIndex: {
        parameters: {
            query: {
                /** @description 客户端类型 */
                clientType: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePageDataVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSpecial: {
        parameters: {
            query: {
                body: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePageData"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getShopPage: {
        parameters: {
            query: {
                /** @description 客户端类型 */
                clientType: string;
                /** @description 店铺ID */
                storeId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePageDataVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    h5CallbackCheck: {
        parameters: {
            query?: {
                echostr?: string;
                nonce?: string;
                signature?: string;
                timestamp?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain;charset=UTF-8": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    h5Callback: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": string;
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/xml;charset=UTF-8": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    h5QrCode: {
        parameters: {
            query?: {
                /** @description 过期时间(秒)，最大2592000；不传默认2592000 */
                expireSeconds?: number;
                /** @description 二维码场景值(scene_str)，建议使用业务唯一值，长度不超过64 */
                scene?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    unionIDBind: {
        parameters: {
            query: {
                /** @description type */
                type: string;
                /** @description unionID */
                unionID: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    bindList: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    unionIDBind_1: {
        parameters: {
            query: {
                /** @description type */
                type: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    unionLogin: {
        parameters: {
            query?: never;
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConnectAuthUser"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageToken"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    webAuthorize: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 登录方式:QQ,微信,微信_PC */
                type: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    callBackResult: {
        parameters: {
            query: {
                state: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    autoLogin_1: {
        parameters: {
            query: {
                params: components["schemas"]["WechatMPLoginParams"];
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageToken"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    qrcode: {
        parameters: {
            query: {
                page: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    unlimited: {
        parameters: {
            query: {
                page: string;
                scene: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getScene: {
        parameters: {
            query: {
                id: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    autoLogin: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListWechatMPMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getUserInfo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    appSConfirm: {
        parameters: {
            query: {
                /** @description 操作：0拒绝登录，1同意登录 */
                code: number;
                /** @description sessionToken */
                token: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    appScanner: {
        parameters: {
            query: {
                token: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    bindMobile: {
        parameters: {
            query: {
                /** @description 验证码 */
                code: string;
                /** @description 手机号 */
                mobile: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cancellation: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    canInitPassword: {
        parameters: {
            query: {
                /** @description 新密码 */
                newPassword: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    editOwn: {
        parameters: {
            query: {
                memberEditDTO: components["schemas"]["MemberEditDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getImUser: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getImUserDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 会员Id */
                memberId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageImUserDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    initPassword: {
        parameters: {
            query: {
                /** @description 新密码 */
                newPassword: string;
                password: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    modifyPass: {
        parameters: {
            query: {
                /** @description 新密码 */
                newPassword: string;
                /** @description 旧密码 */
                password: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    createPcSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    refreshToken: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                refreshToken: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    register: {
        parameters: {
            query: {
                code: string;
                /** @description 手机号 */
                mobilePhone: string;
                /** @description 密码 */
                password: string;
                /** @description 分享码 */
                shareCode?: string;
                /** @description 用户名 */
                username: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    resetByMobile_1: {
        parameters: {
            query: {
                code: string;
                /** @description 手机号 */
                mobile: string;
                /** @description 是否保存登录 */
                password: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    resetByMobile: {
        parameters: {
            query: {
                /** @description 是否保存登录 */
                password: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    loginWithSession: {
        parameters: {
            query: {
                beforeSessionStatus: number;
            };
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": Record<string, never>;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shareMall: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getRegisterShareCode: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    smsLogin: {
        parameters: {
            query: {
                /** @description 验证码 */
                code: string;
                /** @description 手机号 */
                mobile: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    userLogin: {
        parameters: {
            query: {
                /** @description 密码 */
                password: string;
                /** @description 用户名 */
                username: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    callback: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    callback_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    notify_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    notify_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    payment: {
        parameters: {
            query: {
                /** @description 支付参数 */
                payParam: components["schemas"]["PayParam"];
            };
            header?: never;
            path: {
                /** @description 调起方式 */
                paymentClient: string;
                /** @description 支付方式 */
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    paymentResult: {
        parameters: {
            query: {
                payParam: components["schemas"]["PayParam"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    paymentParams: {
        parameters: {
            query: {
                /** @description 客户端类型 */
                client?: string;
                payParam: components["schemas"]["PayParam"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    transferNotifyUrl: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    transferNotifyUrl_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    notify: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    notify_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                paymentMethod: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    view: {
        parameters: {
            query: {
                query: components["schemas"]["PaymentSuccessQuery"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePaymentSuccessViewVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getCouponList: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
                queryParam: components["schemas"]["CouponSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageCouponVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    activity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListMemberCoupon"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getCouponsByCanUse: {
        parameters: {
            query: {
                pageVo: components["schemas"]["PageVO"];
                param: components["schemas"]["MemberCouponSearchParams"];
                totalPrice: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberCoupon"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 优惠券ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberCoupon"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getCoupons: {
        parameters: {
            query: {
                pageVo: components["schemas"]["PageVO"];
                param: components["schemas"]["MemberCouponSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageMemberCoupon"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getMemberCouponsNum: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getCouponPackageDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 券礼包活动ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageCouponPackageVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    receiveCouponPackage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 券礼包活动ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListMemberCoupon"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    receiveCoupon: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 优惠券ID */
                couponId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    receiveLiveCoupon: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 优惠券ID */
                couponId: string;
                /** @description 直播间ID */
                liveRoomId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberCoupon"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    pageMemberCards: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
                params: components["schemas"]["GiftCardCashMemberCardSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageGiftCardCashMemberCardVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    activateMemberCard: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                memberCardId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    bindMemberCard: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GiftCardCashBindDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    kanjiaActivityGoodsPage: {
        parameters: {
            query: {
                kanjiaActivityGoodsParams: components["schemas"]["KanjiaActivityGoodsParams"];
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageKanjiaActivityGoodsListVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    launchKanJiaActivity: {
        parameters: {
            query: {
                /** @description 砍价活动商品ID */
                id: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageKanjiaActivityLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getKanjiaActivityGoods: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 砍价活动商品ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageKanjiaActivityGoodsVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getKanJiaActivity: {
        parameters: {
            query: {
                kanjiaActivitySearchParams: components["schemas"]["KanjiaActivitySearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageKanjiaActivityVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getKanjiaActivityLog: {
        parameters: {
            query: {
                kanJiaActivityLogQuery: components["schemas"]["KanJiaActivityLogQuery"];
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageKanjiaActivityLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    helpKanJia: {
        parameters: {
            query: {
                /** @description 砍价活动ID */
                kanJiaActivityId: string;
            };
            header?: never;
            path: {
                kanjiaActivityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageKanjiaActivityLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPointsGoodsPage_2: {
        parameters: {
            query: {
                kanjiaActivityQuery: components["schemas"]["KanjiaActivityQuery"];
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageKanjiaActivity"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    activities_1: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    chances: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 抽奖活动ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    draw: {
        parameters: {
            query: {
                /** @description 用户确认的积分费用，免费为0 */
                expectedPoints?: number;
                /** @description 会员内唯一请求号，1至64位字母、数字或横线；重试必须复用 */
                requestId: string;
            };
            header?: never;
            path: {
                /** @description 抽奖活动ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    claimDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 领奖记录ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    claimAddress: {
        parameters: {
            query: {
                /** @description 本人收货地址ID */
                addressId: string;
                /** @description 下单客户端来源：H5、PC、WECHAT_MP、APP、UNKNOWN */
                client?: "H5" | "PC" | "WECHAT_MP" | "APP" | "UNKNOWN";
            };
            header?: never;
            path: {
                /** @description 领奖记录ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    receive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 领奖记录ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    records_1: {
        parameters: {
            query: {
                /** @description 抽奖活动ID，不传则查询本人全部活动记录 */
                activityId?: string;
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    detail_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePickupCardDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    preview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PickupCardRedeemDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePickupCardPreviewVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    redeem: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PickupCardRedeemDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPintuanCategory: {
        parameters: {
            query: {
                categoryPath: string;
                goodsName: string;
                pageVo: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPagePromotionGoods"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPintuanMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pintuanId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListPintuanMemberVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    share: {
        parameters: {
            query: {
                parentOrderSn: string;
                skuId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePintuanShareVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    activities: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPagePointsCouponVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    exchange: {
        parameters: {
            query: {
                /** @description 用户确认的兑换积分数，服务端再次核对活动价格 */
                points: number;
                /** @description 会员内唯一请求号，重试必须复用 */
                requestId: string;
            };
            header?: never;
            path: {
                /** @description 积分兑券活动ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePointsCouponRecord"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    records: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPagePointsCouponRecord"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPointsGoodsPage: {
        parameters: {
            query: {
                page: components["schemas"]["PageVO"];
                searchParams: components["schemas"]["PointsGoodsSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPagePointsGoods"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPointsGoodsPage_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 积分商品ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessagePointsGoodsVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    page_2: {
        parameters: {
            query: {
                name: string;
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPagePointsGoodsCategory"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSeckillTime: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListSeckillTimelineVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getSeckillGoods: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                timeline: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListSeckillGoodsVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 自提点ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStoreAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_4: {
        parameters: {
            query: {
                pageVo: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description 店铺Id */
                storeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageStoreAddress"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_2: {
        parameters: {
            query: {
                entity: components["schemas"]["StoreSearchParams"];
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageStoreVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    apply: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStoreDetailVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    applyFirstStep_2: {
        parameters: {
            query: {
                storeCompanyDTO: components["schemas"]["StoreCompanyDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    applyFirstStep_1: {
        parameters: {
            query: {
                storeBankDTO: components["schemas"]["StoreBankDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    applyFirstStep: {
        parameters: {
            query: {
                storeOtherInfoDTO: components["schemas"]["StoreOtherInfoDTO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    detail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStoreBasicInfoVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    licencePhoto: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStoreOtherVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    storeGoodsLabel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListStoreGoodsLabelVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getStoreUser: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStore"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getStoreUserDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺Id */
                storeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStore"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    add_1: {
        parameters: {
            query: {
                /** @description 购物车类型，默认加入购物车 */
                cartType: string;
                /** @description 此产品的购买数量 */
                num: number;
                /** @description 产品ID */
                skuId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    clean: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cartAll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageTradeDTO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cartChecked: {
        parameters: {
            query: {
                /** @description 购物车购买：CART/立即购买：BUY_NOW/拼团购买：PINTUAN / 积分购买：POINT */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageTradeDTO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cartCount: {
        parameters: {
            query?: {
                checked?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageLong"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    cartCouponNum: {
        parameters: {
            query: {
                /** @description 购物车购买：CART/立即购买：BUY_NOW/拼团购买：PINTUAN / 积分购买：POINT */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageLong"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    crateTrade: {
        parameters: {
            query: {
                /** @description 交易参数 */
                tradeParams: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TradeParams"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    selectCoupon: {
        parameters: {
            query: {
                /** @description 优惠券id */
                memberCouponId: string;
                /** @description 使用true 弃用false */
                used: boolean;
                /** @description 购物车购买：CART/立即购买：BUY_NOW/拼团购买：PINTUAN / 积分购买：POINT */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    selectGiftCard: {
        parameters: {
            query: {
                /** @description 礼品卡凭证id（used=false且不传则清空全部） */
                credentialId: string;
                /** @description 使用true 弃用false */
                used: boolean;
                /** @description 购物车购买：CART/立即购买：BUY_NOW/拼团购买：PINTUAN / 积分购买：POINT */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    selectReceipt: {
        parameters: {
            query: {
                /** @description 发票信息 */
                receiptVO: components["schemas"]["ReceiptVO"];
                /** @description 购物车购买：CART/立即购买：BUY_NOW/拼团购买：PINTUAN / 积分购买：POINT */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shippingAddress: {
        parameters: {
            query: {
                /** @description 收货地址id */
                shippingAddressId: string;
                /** @description 购物车类型 */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shippingMethod: {
        parameters: {
            query: {
                /** @description 配送方式：SELF_PICK_UP(自提),LOCAL_TOWN_DELIVERY(同城配送),LOGISTICS(物流) */
                shippingMethod: string;
                /** @description 购物车类型 */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shippingMethodList: {
        parameters: {
            query: {
                /** @description 购物车类型 */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    updateAll: {
        parameters: {
            query: {
                /** @description 是否选中 */
                checked: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    updateChecked: {
        parameters: {
            query: {
                /** @description 是否选中 */
                checked: boolean;
            };
            header?: never;
            path: {
                /** @description 产品id数组 */
                skuId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    update_1: {
        parameters: {
            query: {
                /** @description 产品数量 */
                num: number;
            };
            header?: never;
            path: {
                /** @description 产品id数组 */
                skuId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    delete: {
        parameters: {
            query: {
                /** @description 产品id */
                skuIds: string[];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    updateStoreAll: {
        parameters: {
            query: {
                /** @description 是否选中 */
                checked: boolean;
            };
            header?: never;
            path: {
                /** @description 卖家id */
                storeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    shippingSelfPickAddress: {
        parameters: {
            query: {
                /** @description 自提地址id */
                storeAddressId: string;
                /** @description 购物车类型 */
                way: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getPage: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                searchParams: components["schemas"]["ReceiptSearchParams"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageOrderReceiptDTO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    save: {
        parameters: {
            query: {
                receipt: components["schemas"]["Receipt"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageReceipt"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageReceipt"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    create: {
        parameters: {
            query: {
                /** @description 充值金额 */
                price: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageRecharge"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage_1: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageWalletLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    page_1: {
        parameters: {
            query: {
                memberReceiptVO: components["schemas"]["MemberReceiptVO"];
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    add: {
        parameters: {
            query: {
                memberReceiptAddVO: components["schemas"]["MemberReceiptAddVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    update: {
        parameters: {
            query: {
                memberReceiptAddVO: components["schemas"]["MemberReceiptAddVO"];
            };
            header?: never;
            path: {
                /** @description 客户发票id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    deleteMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 客户发票id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getByPage: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageIPageRecharge"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    get_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageMemberWalletVO"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    checkPassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    setPassword: {
        parameters: {
            query: {
                /** @description 支付密码 */
                password: string;
            };
            header: {
                uuid: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    updatePassword: {
        parameters: {
            query: {
                /** @description 新支付密码 */
                newPassword: string;
                /** @description 旧支付密码 */
                oldPassword: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    withdrawal: {
        parameters: {
            query: {
                /** @description 第三方登录账号 */
                connectNumber: string;
                /** @description 提现金额 */
                price: number;
                /** @description 真实姓名 */
                realName: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageBoolean"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    minPrice: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
}
