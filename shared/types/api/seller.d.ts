/**
 * 商家端 (manager-api /store) OpenAPI 3.1.0 自动生成类型定义
 * 数据来源: http://127.0.0.1:8887/v3/api-docs/store
 * 请勿手工修改本文件；后端接口变更后请执行 `pnpm gen:types` 重新生成。
 */
/* eslint-disable */
export type paths = {
    "/store/appointment/calendar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 服务月历汇总 */
        get: operations["calendarMonth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/calendar/day": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 服务月历当日明细 */
        get: operations["calendarDay"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 店铺预约配置列表 */
        get: operations["listConfig"];
        put?: never;
        /** 保存店铺预约配置 */
        post: operations["saveConfig"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/goods-ext": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 保存预约商品扩展设置 */
        post: operations["saveGoodsExt"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/goods-ext/{goodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询预约商品扩展设置 */
        get: operations["getGoodsExt"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/service-staff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 服务人员分页 */
        get: operations["pageStaff_1"];
        put?: never;
        /** 保存服务人员 */
        post: operations["saveStaff_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/service-staff/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除服务人员 */
        delete: operations["deleteStaff_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/service-staff/enabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 启用服务人员列表 */
        get: operations["listEnabledStaff"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/settings/in-store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 到店服务设置 */
        get: operations["getInStoreSettings"];
        /** 保存到店服务设置 */
        put: operations["saveInStoreSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/settings/on-site": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 上门服务设置 */
        get: operations["getOnSiteSettings"];
        /** 保存上门服务设置 */
        put: operations["saveOnSiteSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/staff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 服务人员分页 */
        get: operations["pageStaff"];
        put?: never;
        /** 保存服务人员 */
        post: operations["saveStaff"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/staff/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除服务人员 */
        delete: operations["deleteStaff"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/system-forms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 系统表单分页 */
        get: operations["pageSystemForms"];
        put?: never;
        /** 保存系统表单 */
        post: operations["saveSystemForm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/system-forms/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 系统表单详情 */
        get: operations["getSystemForm"];
        put?: never;
        post?: never;
        /** 删除系统表单 */
        delete: operations["deleteSystemForm"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/system-forms/enabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 启用系统表单列表 */
        get: operations["listEnabledSystemForms"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/verification/order-by-sn/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 按订单号查询预约核销信息 */
        get: operations["getVerificationByOrderSn"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/verification/order/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 按核销码查询预约订单 */
        get: operations["getOrderByVerificationCode_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/verification/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 核销预约码 */
        post: operations["verifyCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/work-orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 工单分页 */
        get: operations["pageWorkOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/work-orders/{id}/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 领取工单 */
        post: operations["claimWorkOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/work-orders/{id}/end-service": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 结束服务 */
        post: operations["endService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/work-orders/{id}/reassign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 改派服务人员 */
        post: operations["reassignWorkOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/appointment/work-orders/status-counts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 工单状态统计 */
        get: operations["workOrderStatusCounts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/commodity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取店铺直播商品列表 */
        get: operations["page_6"];
        put?: never;
        /** @description 添加店铺直播商品 */
        post: operations["addCommodity"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/commodity/{goodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 删除店铺直播商品 */
        delete: operations["delete_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/studio": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取店铺直播间列表 */
        get: operations["page_5"];
        put?: never;
        /** @description 添加直播间 */
        post: operations["add_6"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/studio/deleteInRoom/{roomId}/{liveGoodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 店铺直播间删除商品 */
        delete: operations["deleteInRoom"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/studio/edit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改直播间 */
        put: operations["edit_8"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/studio/push/{roomId}/{liveGoodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 店铺直播间添加商品 */
        put: operations["push"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/broadcast/studio/studioInfo/{studioId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取店铺直播间详情 */
        get: operations["studioInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/clerk": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取店员列表 */
        get: operations["page_4"];
        put?: never;
        /** @description 添加店员 */
        post: operations["add_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/clerk/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取店员详细 */
        get: operations["get_5"];
        /** @description 修改店员 */
        put: operations["edit_7"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/clerk/{mobile}/check": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 检测手机号码有效性 */
        post: operations["check"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/clerk/delByIds/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 删除店员 */
        delete: operations["deleteClerk"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/clerk/enable/{clerkId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 禁/启 用 店员 */
        put: operations["disable"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/clerk/resetPassword/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 重置密码 */
        post: operations["resetPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/file": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取自己的图片资源 */
        get: operations["getFileList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/file/delete/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 文件删除 */
        delete: operations["delete_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/file/rename": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 文件重命名 */
        post: operations["upload_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/fileDirectory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取文件目录列表 */
        get: operations["getSceneFileList"];
        /** 修改文件目录 */
        put: operations["editSceneFileList"];
        /** 添加文件目录 */
        post: operations["addSceneFileList"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/fileDirectory/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除文件目录 */
        delete: operations["deleteSceneFileList"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/IM": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取IM接口前缀 */
        get: operations["getUrl_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/common/region/allCity": {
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
    "/store/common/region/item/{id}": {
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
    "/store/common/region/name": {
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
    "/store/common/region/region": {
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
    "/store/common/site": {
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
    "/store/common/site/theme": {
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
    "/store/common/slider/{verificationEnums}": {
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
    "/store/common/sms/{verificationEnums}/{mobile}": {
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
    "/store/common/upload/file": {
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
    "/store/department": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取树状结构 */
        get: operations["getByPage"];
        put?: never;
        /** @description 新增部门 */
        post: operations["save_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/department/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查看部门详情 */
        get: operations["get_4"];
        /** @description 更新部门 */
        put: operations["update_4"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/department/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 删除部门 */
        delete: operations["delAllByIds_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/departmentRole/{departmentId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查看部门拥有的角色 */
        get: operations["get_3"];
        /** @description 更新部门角色 */
        put: operations["update_3"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/distribution/goods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取分销员商品列表 */
        get: operations["distributionGoods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/distribution/goods/{id}/commission": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改分销商品佣金 */
        put: operations["updateCommission"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/distribution/goods/cancel/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 取消分销商品 */
        delete: operations["cancel_4"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/distribution/goods/checked/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 选择商品参与分销 */
        put: operations["distributionCheckGoods"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/distribution/goods/checked/batch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 批量选择商品参与分销 */
        post: operations["distributionBatchCheckGoods"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/distribution/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取分销订单列表 */
        get: operations["distributionOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/finance/bill-list/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出本店结算单列表 */
        get: operations["exportBillList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/finance/report/store-summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 本店周期财务汇总 */
        get: operations["storeSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/finance/report/store-summary/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出本店周期财务汇总 */
        get: operations["exportStoreSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/finance/store-flow/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出本店流水 */
        get: operations["exportStoreFlow"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/arrival-notice": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 本店缺货登记SKU汇总 */
        get: operations["summary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/arrival-notice/{skuId}/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 本店缺货登记通知结果 */
        get: operations["records"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/arrival-notice/restock/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 本店缺货登记商品主动补货 */
        put: operations["restock"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 单条新增卡密 */
        post: operations["add_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 卡池导出 */
        get: operations["export_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量导入卡密 */
        post: operations["importCardKeys"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/import/template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 下载卡密导入模板 */
        get: operations["downloadImportTemplate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 卡池分页列表 */
        get: operations["list_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/stats/{skuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 卡池状态统计 */
        get: operations["stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/card-key/void/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 作废卡密 */
        put: operations["voidCard"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/category/{categoryId}/brands": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取所选分类关联的品牌信息 */
        get: operations["queryBrands"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/category/all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取店铺经营的分类 */
        get: operations["getListAll"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/categoryParameters/{category_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询某分类下绑定的参数信息 */
        get: operations["getCategoryParam"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/batch/update/alert/stocks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 批量修改商品预警库存 */
        put: operations["batchUpdateAlertQuantity"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 新增商品 */
        post: operations["save_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 删除商品 */
        put: operations["deleteGoods"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/downloadStockTemplate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 下载商品库存导入模板 */
        get: operations["downloadStockTemplate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/freight": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 设置商品运费模板 */
        put: operations["freight"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取 */
        get: operations["get_20"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/goodsNumber": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商品数量 */
        get: operations["getGoodsNumVO"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/importStockExcel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 上传商品库存列表 */
        post: operations["importStockExcel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取商品列表 */
        get: operations["getByPage_12"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/list/stock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取库存告警商品列表 */
        get: operations["getWarningStockByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/queryExportStock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取商品Sku列表 */
        get: operations["queryExportStock"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/schedule/market": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 定时上下架商品
         * @description 触发时间为到秒的Date类型，建议格式：yyyy-MM-dd HH:mm:ss
         */
        post: operations["scheduleMarket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/schedule/market/{goodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 取消商品定时上下架计划 */
        delete: operations["cancelSchedule"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/sku/{goodsId}/{skuId}": {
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
    "/store/goods/goods/sku/{goodsId}/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 根据goodsId分页获取商品规格列表 */
        get: operations["getSkuByList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/sku/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取商品Sku列表 */
        get: operations["getSkuByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/under": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 下架商品
         * @description 下架商品时使用
         */
        put: operations["underGoods"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/up": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 上架商品
         * @description 上架商品时使用
         */
        put: operations["unpGoods"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/update/{goodsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改商品 */
        put: operations["update_2"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/update/alert/stocks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改商品预警库存 */
        put: operations["updateAlertQuantity"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goods/update/stocks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改商品库存 */
        put: operations["updateStocks"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/goodsUnit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取商品计量单位 */
        get: operations["getByPage_11"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/import/downLoad": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 下载导入模板
         * @description 下载导入模板
         */
        get: operations["download_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/import/downLoad/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 下载导入模板（多规格v2）
         * @description 下载多规格商品批量导入模板
         */
        get: operations["downloadV2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/import/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 上传文件，商品批量添加 */
        post: operations["importExcel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/import/import/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 上传文件，商品批量添加（多规格v2） */
        post: operations["importGoodsV2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/label": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前店铺商品分类列表 */
        get: operations["list_1"];
        /** 修改店铺商品分类 */
        put: operations["edit_6"];
        /** 添加店铺商品分类 */
        post: operations["add"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/label/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除店铺商品分类 */
        delete: operations["delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/goods/label/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取店铺商品分类详情 */
        get: operations["getStoreGoodsLabel"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/evaluation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取客户评论列表 */
        get: operations["getByPage_10"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/evaluation/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取 */
        get: operations["get_19"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/evaluation/reply/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 回复评价 */
        put: operations["reply"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/footprint": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取 */
        get: operations["getByPage_9"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/storeAddress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家自提点分页 */
        get: operations["get_7"];
        put?: never;
        /** @description 添加 */
        post: operations["add_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/storeAddress/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家自提点信息 */
        get: operations["get_2"];
        /** @description 编辑 */
        put: operations["edit_5"];
        post?: never;
        /** @description 删除 */
        delete: operations["delByIds"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/user": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前登录店铺接口 */
        get: operations["getStoreInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/member/user/info": {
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
    "/store/menu/memberMenu": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取所有菜单---根据当前用户角色 */
        get: operations["memberMenu"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/menu/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取所有菜单 */
        get: operations["getAllMenuList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/message/storeMessage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家消息 */
        get: operations["getPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/message/storeMessage/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 彻底删除操作 */
        delete: operations["disabled"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/message/storeMessage/{id}/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** 删除操作 */
        delete: operations["deleteMessage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/message/storeMessage/{id}/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 已读操作 */
        put: operations["readMessage"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/message/storeMessage/{id}/reduction": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 回收站还原消息 */
        put: operations["reductionMessage"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/message/storeMessage/all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家消息总汇 */
        get: operations["getPage_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看售后服务详情 */
        get: operations["get_18"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/afterSaleNumVO": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取售后数量 */
        get: operations["getAfterSaleNumVO"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/confirm/{afterSaleSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 卖家确认收货 */
        put: operations["confirm"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/exportAfterSaleOrder": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取导出售后服务列表列表 */
        get: operations["exportAfterSaleOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/getDeliveryTraces/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查看买家退货物流踪迹 */
        get: operations["getDeliveryTraces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/getStoreAfterSaleAddress/{sn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家售后收件地址 */
        get: operations["getStoreAfterSaleAddress_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取售后服务 */
        get: operations["getByPage_8"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/afterSale/review/{afterSaleSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 审核售后申请 */
        put: operations["review"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/bill/{id}/getDistributionFlow": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家分销订单流水分页 */
        get: operations["getDistributionFlow"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/bill/{id}/getStoreFlow": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取商家结算单流水分页 */
        get: operations["getStoreFlow"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/bill/check/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 核对结算单 */
        put: operations["examine"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/bill/downLoad/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 下载结算单 */
        get: operations["downLoadDeliverExcel_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/bill/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取结算单 */
        get: operations["get_17"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/bill/getByPage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取结算单分页 */
        get: operations["getByPage_7"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/complain": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页获取 */
        get: operations["get_1"];
        /** 修改申诉信息 */
        put: operations["update_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/complain/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 通过id获取 */
        get: operations["get_16"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/complain/appeal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 申诉 */
        put: operations["appeal"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/complain/communication": {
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
    "/store/order/complain/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改状态 */
        put: operations["updateStatus"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询订单列表 */
        get: operations["queryMineOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 订单明细 */
        get: operations["detail_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/{orderSn}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 取消订单 */
        post: operations["cancel_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/{orderSn}/createElectronicsFaceSheet": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 创建电子面单 */
        post: operations["createElectronicsFaceSheet"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/{orderSn}/fulfill": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 订单发货（整单 / 拆单 / 无需配送） */
        post: operations["fulfill"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/{orderSn}/sellerRemark": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 卖家订单备注 */
        put: operations["sellerRemark"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/{orderSn}/shunfeng/delivery": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 订单顺丰发货 */
        post: operations["shunFengDelivery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/batchDeliver": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 上传文件进行订单批量发货 */
        post: operations["batchDeliver"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/downLoadDeliverExcel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 下载待发货的订单列表 */
        get: operations["downLoadDeliverExcel"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/getOrderByVerificationCode/{verificationCode}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 根据核验码获取订单信息 */
        get: operations["getOrderByVerificationCode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/getPackage/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查看包裹列表 */
        get: operations["getPackage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/getTraces/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询物流踪迹 */
        get: operations["getTraces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/getTracesList/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询物流踪迹 */
        get: operations["getTracesList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/orderNum": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取订单数量 */
        get: operations["getOrderNumVO"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/queryExportOrder": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询订单导出列表 */
        get: operations["queryExportOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/take/{orderSn}/{verificationCode}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 订单核验 */
        put: operations["take"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/update/{orderSn}/consignee": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 修改收货人信息 */
        post: operations["consignee"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/verification/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 按核销码核销 */
        post: operations["confirmVerification"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/verification/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 核销码预览 */
        get: operations["previewVerification"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/order/verification/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 核销记录 */
        get: operations["verificationRecords"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/order/orderLog/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 通过订单编号获取订单日志 */
        get: operations["get_15"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/article/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查看文章 */
        get: operations["get_14"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/article/getByPage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取 */
        get: operations["getByPage_6"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家物流公司列表，如果已选择则checked有值 */
        get: operations["get_13"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 取消选择物流公司 */
        delete: operations["cancel_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/{logisticsId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 选择物流公司 */
        post: operations["checked"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/{logisticsId}/getStoreLogistics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取店铺-物流公司详细信息 */
        get: operations["getStoreLogistics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/{logisticsId}/updateStoreLogistics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改电子面单参数 */
        put: operations["updateStoreLogistics"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/getChecked": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家已选择物流公司列表 */
        get: operations["getChecked"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/getCheckedFaceSheet": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家已选择物流公司并且使用电子面单列表 */
        get: operations["getCheckedFaceSheet"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/other/logistics/setting": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取IM接口前缀 */
        get: operations["getUrl"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 注销接口 */
        post: operations["logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/modifyPass": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 修改密码 */
        post: operations["modifyPass"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/refresh/{refreshToken}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 刷新token */
        get: operations["refreshToken"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/resetByMobile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 通过短信重置密码 */
        post: operations["resetByMobile_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/resetPassword": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 修改密码 */
        post: operations["resetByMobile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/smsLogin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 短信登录接口 */
        post: operations["smsLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/passport/login/userLogin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 登录接口 */
        post: operations["userLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 新建报损单 */
        post: operations["create_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取报损单详情 */
        get: operations["get_12"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 审核通过 */
        put: operations["approve"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 作废报损单 */
        put: operations["cancel_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}/complete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 完成报损并扣减库存 */
        put: operations["complete"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取报损单明细 */
        get: operations["items_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}/reject": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 审核驳回 */
        put: operations["reject"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/{id}/submit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 提交报损单 */
        put: operations["submit_2"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页查询报损单 */
        get: operations["page_10"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/damage-report/status-count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 报损单各状态数量 */
        get: operations["statusCount_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inbound": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 入库单分页 */
        get: operations["page_3"];
        put?: never;
        /** 创建入库单 */
        post: operations["create_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inbound/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 入库单详情 */
        get: operations["detail_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inbound/{id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 入库单明细列表 */
        get: operations["items"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inventory-count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 新建盘点单 */
        post: operations["create_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inventory-count/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取盘点单详情 */
        get: operations["get_11"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inventory-count/{id}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 下载盘点单明细 */
        get: operations["download"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inventory-count/{id}/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出盘点单明细 Excel */
        get: operations["export"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inventory-count/{id}/items/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页查看盘点单明细 */
        get: operations["itemsPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/inventory-count/page": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 盘点单分页列表 */
        get: operations["page_9"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 采购单分页 */
        get: operations["page_2"];
        put?: never;
        /** 新建采购单 */
        post: operations["create_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/order/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 采购单详情 */
        get: operations["detail_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/order/audit/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 审核采购单 */
        put: operations["audit_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/order/close/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 关闭采购单 */
        put: operations["close"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/order/status-count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 采购单各状态数量 */
        get: operations["statusCount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/order/submit/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 提交采购单 */
        put: operations["submit_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/procurement/reason": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 出入库原因列表 */
        get: operations["page_8"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/coupon": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取优惠券列表 */
        get: operations["getCouponList"];
        /** @description 修改优惠券 */
        put: operations["updateCoupon"];
        /** @description 添加优惠券 */
        post: operations["addCoupon"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/coupon/{couponId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取优惠券详情 */
        get: operations["getCouponList_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/coupon/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 批量删除优惠券 */
        delete: operations["delAllByIds"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/coupon/received": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取优惠券领取详情 */
        get: operations["getReceiveByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/coupon/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改优惠券状态 */
        put: operations["updateCouponStatus_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/fullDiscount": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 根据条件分页查询满优惠活动 */
        get: operations["getFullDiscountByPage"];
        /** @description 修改满优惠活动 */
        put: operations["editFullDiscount"];
        /** @description 新增满优惠活动 */
        post: operations["addFullDiscount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/fullDiscount/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 通过id获取 */
        get: operations["get_10"];
        put?: never;
        post?: never;
        /** @description 删除满优惠活动 */
        delete: operations["deleteFullDiscount"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/fullDiscount/status/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改满额活动状态 */
        put: operations["updateCouponStatus"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/pintuan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 根据条件分页查询拼团活动列表 */
        get: operations["getPintuanByPage"];
        /** @description 修改拼团活动 */
        put: operations["editPintuan"];
        /** @description 添加拼团活动 */
        post: operations["addPintuan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/pintuan/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 通过id获取 */
        get: operations["get_9"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/pintuan/{pintuanId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 手动删除拼团活动 */
        delete: operations["deletePintuan"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/pintuan/goods/{pintuanId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 根据条件分页查询拼团活动商品列表 */
        get: operations["getPintuanGoodsByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/pintuan/status/{pintuanId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 操作拼团活动状态 */
        put: operations["openPintuan"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/seckill": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取秒杀活动列表 */
        get: operations["getSeckillPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/seckill/{seckillId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取秒杀活动信息 */
        get: operations["getSeckill"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/seckill/apply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取秒杀活动申请列表 */
        get: operations["getSeckillApplyPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/seckill/apply/{seckillApplyId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取秒杀活动申请 */
        get: operations["getSeckillApply"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/seckill/apply/{seckillId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 添加秒杀活动申请 */
        post: operations["addSeckillApply"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/promotion/seckill/apply/{seckillId}/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 删除秒杀活动商品 */
        delete: operations["deleteSeckillApply"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查询店铺角色 */
        get: operations["page_1"];
        put?: never;
        /** @description 添加角色 */
        post: operations["add_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/role/{ids}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 批量删除店铺角色 */
        delete: operations["delByIds_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/role/{roleId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 编辑店铺角色 */
        put: operations["edit_4"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/roleMenu/{roleId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 查看某角色拥有到菜单 */
        get: operations["get_6"];
        put?: never;
        /** @description 保存角色菜单 */
        post: operations["save"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/setting/freightTemplate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 商家运费模板列表 */
        get: operations["list_2"];
        put?: never;
        /** @description 添加商家运费模板 */
        post: operations["add_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/setting/freightTemplate/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家运费模板详情 */
        get: operations["list"];
        /** @description 修改商家运费模板 */
        put: operations["edit_2"];
        post?: never;
        /** @description 删除商家运费模板 */
        delete: operations["edit_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/log/getAllByPage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取全部 */
        get: operations["getAllByPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/pageData/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取页面信息 */
        get: operations["getPageData"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/pageData/{pageClientType}/pageDataList": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 页面列表 */
        get: operations["pageDataList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/pageData/release/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 发布页面 */
        put: operations["release"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/pageData/removePageData/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** @description 删除页面 */
        delete: operations["remove"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/pageData/save": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 添加页面 */
        post: operations["addPageData"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/pageData/update/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改页面 */
        put: operations["updatePageData"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/storeSettings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家设置 */
        get: operations["get"];
        /** @description 修改商家设置 */
        put: operations["edit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/storeSettings/merchantEuid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** @description 修改商家设置 */
        put: operations["edit_1"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/storeSettings/mp-qrcode": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 当前店铺首页小程序葵花码 */
        get: operations["mpQrcode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/storeSettings/storeAfterSaleAddress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家退货收件地址 */
        get: operations["getStoreAfterSaleAddress"];
        /** @description 修改商家退货收件地址 */
        put: operations["editStoreAfterSaleAddress"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/storeSettings/storeDeliverGoodsAddress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取商家发货地址 */
        get: operations["getStoreDeliverGoodsAddress"];
        /** @description 修改商家发货地址 */
        put: operations["editStoreDeliverGoodsAddress"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/settings/storeSettings/storeDetail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 获取当前商家入驻详情 */
        get: operations["getStoreDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/goods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取统计列表,排行前一百的数据 */
        get: operations["getByPage_5"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/index": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取首页查询数据 */
        get: operations["index"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/index/top100": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取统计列表,排行前一百的数据 */
        get: operations["getByPage_4"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 订单图表统计 */
        get: operations["statisticsChart"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/order/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 订单统计 */
        get: operations["order"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/order/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 订单概览统计 */
        get: operations["overview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/order/refund": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 退单统计 */
        get: operations["refund"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/refundOrder/getByPage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取退款统计列表 */
        get: operations["getByPage_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/refundOrder/getPrice": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取退款统计金额 */
        get: operations["getPrice"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/goods-comparison": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 商品同比环比报表 */
        get: operations["goodsComparison"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/goods-comparison/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出商品同比环比报表 */
        get: operations["exportGoodsComparison"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/goods-sales-summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 商品销售汇总报表 */
        get: operations["goodsSalesSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/goods-sales-summary/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出商品销售汇总报表 */
        get: operations["exportGoodsSalesSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/sales-order-detail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 销售订单明细报表 */
        get: operations["salesOrderDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/sales-order-detail/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出销售订单明细报表 */
        get: operations["exportSalesOrderDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/store-performance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 店铺业绩报表 */
        get: operations["storePerformance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/report/store-performance/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 导出店铺业绩报表 */
        get: operations["exportStorePerformance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/statistics/view/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 流量数据 表单获取 */
        get: operations["getByPage_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/stock/flow": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 库存流水分页列表 */
        get: operations["page_7"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/stock/outbound": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 出库单分页列表 */
        get: operations["page"];
        put?: never;
        /** 创建出库单（保存草稿） */
        post: operations["create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/stock/outbound/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 出库单详情（含明细） */
        get: operations["detail"];
        /** 编辑出库单（草稿或已驳回） */
        put: operations["update"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/stock/outbound/audit/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 审核出库单 */
        put: operations["audit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/stock/outbound/cancel/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 作废出库单 */
        put: operations["cancel"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/stock/outbound/submit/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 提交出库单审核 */
        put: operations["submit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 分页获取 */
        get: operations["getByPage_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/{id}/electronic/issue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 提交百望电子发票开具申请 */
        post: operations["issueElectronicInvoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/{id}/electronic/red": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 百望电子发票快捷冲红 */
        post: operations["fastRedElectronicInvoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/{id}/electronic/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 重推失败的百望电子发票 */
        post: operations["retryElectronicInvoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/{id}/invoicing": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 开发票 */
        post: operations["invoicing"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/electronic/mode": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 获取电子发票开启状态与开票主体模式 */
        get: operations["getElectronicInvoiceMode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/get/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 通过id获取 */
        get: operations["get_8"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/store/trade/receipt/get/orderSn/{orderSn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 通过订单编号获取 */
        get: operations["getByOrderSn"];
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
        AfterSaleNumVO: {
            /**
             * Format: int32
             * @description 申请中售后数量
             */
            applyNum?: number;
            /**
             * Format: int32
             * @description 买家取消售后售后数量
             */
            buyerCancelNum?: number;
            /**
             * Format: int32
             * @description 待卖家收货售后数量
             */
            buyerReturnNum?: number;
            /**
             * Format: int32
             * @description 已完成售后数量
             */
            completeNum?: number;
            /**
             * Format: int32
             * @description 已通过售后数量
             */
            passNum?: number;
            /**
             * Format: int32
             * @description 已拒绝售后数量
             */
            refuseNum?: number;
            /**
             * Format: int32
             * @description 卖家确认收货售后数量
             */
            sellerConfirmNum?: number;
            /**
             * Format: int32
             * @description 卖家终止售后售后数量
             */
            sellerTerminationNum?: number;
            /**
             * Format: int32
             * @description 等待平台退款售后数量
             */
            waitRefundNum?: number;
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
        /** @description 预约商品扩展保存 */
        AppointmentGoodsExtSaveDTO: {
            /**
             * Format: int32
             * @description 须提前小时数
             */
            advanceBookingHours?: number;
            /** @description 提前预约模式 */
            advanceBookingMode?: string;
            /** @description 自动划分结束时间 */
            autoEndTime?: string;
            /** @description 自动划分开始时间 */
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
            /** @description 自定义周几，逗号分隔 */
            customWeekdays?: string;
            /** @description 表单提交粒度 */
            formSubmitMode?: string;
            /** @description 商品ID */
            goodsId: string;
            /**
             * Format: int32
             * @description 服务时长分钟
             */
            serviceDurationMinutes?: number;
            /** @description 服务模式，逗号分隔 IN_STORE,ON_SITE */
            serviceModes?: string;
            /** @description 是否展示剩余可约数量 */
            showRemainingQty?: boolean;
            /** @description 时段划分模式 AUTO/CUSTOM */
            slotDivisionMode?: string;
            /** @description 时段模板列表 */
            slotTemplates?: components["schemas"]["AppointmentSlotTemplateDTO"][];
            /** @description 关联系统表单ID */
            systemFormId?: string;
            /** @description 关联表单快照 JSON */
            systemFormSnapshot?: string;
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
        AppointmentReassignDTO: {
            staffId: string;
        };
        /** @description 预约服务人员 */
        AppointmentServiceStaff: {
            clerkUserId?: string;
            contactPhone?: string;
            idPhotoUrl?: string;
            /** Format: int32 */
            sortOrder?: number;
            staffName?: string;
            status?: string;
            storeId?: string;
        };
        AppointmentServiceStaffDTO: {
            clerkUserId: string;
            contactPhone?: string;
            id?: string;
            idPhotoUrl?: string;
            /** Format: int32 */
            sortOrder?: number;
            staffName: string;
            status?: string;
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
        /** @description 预约时段模板 */
        AppointmentSlotTemplateDTO: {
            /**
             * Format: int32
             * @description 可约数量
             */
            capacity?: number;
            /** @description 是否启用 */
            enabled?: boolean;
            /** @description SKU ID */
            skuId?: string;
            /** @description 时段结束 */
            slotEndTime?: string;
            /** @description 时段开始 */
            slotStartTime?: string;
            /**
             * Format: int32
             * @description 排序
             */
            sortOrder?: number;
        };
        /** @description 预约店铺配置 */
        AppointmentStoreConfig: {
            acceptOrderEnabled?: boolean;
            configJson?: string;
            serviceMode?: string;
            storeId?: string;
            workOrderVisible?: boolean;
        };
        AppointmentStoreConfigDTO: {
            acceptOrderEnabled?: boolean;
            configJson?: string;
            serviceMode: string;
            workOrderVisible?: boolean;
        };
        /** @description 预约系统表单模板 */
        AppointmentSystemForm: {
            /** @description 表单名称 */
            formName?: string;
            /** @description 字段定义 JSON（snake_case field_type/field_key） */
            formSchema?: string;
            /** @description ENABLED/DISABLED */
            status?: string;
            /** @description 店铺 ID */
            storeId?: string;
        };
        /** @description 预约系统表单 */
        AppointmentSystemFormDTO: {
            /** @description 表单名称 */
            formName: string;
            /** @description 字段 JSON */
            formSchema: string;
            /** @description 表单ID，空则新增 */
            id?: string;
            /** @description 状态 ENABLED/DISABLED */
            status?: string;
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
        /** @description 按核销码查询的预约订单信息 */
        AppointmentVerificationOrderVO: {
            /** @description 核销码列表 */
            codes?: components["schemas"]["AppointmentVerificationCodeVO"][];
            /** @description 联系人 */
            contactName?: string;
            /** @description 联系电话 */
            contactPhone?: string;
            /** @description 补充信息答案 JSON */
            formAnswerJson?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 服务方式 IN_STORE/ON_SITE */
            serviceMode?: string;
            /**
             * Format: date-time
             * @description 预约日期
             */
            slotDate?: string;
            /** @description 时段结束 */
            slotEndTime?: string;
            /** @description 时段开始 */
            slotStartTime?: string;
            /**
             * Format: int32
             * @description 核销码总数
             */
            totalCount?: number;
            /**
             * Format: int32
             * @description 已核销数量
             */
            verifiedCount?: number;
            /** @description 工单ID */
            workOrderId?: string;
            /** @description 工单编号 */
            workOrderSn?: string;
            /** @description 工单服务状态 */
            workOrderStatus?: string;
            /** @description 是否展示工单 */
            workOrderVisible?: boolean;
        };
        /** @description 预约核销结果 */
        AppointmentVerificationResultVO: {
            /** @description 是否全部核销 */
            allVerified?: boolean;
            /** @description 核销码 */
            code?: string;
            /** @description 订单是否已完成 */
            orderCompleted?: boolean;
            /** @description 订单编号 */
            orderSn?: string;
            /**
             * Format: int32
             * @description 序号
             */
            seqNo?: number;
            /** @description 服务方式 IN_STORE/ON_SITE */
            serviceMode?: string;
            /**
             * Format: int32
             * @description 核销码总数
             */
            totalCount?: number;
            /**
             * Format: int32
             * @description 已核销数量
             */
            verifiedCount?: number;
            /** @description 工单ID */
            workOrderId?: string;
            /** @description 工单编号 */
            workOrderSn?: string;
            /** @description 工单服务状态 */
            workOrderStatus?: string;
            /** @description 是否展示工单 */
            workOrderVisible?: boolean;
        };
        AppointmentVerifyCodeDTO: {
            code: string;
            staffId: string;
        };
        /** @description 工单搜索参数 */
        AppointmentWorkOrderSearchParams: {
            /**
             * Format: date-time
             * @description 预约日期止
             */
            appointmentDateEnd?: string;
            /**
             * Format: date-time
             * @description 预约日期起
             */
            appointmentDateStart?: string;
            /** @description 买家会员 ID */
            memberId?: string;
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
            /** @description 服务模式 IN_STORE/ON_SITE */
            serviceMode?: string;
            /** @description 工单状态 */
            serviceStatus?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 店铺 ID */
            storeId?: string;
            /** @description 店铺名称（运营端展示） */
            storeName?: string;
            /** @description 工单号 */
            workOrderSn?: string;
        };
        /** @description 预约服务工单视图 */
        AppointmentWorkOrderVO: {
            /** @description 上门服务地址快照 */
            appointmentAddress?: string;
            /**
             * Format: date-time
             * @description 预约时间快照
             */
            appointmentTime?: string;
            /** @description 预约人姓名 */
            bookerName?: string;
            /** @description 预约人电话 */
            bookerPhone?: string;
            /** @description 买家会员 ID */
            memberId?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 备注 */
            remark?: string;
            /** @description 服务模式 IN_STORE/ON_SITE */
            serviceMode?: string;
            /** @description 工单状态 */
            serviceStatus?: string;
            /** @description 服务人员 ID */
            staffId?: string;
            /** @description 服务人员姓名 */
            staffName?: string;
            /** @description 店铺 ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 工单号，与订单 1:1 */
            workOrderSn?: string;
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
        AuditActionDTO: {
            /** @description 是否通过 */
            pass?: boolean;
            /** @description 备注 */
            remark?: string;
        };
        /** @description 结算单 */
        Bill: {
            /** @description 银行开户名 */
            bankAccountName?: string;
            /** @description 公司银行账号 */
            bankAccountNumber?: string;
            /** @description 支行联行号 */
            bankCode?: string;
            /** @description 开户银行支行名称 */
            bankName?: string;
            /** @description 最终结算金额，单位元 */
            billPrice?: number;
            /** @description 状态：OUT(已出账),CHECK(已对账),EXAMINE(已审核),PAY(已付款) */
            billStatus?: string;
            /** @description 平台收取佣金，单位元 */
            commissionPrice?: number;
            /** @description 分销返现支出，单位元 */
            distributionCommission?: number;
            /** @description 分销订单退还，返现佣金返还，单位元 */
            distributionRefundCommission?: number;
            /**
             * Format: date-time
             * @description 结算结束时间
             */
            endTime?: string;
            /** @description 退货礼品卡平台补贴返还，单位元 */
            giftCardRefundSubsidy?: number;
            /** @description 礼品卡平台补贴（结算周期内），单位元 */
            giftCardSubsidy?: number;
            /** @description 退货砍价补贴返还，单位元 */
            kanjiaRefundSettlementPrice?: number;
            /** @description 砍价商品结算价格，单位元 */
            kanjiaSettlementPrice?: number;
            /** @description 抽奖商品结算金额，单位元，由平台按中奖售价全额承担，用户实付为0 */
            lotterySettlementPrice?: number;
            /** @description 结算周期内订单付款总金额，单位元 */
            orderPrice?: number;
            /**
             * Format: date-time
             * @description 平台付款时间
             */
            payTime?: string;
            /** @description 退货积分补贴返还，单位元 */
            pointRefundSettlementPrice?: number;
            /** @description 积分商品结算价格，单位元 */
            pointSettlementPrice?: number;
            /** @description 退单产生退还佣金金额，单位元 */
            refundCommissionPrice?: number;
            /** @description 退单金额，单位元 */
            refundPrice?: number;
            /** @description 平台优惠券补贴，单位元 */
            siteCouponCommission?: number;
            /** @description 退货平台优惠券补贴返还，单位元 */
            siteCouponRefundCommission?: number;
            /** @description 账单号 */
            sn?: string;
            /**
             * Format: date-time
             * @description 结算开始时间
             */
            startTime?: string;
            /** @description 店铺id */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        BillListVO: {
            /** @description 最终结算金额，单位元 */
            billPrice?: number;
            /** @description 状态：OUT(已出账),RECON(已对账),PASS(已审核),PAY(已付款) */
            billStatus?: string;
            /**
             * Format: date-time
             * @description 出账时间
             */
            createTime?: string;
            /**
             * Format: date-time
             * @description 结算结束时间
             */
            endTime?: string;
            /** @description 账单ID */
            id?: string;
            /** @description 账单号 */
            sn?: string;
            /**
             * Format: date-time
             * @description 结算开始时间
             */
            startTime?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        BillSearchParams: {
            /** @description 状态：OUT(已出账),CHECK(已对账),EXAMINE(已审核),PAY(已付款) */
            billStatus?: string;
            /** @description 结束日期 */
            endDate?: string;
            /**
             * Format: date-time
             * @description 起始日期
             */
            endTime?: string;
            /** @description 流水类型 */
            flowType?: string;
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
            /** @description 支付方式 */
            paymentName?: string;
            /** @description 账单号 */
            sn?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 起始日期 */
            startDate?: string;
            /**
             * Format: date-time
             * @description 起始日期
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        /** @description 商品品牌 */
        Brand: {
            /** @description 品牌图标 */
            logo: string;
            /** @description 品牌名称 */
            name: string;
        };
        /** @description 单条新增卡密 */
        CardKeyAddDTO: {
            /** @description 卡号 */
            cardNo: string;
            /** @description 卡密 */
            cardSecret: string;
            /** @description SKU ID */
            skuId: string;
        };
        /** @description 卡密导入结果 */
        CardKeyImportResultVO: {
            /**
             * Format: int32
             * @description 失败条数
             */
            failCount?: number;
            /** @description 失败明细 */
            failRows?: components["schemas"]["FailRow"][];
            /**
             * Format: int32
             * @description 成功条数
             */
            successCount?: number;
        };
        /** @description 卡池列表项 */
        CardKeyPoolVO: {
            /**
             * Format: date-time
             * @description 发卡时间
             */
            allocatedTime?: string;
            /** @description 卡号 */
            cardNo?: string;
            /** @description 卡密明文 */
            cardSecret?: string;
            /**
             * Format: date-time
             * @description 导入时间
             */
            createTime?: string;
            /** @description 商品 ID */
            goodsId?: string;
            /** @description 卡密记录 ID */
            id?: string;
            /** @description 订单项号 */
            orderItemSn?: string;
            /** @description 订单号 */
            orderSn?: string;
            /** @description SKU ID */
            skuId?: string;
            /** @description 状态 UNUSED/ALLOCATED/VOIDED */
            status?: string;
        };
        /** @description 卡池查询参数 */
        CardKeySearchParams: {
            /** @description 卡号模糊搜索 */
            cardNo?: string;
            /** @description 导入时间止 */
            createTimeEnd?: string;
            /** @description 导入时间起 */
            createTimeStart?: string;
            /** @description 商品 ID */
            goodsId?: string;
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
            /** @description SKU ID */
            skuId?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 状态 UNUSED/ALLOCATED/VOIDED */
            status?: string;
            /** @description 店铺 ID（内部使用） */
            storeId?: string;
        };
        /** @description 卡池状态统计 */
        CardKeyStatsVO: {
            /**
             * Format: int32
             * @description 已售
             */
            allocatedCount?: number;
            /**
             * Format: int32
             * @description 预占（拼团等）
             */
            reservedCount?: number;
            /** @description SKU ID */
            skuId?: string;
            /**
             * Format: int32
             * @description 在库可售
             */
            unusedCount?: number;
            /**
             * Format: int32
             * @description 作废
             */
            voidedCount?: number;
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
        CategoryBrandVO: {
            /** @description 品牌id */
            id: string;
            /** @description 品牌名称 */
            name: string;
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
        /** @description 店员 */
        Clerk: {
            /** @description 店员名称 */
            clerkName?: string;
            /** @description 所属部门id */
            departmentId?: string;
            /** @description 是否是超级管理员 超级管理员/普通管理员 */
            isSuper?: boolean;
            /** @description 客户ID */
            memberId?: string;
            /** @description 角色id集合 */
            roleIds?: string;
            /** @description 状态 默认true正常 false禁用 */
            status?: boolean;
            /** @description 店铺ID */
            storeId?: string;
        };
        ClerkAddDTO: {
            /** @description 所属部门id */
            departmentId?: string;
            /** @description 是否是超级管理员 超级管理员/普通管理员 */
            isSuper?: boolean;
            /** @description 客户id */
            memberId: string;
            /** @description 手机号码 */
            mobile: string;
            /** @description 客户密码 */
            password: string;
            /** @description 角色 */
            roles?: string[];
            /** @description 客户用户名 */
            username: string;
        };
        ClerkEditDTO: {
            /** @description 所属部门id */
            departmentId?: string;
            /** @description 是否是超级管理员 超级管理员/普通管理员 */
            isSuper?: boolean;
            /** @description 客户密码 */
            password?: string;
            /** @description 角色 */
            roles?: string[];
            /** @description 状态 */
            status?: boolean;
        };
        /** @description 店员查询 */
        ClerkQueryDTO: {
            /** @description 店员名称 */
            clerkName?: string;
            /** @description 所属部门id */
            departmentId?: string;
            /** @description 是否为超级管理员 */
            isSuper?: boolean;
            /** @description 手机 */
            mobile?: string;
            /** @description 状态 */
            status?: boolean;
        };
        ClerkVO: {
            /** @description 店员名称 */
            clerkName?: string;
            /** @description 所属部门id */
            departmentId?: string;
            /** @description 所属部门名称 */
            departmentTitle?: string;
            /** @description 是否是超级管理员 超级管理员/普通管理员 */
            isSuper?: boolean;
            /** @description 客户ID */
            memberId?: string;
            /** @description 用户拥有的权限 */
            menus?: components["schemas"]["StoreMenu"][];
            /** @description 手机号 */
            mobile?: string;
            /** @description 角色id集合 */
            roleIds?: string;
            /** @description 用户拥有角色 */
            roles?: components["schemas"]["StoreRole"][];
            /** @description 状态 默认true正常 false禁用 */
            status?: boolean;
            /** @description 店铺ID */
            storeId?: string;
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
        CommodityVO: {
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
            /**
             * Format: int32
             * @description SKU库存
             */
            quantity?: number;
            /** @description 规格ID */
            skuId?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 商品详情页的小程序路径 */
            url?: string;
        };
        /** @description 优惠券 */
        Coupon: {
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
        /** @description 优惠券VO */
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
        DamageReport: {
            /** @description 审核人ID */
            auditorId?: string;
            /** @description 审核人 */
            auditorName?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            auditTime?: string;
            /**
             * Format: date-time
             * @description 报损日期
             */
            damageDate?: string;
            /** @description 报损原因ID */
            damageReasonId?: string;
            /** @description 凭证图片 */
            evidence?: string;
            /** @description 制单人ID */
            makerId?: string;
            /** @description 制单人 */
            makerName?: string;
            /** @description 备注 */
            remark?: string;
            /** @description 报损单号 */
            sn?: string;
            /** @description 状态 */
            status?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 报损总金额（元） */
            totalAmount?: number;
            /**
             * Format: int32
             * @description 报损总数量
             */
            totalQuantity?: number;
        };
        DamageReportCreateDTO: {
            /**
             * Format: date-time
             * @description 报损日期
             */
            damageDate?: string;
            /** @description 报损原因ID */
            damageReasonId?: string;
            /** @description 凭证图片 */
            evidence?: string;
            /** @description 报损明细 */
            items?: components["schemas"]["DamageReportItemDTO"][];
            /** @description 备注 */
            remark?: string;
        };
        DamageReportItem: {
            /** @description 金额（元） */
            amount?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * Format: int32
             * @description 报损数量
             */
            quantity?: number;
            /** @description 报损单ID */
            reportId?: string;
            /** @description SKU ID */
            skuId?: string;
            /** @description 单价（元） */
            unitPrice?: number;
        };
        DamageReportItemDTO: {
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * Format: int32
             * @description 报损数量
             */
            quantity?: number;
            /** @description SKU ID */
            skuId?: string;
            /** @description 单价（元） */
            unitPrice?: number;
        };
        /** @description 角色部门 */
        DepartmentRole: {
            /** @description 部门id */
            departmentId?: string;
            /** @description 角色id */
            roleId?: string;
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
        DistributionGoodsBatchCheckDTO: {
            /** @description 分销商品列表 */
            items: components["schemas"]["DistributionGoodsCheckItemDTO"][];
        };
        DistributionGoodsCheckItemDTO: {
            /** @description 佣金金额，单位元 */
            commission: number;
            /** @description 规格ID */
            skuId: string;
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
        /** @description 分销订单 */
        DistributionOrder: {
            /** @description 本明细佣金池金额 */
            commissionPool?: number;
            /** @description 一级分销佣金，单位元 */
            directCommission?: number;
            /** @description 一级分销员id */
            distributionId?: string;
            /** @description 一级分销员名称 */
            distributionName?: string;
            /** @description 分销订单状态 */
            distributionOrderStatus?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 图片 */
            image?: string;
            /** @description 二级邀请佣金，单位元 */
            inviteCommission?: number;
            /** @description 二级分销员id（邀请奖励受益人） */
            inviteDistributionId?: string;
            /** @description 二级分销员名称 */
            inviteDistributionName?: string;
            /** @description 二级邀请佣金退款冲回金额，单位元 */
            inviteSellBackRebate?: number;
            /** @description 购买客户的id */
            memberId?: string;
            /** @description 购买客户的名称 */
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
            /**
             * Format: date-time
             * @description 支付成功时间
             */
            paymentTime?: string;
            /** @description 业绩归属分销员ID */
            performanceDistributorId?: string;
            /**
             * Format: int32
             * @description 退款商品数量
             */
            refundNum?: number;
            /** @description 是否本行分销员自购 */
            selfPurchase?: boolean;
            /** @description 一级佣金退款冲回金额，单位元 */
            sellBackRebate?: number;
            /**
             * Format: date-time
             * @description 解冻日期
             */
            settleCycle?: string;
            /**
             * Format: date-time
             * @description 佣金结算时间
             */
            settleTime?: string;
            /** @description 货品ID */
            skuId?: string;
            /** @description 规格 */
            specs?: string;
            /** @description 店铺id */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
        };
        /** @description 分销订单查询对象 */
        DistributionOrderSearchParams: {
            /** @description 分销员名称 */
            distributionName?: string;
            /** @description 分销订单状态 */
            distributionOrderStatus?: string;
            /**
             * Format: date-time
             * @description 结束时间
             */
            endTime?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 订单sn */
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
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 开始时间
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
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
        /** @description 导入失败商品 */
        FailGoods: {
            /**
             * Format: int32
             * @description 商品序号
             */
            goodsNo?: number;
            /** @description 失败原因 */
            reason?: string;
            /** @description 涉及行范围 */
            rows?: string;
        };
        /** @description 导入失败行 */
        FailRow: {
            /** @description 卡号 */
            cardNo?: string;
            /** @description 失败原因 */
            reason?: string;
            /**
             * Format: int32
             * @description Excel 行号
             */
            row?: number;
        };
        /** @description 文件 */
        File: {
            /** @description 文件分类 */
            fileCategory?: string;
            /** @description 文件夹ID */
            fileDirectoryId?: string;
            /** @description 存储文件名 */
            fileKey?: string;
            /**
             * Format: int64
             * @description 大小
             */
            fileSize?: number;
            /** @description 文件类型 */
            fileType?: string;
            /** @description 原文件名 */
            name?: string;
            /** @description 拥有者id */
            ownerId?: string;
            /** @description 拥有者名称 */
            ownerName?: string;
            /** @description 路径 */
            url?: string;
            /** @description 用户类型 */
            userEnums?: string;
        };
        /** @description 文件目录 */
        FileDirectory: {
            /** @description 拥有者名称 */
            directoryName?: string;
            /** @description 文件目录类型 */
            directoryType?: string;
            /**
             * Format: int32
             * @description 层级
             */
            level: number;
            /** @description 拥有者id */
            ownerId?: string;
            /** @description 父分类ID */
            parentId?: string;
        };
        FileDirectoryDTO: {
            /** @description 文件目录列表 */
            children?: components["schemas"]["FileDirectory"][];
            /** @description 拥有者名称 */
            directoryName?: string;
            /** @description 文件目录类型 */
            directoryType?: string;
            /**
             * Format: int32
             * @description 层级
             */
            level: number;
            /** @description 拥有者id */
            ownerId?: string;
            /** @description 父分类ID */
            parentId?: string;
        };
        FileOwnerDTO: {
            /** Format: date-time */
            convertEndDate?: string;
            /** Format: date-time */
            convertStartDate?: string;
            /** @description 结束日期 */
            endDate?: string;
            /** @description 文件分类：IMAGE/VIDEO/FILE */
            fileCategory?: string;
            /** @description 文件夹ID */
            fileDirectoryId?: string;
            /** @description 存储文件名 */
            fileKey?: string;
            /** @description 文件类型 */
            fileType?: string;
            /** @description 原文件名 */
            name?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 拥有者id */
            ownerId?: string;
            /** @description 拥有者名称 */
            ownerName?: string;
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
            /** @description 起始日期 */
            startDate?: string;
            /** @description 用户类型 */
            userEnums?: string;
        };
        FinanceReportSearchParams: {
            /** @description 结束日期 */
            endDate?: string;
            /**
             * Format: date-time
             * @description 结束时间
             */
            endTime?: string;
            /** @description 粒度 DAY|MONTH */
            granularity?: string;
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
            /** @description 起始日期 */
            startDate?: string;
            /**
             * Format: date-time
             * @description 开始时间
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
        };
        FinanceStoreFlowSearchParams: {
            /** @description 结束日期字符串 */
            endDate?: string;
            /**
             * Format: date-time
             * @description 结束时间
             */
            endTime?: string;
            /** @description 流水类型 PAY/REFUND */
            flowType?: string;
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
            /** @description 起始日期字符串 */
            startDate?: string;
            /**
             * Format: date-time
             * @description 开始时间
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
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
        /** @description 运费模板子配置 */
        FreightTemplateChild: {
            /** @description 地址，示例参数：上海,江苏,浙江 */
            area?: string;
            /** @description 地区ID，示例参数：1,2,3,4 */
            areaId?: string;
            /**
             * Format: double
             * @description 续重/续件
             */
            continuedCompany?: number;
            /** @description 续重/续件续费（元） */
            continuedPrice?: number;
            /**
             * Format: double
             * @description 首重/首件
             */
            firstCompany?: number;
            /** @description 首重/首件运费（元） */
            firstPrice?: number;
            /** @description 店铺模板ID */
            freightTemplateId?: string;
        };
        /** @description 运费模板VO */
        FreightTemplateVO: {
            /** @description 运费详细规则 */
            freightTemplateChildList?: components["schemas"]["FreightTemplateChild"][];
            /** @description 模板名称 */
            name: string;
            /**
             * @description 计价方式：按件、按重量
             * @enum {string}
             */
            pricingMethod: "WEIGHT,NUM,FREE";
        };
        /** @description 满优惠活动 */
        FullDiscount: {
            /** @description 活动子类型：FULL_MINUS-满减，FULL_RATE-满折，FULL_GIFT-满赠，FULL_COUNT_MINUS-满件减钱，SINGLE_REDUCTION-单品立减 */
            activityType?: string;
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
            /**
             * Format: int32
             * @description 赠送多少积分
             */
            point?: number;
            /** @description 是否赠送积分 */
            pointFlag?: boolean;
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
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
        FullDiscountSearchParams: {
            /** @description 活动子类型：FULL_MINUS-满减，FULL_RATE-满折，FULL_GIFT-满赠，FULL_COUNT_MINUS-满件减钱，SINGLE_REDUCTION-单品立减 */
            activityType?: string;
            /** @description 是否赠优惠券 */
            couponFlag?: boolean;
            /** @description 优惠券id */
            couponId?: string;
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 活动id */
            id?: string;
            /** @description 活动名称 */
            promotionName?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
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
        /** @description 满优惠活动VO */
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
        GoodsArrivalRecordVO: {
            /**
             * Format: date-time
             * @description 登记时间，Asia/Shanghai，精确到秒
             */
            createTime?: string;
            /**
             * Format: date-time
             * @description 本次补货通知截止时间，补货起24小时，Asia/Shanghai，不含该时刻；未触发时为空
             */
            expiresAt?: string;
            /** @description 登记轮次ID，对应li_goods_arrival_registration.id */
            id?: string;
            /**
             * Format: int32
             * @description 站内信已尝试次数，首次加最多三次重试
             */
            noticeAttempts?: number;
            /**
             * Format: date-time
             * @description 站内信下次尝试时间，Asia/Shanghai；仅PENDING或RETRY有意义
             */
            noticeNextAt?: string;
            /** @description 站内信状态：PENDING RETRY SUCCESS FAILED EXPIRED */
            noticeStatus?: string;
            /** @description 登记状态：WAITING PROCESSING NOTIFIED CANCELLED INVALID */
            status?: string;
        };
        GoodsArrivalSearchParams: {
            /** @description 商品名称模糊查询，不超过100字符 */
            goodsName?: string;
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
            /** @description SKU精确查询，对应li_goods_sku.id */
            skuId?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 登记状态，空为全部；WAITING等待 PROCESSING通知中 NOTIFIED已提醒 CANCELLED取消 INVALID失效 */
            status?: string;
            /** @description 店铺筛选，对应li_store.id；仅运营端使用，商家端忽略此输入 */
            storeId?: string;
        };
        GoodsArrivalSummaryVO: {
            /**
             * Format: int64
             * @description 站内信FAILED的登记轮次数，修复后须核实有效期和状态再重试
             */
            abnormalCount?: number;
            /** @description 商品，对应li_goods.id */
            goodsId?: string;
            /** @description 当前商品名称，SKU移除时显示缺失提示 */
            goodsName?: string;
            /**
             * Format: date-time
             * @description 最近一次登记时间，Asia/Shanghai，精确到秒
             */
            lastRegistrationTime?: string;
            /**
             * Format: int64
             * @description 站内信成功的登记轮次数
             */
            noticeSuccessCount?: number;
            /**
             * Format: int64
             * @description 全部有效WAITING或PROCESSING登记的去重会员人数，不随状态筛选缩减统计口径
             */
            pendingCount?: number;
            /**
             * Format: int32
             * @description 数据库当前整数库存，SKU移除时为空；购买仍以实时可售库存为准
             */
            quantity?: number;
            /**
             * Format: int64
             * @description 该SKU全部历史登记轮次数，包含已取消和已提醒
             */
            registrationCount?: number;
            /** @description SKU存在、未删除且为普通实物或虚拟商品时允许进入补货；提交时后端再次校验 */
            restockAllowed?: boolean;
            /** @description SKU，对应li_goods_sku.id */
            skuId?: string;
            /** @description 当前SKU规格 */
            specs?: string;
            /** @description 当前归属店铺，对应li_store.id */
            storeId?: string;
            /** @description 当前SKU记录中的店铺名称 */
            storeName?: string;
            /** @description 当前商品缩略图 */
            thumbnail?: string;
        };
        /** @description 商品同比环比报表 */
        GoodsComparisonReportVO: {
            /**
             * Format: double
             * @description 销售金额占比
             */
            amountPercent?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 环比(上期销售额)（元） */
            momAmount?: number;
            /** @description 环比差额（元） */
            momDiff?: number;
            /** @description 环比率 */
            momRate?: string;
            /** @description 统计时间 */
            reportTime?: string;
            /** @description 商品销售金额（元） */
            salesAmount?: number;
            /**
             * Format: int64
             * @description 商品销售数
             */
            salesNum?: number;
            /**
             * Format: double
             * @description 销售数量占比
             */
            salesNumPercent?: number;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 商品销售总金额（元） */
            totalSalesAmount?: number;
            /** @description 同比(去年同期销售额)（元） */
            yoyAmount?: number;
            /** @description 同比差额（元） */
            yoyDiff?: number;
            /** @description 同比率 */
            yoyRate?: string;
        };
        /** @description 商品批量导入v2结果 */
        GoodsImportResultVO: {
            /**
             * Format: int32
             * @description 导入失败的商品数量
             */
            failCount?: number;
            /** @description 失败商品明细 */
            failList?: components["schemas"]["FailGoods"][];
            /**
             * Format: int32
             * @description 导入成功的商品数量
             */
            successCount?: number;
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
        GoodsMarketScheduleDTO: {
            /** @description 商品ID列表 */
            goodsIds: string[];
            /** @description 原因 */
            reason?: string;
            /** @description 状态 UPPER/DOWN */
            status: string;
            /**
             * Format: date-time
             * @description 触发时间，格式yyyy-MM-dd HH:mm:ss，东八区
             */
            triggerTime: string;
        };
        GoodsNumVO: {
            /**
             * Format: int32
             * @description 待审核商品数量
             */
            auditGoodsNum?: number;
            /**
             * Format: int32
             * @description 仓库中的商品数量
             */
            downGoodsNum?: number;
            /**
             * Format: int32
             * @description 审核未通过数量
             */
            refuseGoodsNum?: number;
            /**
             * Format: int32
             * @description 出售中的商品数量
             */
            upperGoodsNum?: number;
        };
        GoodsOperationDTO: {
            /** @description 是否为年度客户专属 */
            annualFeeExclusive?: boolean;
            /** @description 预约商品设置（发品） */
            appointmentSettings?: {
                [key: string]: unknown;
            };
            /** @description 预约时段模板（发品） */
            appointmentSlotTemplate?: {
                [key: string]: unknown;
            };
            /** @description 品牌id */
            brandId?: string;
            /** @description 浏览权限 */
            browsePermissions?: string;
            /** @description 分类path */
            categoryPath?: string;
            /** @description 商品图片 */
            goodsGalleryList?: string[];
            /** @description 商品名称 */
            goodsName: string;
            /** @description 商品参数。非空数组写入 JSON 并重建倒排；空数组 [] 写入 "[]" 并清空倒排；缺字段/null 表示本次不更新参数 */
            goodsParamsDTOList?: components["schemas"]["GoodsParamsItemDTO"][];
            /** @description 是否为商品模版 */
            goodsTemplateFlag?: boolean;
            /** @description 商品类型 */
            goodsType?: string;
            /** @description 商品单位 */
            goodsUnit: string;
            /** @description 商品视频 */
            goodsVideo?: string;
            /** @description 商品描述 */
            info?: string;
            /** @description 详情 */
            intro?: string;
            /** @description 商品移动端详情 */
            mobileIntro?: string;
            /** @description 注意事项 */
            needingAttention?: string;
            /** @description 商品价格（元） */
            price: number;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 是否是推荐商品 */
            recommend?: boolean;
            /** @description 是否重新生成sku数据 */
            regeneratorSkuFlag?: boolean;
            /** @description 是否立即发布 */
            release?: boolean;
            /**
             * @description 销售模式（兼容字段，固定零售）
             * @enum {string}
             */
            salesModel?: "RETAIL";
            /** @description 卖点 */
            sellingPoint?: string;
            /** @description sku列表 */
            skuList?: {
                [key: string]: unknown;
            }[];
            /** @description SPU编码，前端进入发布页时生成并随表单提交，为空时后端兜底生成 */
            spuSn?: string;
            /** @description 店铺分类id */
            storeCategoryPath: string;
            /** @description 运费模板id,不需要运费模板时值是0 */
            templateId: string;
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
        /** @description 商品销售汇总报表 */
        GoodsSalesSummaryReportVO: {
            /** @description 商品平均单价（元） */
            avgPrice?: number;
            /** @description 商品优惠金额（元） */
            discountAmount?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 销售商品 */
            goodsName?: string;
            /** @description 商品净销售金额（元） */
            netAmount?: number;
            /**
             * Format: double
             * @description 占净销售金额百分比
             */
            netAmountPercent?: number;
            /**
             * Format: int64
             * @description 商品净销售数量
             */
            netNum?: number;
            /** @description 商品退款金额（元） */
            refundAmount?: number;
            /**
             * Format: int64
             * @description 商品退货数量
             */
            refundNum?: number;
            /** @description 商品售价金额（元） */
            salePriceAmount?: number;
            /** @description 商品销售金额（元） */
            salesAmount?: number;
            /**
             * Format: int64
             * @description 商品销售数量
             */
            salesNum?: number;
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
        GoodsSkuStockDTO: {
            /**
             * Format: int32
             * @description 预警库存
             */
            alertQuantity?: number;
            /** @description 商品id */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * Format: int32
             * @description 库存
             */
            quantity?: number;
            /** @description 规格信息 */
            simpleSpecs?: string;
            /** @description 商品skuId */
            skuId?: string;
            /** @description 商品编号 */
            sn?: string;
            /** @description 类型 */
            type?: string;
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
        GoodsStatisticsDataVO: {
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 销售数量 */
            num?: string;
            /**
             * Format: int64
             * @description 下单笔数
             */
            orderNum?: number;
            /** @description 销售金额（元） */
            price?: number;
        };
        GoodsStatisticsQueryParam: {
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /**
             * Format: int32
             * @description 月份
             */
            month?: number;
            /**
             * @description 快捷搜索
             * @enum {string}
             */
            searchType?: "TODAY, YESTERDAY, LAST_SEVEN, LAST_THIRTY";
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 类型：年（YEAR）、月（MONTH） */
            timeType?: string;
            /** @description 查询类型：按数量（NUM）、按金额（PRICE） */
            type?: string;
            /**
             * Format: int32
             * @description 年份
             */
            year?: number;
        };
        /** @description 商品计量单位 */
        GoodsUnit: {
            /** @description 计量单位名称 */
            name: string;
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
        InventoryCount: {
            /**
             * Format: date-time
             * @description 盘点时间
             */
            countTime?: string;
            /**
             * Format: int32
             * @description 商品总数
             */
            itemTotal?: number;
            /** @description 制单人ID */
            makerId?: string;
            /** @description 制单人名称 */
            makerName?: string;
            /** @description 盘点单号 */
            sn?: string;
            /** @description 店铺ID */
            storeId?: string;
        };
        InventoryCountItem: {
            /** @description 盘点单ID */
            countId?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品上架状态 */
            marketEnable?: string;
            /**
             * Format: int32
             * @description 库存数量
             */
            quantity?: number;
            /** @description SKU ID */
            skuId?: string;
            /** @description 规格名称（多规格用/拼接） */
            skuName?: string;
        };
        IPageAfterSale: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["AfterSale"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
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
        IPageAppointmentServiceStaff: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["AppointmentServiceStaff"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageAppointmentSystemForm: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["AppointmentSystemForm"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageAppointmentWorkOrderVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["AppointmentWorkOrderVO"][];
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
        IPageBillListVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["BillListVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageCardKeyPoolVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["CardKeyPoolVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageClerkVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["ClerkVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageCommodityVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["CommodityVO"][];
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
        IPageDamageReport: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["DamageReport"][];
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
        IPageDistributionOrder: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["DistributionOrder"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageFile: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["File"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageFullDiscount: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["FullDiscount"][];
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
        IPageGoodsArrivalRecordVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsArrivalRecordVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGoodsArrivalSummaryVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsArrivalSummaryVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGoodsComparisonReportVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsComparisonReportVO"][];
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
        IPageGoodsSalesSummaryReportVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsSalesSummaryReportVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGoodsSku: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsSku"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageGoodsUnit: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["GoodsUnit"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageInventoryCount: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["InventoryCount"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageInventoryCountItem: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["InventoryCountItem"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberCouponVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberCouponVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageMemberEvaluationListVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["MemberEvaluationListVO"][];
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
        IPageOrderVerificationRecordVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["OrderVerificationRecordVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePageDataListVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["PageDataListVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPagePintuan: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["Pintuan"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageProcurementInbound: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["ProcurementInbound"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageProcurementOrder: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["ProcurementOrder"][];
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
        IPageRefundOrderStatisticsDataVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["RefundOrderStatisticsDataVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageSalesOrderDetailReportVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["SalesOrderDetailReportVO"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageSeckill: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["Seckill"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageSeckillApply: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["SeckillApply"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStockFlow: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StockFlow"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStockOutbound: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StockOutbound"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStockReason: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StockReason"][];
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
        IPageStoreFlow: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StoreFlow"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStoreMessage: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StoreMessage"][];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        IPageStorePerformanceReportVO: {
            /** Format: int64 */
            current?: number;
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: components["schemas"]["StorePerformanceReportVO"][];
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
        Item: {
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * Format: int32
             * @description 采购数量
             */
            quantity?: number;
            /** @description 零售价（元） */
            retailPrice?: number;
            /** @description SKU ID */
            skuId?: string;
            /**
             * Format: int32
             * @description 税率(百分比整数)
             */
            taxRate?: number;
            /** @description 含税单价（元） */
            unitPriceWithTax?: number;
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
        MemberAddressDTO: {
            /** @description 地址id，'，'分割 */
            consigneeAddressIdPath: string;
            /** @description 地址名称， '，'分割 */
            consigneeAddressPath: string;
            /** @description 详细地址 */
            consigneeDetail: string;
            /** @description 手机号码 */
            consigneeMobile?: string;
            /** @description 收货人姓名 */
            consigneeName: string;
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
        MemberEvaluationListVO: {
            /** @description 评价内容 */
            content?: string;
            /**
             * Format: date-time
             * @description 创建时间
             */
            createTime?: string;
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
            goodsId?: string;
            /** @description 商品图片 */
            goodsImage?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * @description 好中差评
             * @enum {string}
             */
            grade?: "GOOD,NEUTRAL,BAD";
            /** @description 评论ID */
            id?: string;
            /** @description 评价图片 */
            images?: string;
            /** @description 客户ID */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 客户头像 */
            memberProfile?: string;
            /** @description 订单号 */
            orderNo?: string;
            /** @description 回复状态 */
            replyStatus?: boolean;
            /**
             * Format: int32
             * @description 服务评分
             */
            serviceScore?: number;
            /**
             * @description 状态
             * @enum {string}
             */
            status?: " OPEN 正常 ,CLOSE 关闭";
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 是否置顶 */
            top?: boolean;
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
        OrderComplaintOperationParams: {
            /** @description 商家申诉内容 */
            appealContent?: string;
            /** @description 仲裁结果 */
            arbitrationResult?: string;
            /** @description 交易投诉主键 */
            complainId?: string;
            /** @description 要更改的状态状态 */
            complainStatus?: string;
            /** @description 商家申诉上传的图片 */
            images?: string[];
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
        /** @description 订单交易投诉 */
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
        OrderFulfillItemDTO: {
            /**
             * Format: int32
             * @description 本次发货数量；省略时默认为剩余待发数量
             */
            deliveryNum?: number;
            /** @description 订单货物 ID（li_order_item.id） */
            orderItemId?: string;
        };
        OrderFulfillParamsDTO: {
            /** @description 无需配送说明（NO_DELIVERY 可选） */
            deliveryRemark?: string;
            /** @description 履约模式：WHOLE 整单发货 / SPLIT 拆单发货 / NO_DELIVERY 无需配送 */
            fulfillmentMode?: string;
            /** @description 拆单发货行项；WHOLE/NO_DELIVERY 可省略由服务端补全 */
            items?: components["schemas"]["OrderFulfillItemDTO"][];
            /** @description 物流公司 ID（快递模式必填） */
            logisticsId?: string;
            /** @description 运单号（快递模式必填） */
            logisticsNo?: string;
            /** @description 订单号 */
            orderSn?: string;
        };
        OrderItem: {
            asc?: boolean;
            column?: string;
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
        OrderNumVO: {
            /**
             * Format: int32
             * @description 已关闭订单数量
             */
            closeNum?: number;
            /**
             * Format: int32
             * @description 待收货订单数量
             */
            deliveredNum?: number;
            /**
             * Format: int32
             * @description 已完成订单数量
             */
            finishNum?: number;
            /**
             * Format: int32
             * @description 部分发货订单数量
             */
            partsDeliveredNumNum?: number;
            /**
             * Format: int32
             * @description 待核验订单数量
             */
            waitCheckNum?: number;
            /**
             * Format: int32
             * @description 已付款订单数量
             */
            waitDeliveryNum?: number;
            /**
             * Format: int32
             * @description 未付款订单数量
             */
            waitPayNum?: number;
            /**
             * Format: int32
             * @description 待自提订单数量
             */
            waitSelfPickNum?: number;
            /**
             * Format: int32
             * @description 待发货订单数量
             */
            waitShipNum?: number;
        };
        OrderOverviewVO: {
            /** @description 下单金额（元） */
            orderAmount?: number;
            /** @description 下单转换率 */
            orderConversionRate?: string;
            /**
             * Format: int64
             * @description 下单人数
             */
            orderMemberNum?: number;
            /**
             * Format: int64
             * @description 下单数量
             */
            orderNum?: number;
            /** @description 整体转换率 */
            overallConversionRate?: string;
            /** @description 付款金额（元） */
            paymentAmount?: number;
            /**
             * Format: int64
             * @description 付款订单数量
             */
            paymentOrderNum?: number;
            /** @description 付款转换率 */
            paymentsConversionRate?: string;
            /**
             * Format: int64
             * @description 付款人数
             */
            paymentsNum?: number;
            /**
             * Format: int64
             * @description 退单笔数
             */
            refundOrderNum?: number;
            /** @description 退单金额（元） */
            refundOrderPrice?: number;
            /**
             * Format: int64
             * @description UV人次
             */
            uvNum?: number;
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
        OrderStatisticsDataVO: {
            /**
             * Format: date-time
             * @description 创建时间
             */
            createTime?: string;
            /** @description 购买人 */
            memberName?: string;
            /** @description 订单编号 */
            orderItemSn?: string;
            /** @description 订单金额（元） */
            price?: number;
            /** @description 店铺 */
            storeName?: string;
        };
        /** @description 按核销码核销 */
        OrderVerificationConfirmDTO: {
            /** @description 核销码 */
            code: string;
        };
        /** @description 待核销货物 */
        OrderVerificationGoodsVO: {
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品图片 */
            image?: string;
            /**
             * Format: int32
             * @description 本次核销数量
             */
            num?: number;
            /** @description 订单货物编号 */
            orderItemSn?: string;
            /** @description 规格 */
            specs?: string;
        };
        /** @description 核销确认预览 */
        OrderVerificationPreviewVO: {
            /** @description 核销码 */
            code?: string;
            /** @description 待核销货物 */
            goods?: components["schemas"]["OrderVerificationGoodsVO"][];
            /** @description 订单编号 */
            orderSn?: string;
        };
        /** @description 核销记录查询 */
        OrderVerificationRecordSearchParams: {
            /**
             * Format: date-time
             * @description 核销结束时间
             */
            endTime?: string;
            /** @description 商品名称 */
            goodsName?: string;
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
            /**
             * Format: date-time
             * @description 核销开始时间
             */
            startTime?: string;
            /** @description 核销员 */
            verifierName?: string;
        };
        /** @description 核销记录 */
        OrderVerificationRecordVO: {
            /** @description 核销码 */
            code?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 商品图片 */
            image?: string;
            /** @description 订单货物编号 */
            orderItemSn?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 规格 */
            specs?: string;
            /**
             * Format: date-time
             * @description 核销时间
             */
            verifiedTime?: string;
            /** @description 核销员 */
            verifierName?: string;
        };
        Page: {
            countId?: string;
            /** Format: int64 */
            current?: number;
            /** Format: int64 */
            maxLimit?: number;
            optimizeCountSql?: components["schemas"]["PageObject"];
            optimizeJoinOfCountSql?: boolean;
            orders?: components["schemas"]["OrderItem"][];
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: unknown[];
            searchCount?: components["schemas"]["PageObject"];
            /** Format: int64 */
            size?: number;
            /** Format: int64 */
            total?: number;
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
        PageDataListVO: {
            /**
             * Format: date-time
             * @description 创建时间
             */
            createTime?: string;
            /** @description 页面ID */
            id?: string;
            /** @description 页面名称 */
            name?: string;
            /**
             * @description 页面开关状态
             * @enum {string}
             */
            pageShow?: "OPEN,CLOSE";
            /**
             * Format: date-time
             * @description 修改时间
             */
            updateTime?: string;
        };
        PageObject: {
            countId?: string;
            /** Format: int64 */
            current?: number;
            /** Format: int64 */
            maxLimit?: number;
            optimizeCountSql?: unknown;
            optimizeJoinOfCountSql?: boolean;
            orders?: components["schemas"]["OrderItem"][];
            /**
             * Format: int64
             * @deprecated
             */
            pages?: number;
            records?: unknown[];
            searchCount?: components["schemas"]["PageObject"];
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
        /** @description 商品参数 */
        Parameters: {
            /**
             * Format: int32
             * @description 是否可索引，0 不显示 1 显示
             */
            isIndex: number;
            /** @description 选择值 */
            options: string;
            /** @description 参数名称 */
            paramName: string;
            /**
             * Format: int32
             * @description 是否必填是  1    否   0
             */
            required: number;
        };
        /** @description 拼团 */
        Pintuan: {
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /** @description 虚拟成团 */
            fictitious: boolean;
            /**
             * Format: int32
             * @description 限购数量
             */
            limitNum: number;
            /** @description 拼团规则 */
            pintuanRule?: string;
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /**
             * Format: int32
             * @description 成团人数
             */
            requiredNum: number;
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
        };
        PintuanSearchParams: {
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 活动id */
            id?: string;
            /** @description 活动名称 */
            promotionName: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
        };
        /** @description 拼团活动VO */
        PintuanVO: {
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /** @description 虚拟成团 */
            fictitious: boolean;
            /**
             * Format: int32
             * @description 限购数量
             */
            limitNum: number;
            /** @description 拼团规则 */
            pintuanRule?: string;
            promotionGoodsList?: components["schemas"]["PromotionGoods"][];
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /**
             * Format: int32
             * @description 成团人数
             */
            requiredNum: number;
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
        };
        PlatformViewVO: {
            /**
             * Format: date-time
             * @description 展示时间
             */
            date?: string;
            /**
             * Format: int64
             * @description pv数量
             */
            pvNum?: number;
            /** @description 店铺id */
            storeId?: string;
            /**
             * Format: int64
             * @description uv数量
             */
            uvNum?: number;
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
        ProcurementInbound: {
            /** @description 入库凭证 */
            certificateImages?: string;
            /**
             * Format: int32
             * @description 已确认入库量
             */
            confirmedQuantity?: number;
            /**
             * Format: int32
             * @description 预计入库量
             */
            expectedQuantity?: number;
            /** @description 入库单号 */
            inboundSn?: string;
            /**
             * Format: date-time
             * @description 入库时间
             */
            inboundTime?: string;
            /** @description 制单人ID */
            operatorId?: string;
            /** @description 制单人 */
            operatorName?: string;
            /**
             * Format: int32
             * @description 待确认入库量
             */
            pendingQuantity?: number;
            /** @description 采购订单ID */
            procurementOrderId?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 合计入库成本（元） */
            totalCost?: number;
            /** @description 合计零售金额（元） */
            totalRetailAmount?: number;
        };
        ProcurementInboundCreateDTO: {
            /** @description 入库凭证 */
            certificateImages?: string;
            /** @description 入库商品 */
            items?: components["schemas"]["Item"][];
            /** @description 采购订单ID */
            procurementOrderId?: string;
        };
        ProcurementInboundItem: {
            /**
             * Format: int32
             * @description 预计入库量
             */
            expectedQuantity?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 入库单ID */
            inboundId?: string;
            /**
             * Format: int32
             * @description 实际入库量
             */
            inboundQuantity?: number;
            /** @description 采购订单子项ID */
            procurementOrderItemId?: string;
            /** @description SKU ID */
            skuId?: string;
        };
        ProcurementInboundSearchParams: {
            /** @description 单据编号 */
            inboundSn?: string;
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
            /** @description 采购订单ID */
            procurementOrderId?: string;
            /** @description 排序字段 */
            sort?: string;
        };
        ProcurementOrder: {
            /** @description 审核人ID */
            auditorId?: string;
            /** @description 审核人 */
            auditorName?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            auditTime?: string;
            /** @description 制单人ID */
            makerId?: string;
            /** @description 制单人 */
            makerName?: string;
            /** @description 采购订单编号 */
            orderSn?: string;
            /** @description 备注 */
            remark?: string;
            /** @description 状态 */
            status?: string;
            /** @description 出入库原因ID */
            stockReasonId?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 采购总金额（元） */
            totalAmount?: number;
            /**
             * Format: int32
             * @description 采购总数量
             */
            totalQuantity?: number;
        };
        ProcurementOrderCreateDTO: {
            /** @description 商品明细 */
            items?: components["schemas"]["Item"][];
            /** @description 备注 */
            remark?: string;
            /** @description 出入库原因ID */
            stockReasonId?: string;
        };
        ProcurementOrderItem: {
            /** Format: date-time */
            createTime?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 采购订单ID */
            procurementOrderId?: string;
            /**
             * Format: int32
             * @description 采购数量
             */
            quantity?: number;
            /**
             * Format: int32
             * @description 已入库数量
             */
            receivedQuantity?: number;
            /** @description 零售价（元） */
            retailPrice?: number;
            /** @description SKU ID */
            skuId?: string;
            /** @description 不含税小计（元） */
            subtotalWithoutTax?: number;
            /** @description 含税小计（元） */
            subtotalWithTax?: number;
            /**
             * Format: int32
             * @description 税率(百分比整数)
             */
            taxRate?: number;
            /** @description 不含税单价（元） */
            unitPriceWithoutTax?: number;
            /** @description 含税单价（元） */
            unitPriceWithTax?: number;
        };
        ProcurementOrderSearchParams: {
            /**
             * Format: date-time
             * @description 审核结束时间
             */
            endAuditTime?: string;
            /**
             * Format: date-time
             * @description 生成结束时间
             */
            endCreateTime?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 单据编号 */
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
            /** @description 排序字段 */
            sort?: string;
            /**
             * Format: date-time
             * @description 审核开始时间
             */
            startAuditTime?: string;
            /**
             * Format: date-time
             * @description 生成开始时间
             */
            startCreateTime?: string;
            /** @description 状态 */
            status?: string;
        };
        ProcurementOrderVO: {
            /** @description 审核人ID */
            auditorId?: string;
            /** @description 审核人 */
            auditorName?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            auditTime?: string;
            items?: components["schemas"]["ProcurementOrderItem"][];
            /** @description 制单人ID */
            makerId?: string;
            /** @description 制单人 */
            makerName?: string;
            /** @description 采购订单编号 */
            orderSn?: string;
            /** @description 备注 */
            remark?: string;
            /** @description 状态 */
            status?: string;
            /** @description 出入库原因ID */
            stockReasonId?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 采购总金额（元） */
            totalAmount?: number;
            /**
             * Format: int32
             * @description 采购总数量
             */
            totalQuantity?: number;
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
        ReceiptInvoicingDTO: {
            /** @description 发票地址(URL) */
            invoiceAddress: string;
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
        RefundOrderStatisticsDataVO: {
            /** @description 实际退款金额（元） */
            finalPrice?: number;
            /** @description 客户名称 */
            memberName?: string;
            /** @description 商品名称 */
            name?: string;
            /** @description 售后SN */
            refundSn?: string;
            /** @description 规格内容 */
            specs?: string;
            /** @description 商家名称 */
            storeName?: string;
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
        ResultMessageAfterSaleNumVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSaleNumVO"];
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
        ResultMessageAppointmentServiceStaff: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentServiceStaff"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAppointmentSystemForm: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentSystemForm"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAppointmentVerificationOrderVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentVerificationOrderVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageAppointmentVerificationResultVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentVerificationResultVO"];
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
        ResultMessageBill: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Bill"];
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
        ResultMessageCardKeyImportResultVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["CardKeyImportResultVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageCardKeyPoolVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["CardKeyPoolVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageCardKeyStatsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["CardKeyStatsVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageClerk: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Clerk"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageClerkVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ClerkVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageCoupon: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Coupon"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageCouponVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["CouponVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDamageReport: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DamageReport"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDepartmentRole: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DepartmentRole"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageDistributionGoods: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionGoods"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageFile: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["File"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageFileDirectory: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["FileDirectory"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageFreightTemplateVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["FreightTemplateVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageFullDiscount: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["FullDiscount"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageFullDiscountVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["FullDiscountVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageGoodsImportResultVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsImportResultVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageGoodsNumVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsNumVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageGoodsOperationDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsOperationDTO"];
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
        ResultMessageInventoryCount: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["InventoryCount"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageAfterSale: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageAfterSale"];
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
        ResultMessageIPageAppointmentServiceStaff: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageAppointmentServiceStaff"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageAppointmentSystemForm: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageAppointmentSystemForm"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageAppointmentWorkOrderVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageAppointmentWorkOrderVO"];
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
        ResultMessageIPageBillListVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageBillListVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageCardKeyPoolVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageCardKeyPoolVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageClerkVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageClerkVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageCommodityVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageCommodityVO"];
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
        ResultMessageIPageDamageReport: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageDamageReport"];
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
        ResultMessageIPageDistributionOrder: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageDistributionOrder"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageFile: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageFile"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageFullDiscount: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageFullDiscount"];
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
        ResultMessageIPageGoodsArrivalRecordVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsArrivalRecordVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGoodsArrivalSummaryVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsArrivalSummaryVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGoodsComparisonReportVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsComparisonReportVO"];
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
        ResultMessageIPageGoodsSalesSummaryReportVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsSalesSummaryReportVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGoodsSku: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsSku"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageGoodsUnit: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageGoodsUnit"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageInventoryCount: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageInventoryCount"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageInventoryCountItem: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageInventoryCountItem"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberCouponVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberCouponVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageMemberEvaluationListVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageMemberEvaluationListVO"];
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
        ResultMessageIPageOrderVerificationRecordVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageOrderVerificationRecordVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePageDataListVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePageDataListVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPagePintuan: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPagePintuan"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageProcurementInbound: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageProcurementInbound"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageProcurementOrder: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageProcurementOrder"];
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
        ResultMessageIPageRefundOrderStatisticsDataVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageRefundOrderStatisticsDataVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageSalesOrderDetailReportVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageSalesOrderDetailReportVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageSeckill: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageSeckill"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageSeckillApply: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageSeckillApply"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStockFlow: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStockFlow"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStockOutbound: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStockOutbound"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStockReason: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStockReason"];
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
        ResultMessageIPageStoreFlow: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStoreFlow"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStoreMessage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStoreMessage"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageIPageStorePerformanceReportVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["IPageStorePerformanceReportVO"];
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
        ResultMessageListAfterSale: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AfterSale"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListAppointmentServiceStaff: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentServiceStaff"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListAppointmentStoreConfig: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentStoreConfig"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListAppointmentSystemForm: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["AppointmentSystemForm"][];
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
        ResultMessageListDamageReportItem: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DamageReportItem"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListDistributionGoods: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["DistributionGoods"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListFileDirectoryDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["FileDirectoryDTO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListFreightTemplateVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["FreightTemplateVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListGoodsSkuVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsSkuVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListGoodsStatisticsDataVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["GoodsStatisticsDataVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListInventoryCountItem: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["InventoryCountItem"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListOrderLog: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderLog"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListOrderStatisticsDataVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderStatisticsDataVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListPlatformViewVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PlatformViewVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListProcurementInboundItem: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ProcurementInboundItem"][];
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
        ResultMessageListStoreDepartmentRole: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreDepartmentRole"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListStoreDepartmentVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreDepartmentVO"][];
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
        ResultMessageListStoreLogisticsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreLogisticsVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListStoreMenuRole: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreMenuRole"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageListStoreMenuVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreMenuVO"][];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageMapStringLong: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: {
                [key: string]: number;
            };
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
        ResultMessageOrderNumVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderNumVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageOrderOverviewVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderOverviewVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageOrderVerificationPreviewVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["OrderVerificationPreviewVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessagePage: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Page"];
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
        ResultMessagePintuanVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["PintuanVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageProcurementInbound: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ProcurementInbound"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageProcurementOrderVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["ProcurementOrderVO"];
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
        ResultMessageRole: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Role"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageSeckill: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Seckill"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageSeckillApply: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["SeckillApply"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStockOutboundVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StockOutboundVO"];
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
        ResultMessageStoreDeliverGoodsAddressDTO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreDeliverGoodsAddressDTO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreDepartment: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreDepartment"];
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
        ResultMessageStoreGoodsLabel: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreGoodsLabel"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreIndexStatisticsVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreIndexStatisticsVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreLogistics: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreLogistics"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStorePeriodSummaryVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StorePeriodSummaryVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreRole: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreRole"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStoreVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StoreVO"];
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
        ResultMessageStudio: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Studio"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageStudioVO: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["StudioVO"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        ResultMessageTraces: {
            /** Format: int32 */
            code?: number;
            message?: string;
            result?: components["schemas"]["Traces"];
            success?: boolean;
            /** Format: int64 */
            timestamp?: number;
            /** @description 请求链路追踪号，便于前后端与服务端日志对齐排障（仅存在追踪上下文时输出） */
            traceId?: string;
        };
        /** @description 角色 */
        Role: {
            /** @description 是否为注册默认角色 */
            defaultRole?: boolean;
            /** @description 备注 */
            description?: string;
            /** @description 角色名 */
            name?: string;
        };
        /** @description 销售订单明细报表 */
        SalesOrderDetailReportVO: {
            /** @description 订单来源 */
            clientType?: string;
            /** @description 优惠金额（元） */
            discountAmount?: number;
            /** @description 优惠明细 */
            discountDetail?: string;
            /** @description 交易类型 */
            flowType?: string;
            /** @description 交易类型名称 */
            flowTypeName?: string;
            /**
             * Format: int32
             * @description 成交数量
             */
            num?: number;
            /**
             * Format: date-time
             * @description 发生时间
             */
            occurTime?: string;
            /** @description 订单编号|售后单号 */
            orderRefundSn?: string;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 收款明细 */
            paymentDetail?: string;
            /** @description 支付方式编码 */
            paymentName?: string;
            /** @description 售后单号 */
            refundSn?: string;
            /** @description 售价金额（元） */
            salePriceAmount?: number;
            /** @description 平台优惠券金额（元） */
            siteCouponPrice?: number;
            /** @description 成交金额（元） */
            transactionAmount?: number;
        };
        SalesReportQueryParam: {
            /** @description 品牌ID */
            brandId?: string;
            /** @description 分类ID */
            categoryId?: string;
            /** @description 订单来源 */
            clientType?: string;
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 店铺业绩是否按日分组(商家端) */
            groupByDay?: boolean;
            /** @description 商品名称关键词 */
            keyword?: string;
            /** @description 买家名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 月份
             */
            month?: number;
            /** @description 订单编号 */
            orderSn?: string;
            /** @description 订单状态 */
            orderStatus?: string;
            /** @description 支付方式 */
            paymentMethod?: string;
            /** @description 支付状态 */
            payStatus?: string;
            /**
             * Format: date-time
             * @description 固定日期(按日统计)
             */
            queryDate?: string;
            /** @description 统计日期类型 DAY|PERIOD */
            reportDateType?: string;
            /**
             * @description 快捷搜索
             * @enum {string}
             */
            searchType?: "TODAY, YESTERDAY, LAST_SEVEN, LAST_THIRTY";
            /** @description 排序维度 NUM|PRICE */
            sortType?: string;
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 类型：年（YEAR）、月（MONTH） */
            timeType?: string;
            /**
             * Format: int32
             * @description 年份
             */
            year?: number;
        };
        SearchVO: {
            /** Format: date-time */
            convertEndDate?: string;
            /** Format: date-time */
            convertStartDate?: string;
            /** @description 结束日期 */
            endDate?: string;
            /** @description 起始日期 */
            startDate?: string;
        };
        /** @description 秒杀活动 */
        Seckill: {
            /**
             * Format: date-time
             * @description 报名截至时间
             */
            applyEndTime: string;
            /**
             * Format: date-time
             * @description 活动结束时间
             */
            endTime: string;
            /**
             * Format: int32
             * @description 商品数量
             */
            goodsNum?: number;
            /** @description 开启几点场 例如：6，8，12 */
            hours: string;
            /** @description 活动名称 */
            promotionName: string;
            promotionStatus?: string;
            /** @description 范围关联的id */
            scopeId?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description 申请规则 */
            seckillRule?: string;
            /**
             * Format: date-time
             * @description 活动开始时间
             */
            startTime: string;
            /** @description 商家id，如果是平台，这个值为 0 */
            storeId?: string;
            /** @description 商家id集合以逗号分隔 */
            storeIds?: string;
            /** @description 商家名称，如果是平台，这个值为 platform */
            storeName?: string;
        };
        /** @description 秒杀活动申请 */
        SeckillApply: {
            /** @description 驳回原因 */
            failReason?: string;
            /** @description 商品名称 */
            goodsName: string;
            /** @description 商品原始价格（元） */
            originalPrice?: number;
            /** @description 价格（元） */
            price: number;
            /** @description APPLY("申请"), PASS("通过"), REFUSE("拒绝") */
            promotionApplyStatus?: string;
            /**
             * Format: int32
             * @description 促销数量
             */
            quantity: number;
            /**
             * Format: int32
             * @description 已售数量
             */
            salesNum?: number;
            /** @description 活动id */
            seckillId: string;
            /** @description 规格 */
            simpleSpecs?: string;
            /** @description skuID */
            skuId: string;
            /** @description SKU编码 */
            sn?: string;
            /** @description 商家id */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 缩略图 */
            thumbnail?: string;
            /**
             * Format: int32
             * @description 时刻
             */
            timeLine: number;
        };
        SeckillApplyVO: {
            /** @description 驳回原因 */
            failReason?: string;
            /** @description 商品名称 */
            goodsName: string;
            /** @description 商品原始价格（元） */
            originalPrice?: number;
            /** @description 价格（元） */
            price: number;
            /** @description APPLY("申请"), PASS("通过"), REFUSE("拒绝") */
            promotionApplyStatus?: string;
            /**
             * Format: int32
             * @description 促销数量
             */
            quantity: number;
            /**
             * Format: int32
             * @description 已售数量
             */
            salesNum?: number;
            /** @description 活动id */
            seckillId: string;
            /** @description 规格 */
            simpleSpecs?: string;
            /** @description skuID */
            skuId: string;
            /** @description SKU编码 */
            sn?: string;
            /** @description 商家id */
            storeId?: string;
            /** @description 商家名称 */
            storeName?: string;
            /** @description 缩略图 */
            thumbnail?: string;
            /**
             * Format: int32
             * @description 时刻
             */
            timeLine: number;
        };
        SeckillSearchParams: {
            /**
             * Format: int64
             * @description 活动结束时间
             */
            endTime?: number;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 活动id */
            id?: string;
            /** @description APPLY("申请"), PASS("通过"), REFUSE("拒绝") */
            promotionApplyStatus?: string;
            /** @description 活动名称 */
            promotionName?: string;
            /** @description 活动状态 如需同时判断多个活动状态','分割 */
            promotionStatus?: string;
            /** @description 关联范围类型 */
            scopeType?: string;
            /** @description 秒杀活动编号 */
            seckillId?: string;
            /** @description 商家编号 */
            skuId?: string;
            /**
             * Format: int64
             * @description 活动开始时间
             */
            startTime?: number;
            /** @description 店铺编号 如有多个','分割 */
            storeId?: string;
            /** @description 商家id */
            storeIds?: string[];
            /**
             * Format: int32
             * @description 时刻
             */
            timeLine?: number;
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
        StatisticsQueryParam: {
            /**
             * Format: date-time
             * @description 自定义结束时间
             */
            endTime?: string;
            /**
             * Format: int32
             * @description 月份
             */
            month?: number;
            /**
             * @description 快捷搜索
             * @enum {string}
             */
            searchType?: "TODAY, YESTERDAY, LAST_SEVEN, LAST_THIRTY";
            /**
             * Format: date-time
             * @description 自定义开始时间
             */
            startTime?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 类型：年（YEAR）、月（MONTH） */
            timeType?: string;
            /**
             * Format: int32
             * @description 年份
             */
            year?: number;
        };
        /** @description 库存流水 */
        StockFlow: {
            /**
             * Format: int32
             * @description 变动后库存
             */
            afterStock?: number;
            /**
             * Format: int32
             * @description 变动前库存
             */
            beforeStock?: number;
            /** @description 业务单号 */
            bizSn?: string;
            /**
             * Format: date-time
             * @description 创建时间
             */
            createTime?: string;
            /** @description 变动方向 */
            direction?: string;
            /** @description 变动类型 */
            flowType?: string;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 操作人 */
            operator?: string;
            /**
             * Format: int32
             * @description 变动数量
             */
            quantity?: number;
            /** @description 备注 */
            remark?: string;
            /** @description SKU ID */
            skuId?: string;
            /** @description 规格快照 */
            specs?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 当前 li_goods_sku 对应 SKU 的缩略图 URL，仅查询时补充，不作为历史图片快照存储；SKU 不存在时为空 */
            thumbnail?: string;
        };
        /** @description 库存流水查询参数 */
        StockFlowSearchParams: {
            /** @description 业务单号 */
            bizSn?: string;
            /** @description 变动方向 */
            direction?: string;
            /** @description 结束时间 */
            endDate?: string;
            /** @description 变动类型 */
            flowType?: string;
            /** @description 商品名称 */
            goodsName?: string;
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
            /** @description SKU ID */
            skuId?: string;
            /** @description 排序字段 */
            sort?: string;
            /** @description 起始时间 */
            startDate?: string;
        };
        /** @description 商家出库单 */
        StockOutbound: {
            /** @description 审核人 */
            auditBy?: string;
            /** @description 审核备注 */
            auditRemark?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            auditTime?: string;
            /**
             * Format: date-time
             * @description 完成时间
             */
            completeTime?: string;
            /** @description 出库单号 */
            outboundSn?: string;
            /** @description 出库原因ID */
            reasonId?: string;
            /** @description 出库原因名称 */
            reasonName?: string;
            /** @description 备注 */
            remark?: string;
            /** @description 单据状态 */
            status?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /**
             * Format: int32
             * @description 出库总数量
             */
            totalQuantity?: number;
        };
        /** @description 出库单审核参数 */
        StockOutboundAuditDTO: {
            /** @description 审核备注/驳回原因 */
            auditRemark?: string;
            /** @description 是否通过：true通过，false驳回 */
            pass: boolean;
        };
        /** @description 创建出库单参数 */
        StockOutboundCreateDTO: {
            /** @description 出库明细列表 */
            items: components["schemas"]["StockOutboundItemDTO"][];
            /** @description 出库原因ID */
            reasonId: string;
            /** @description 出库原因名称 */
            reasonName?: string;
            /** @description 出库备注 */
            remark?: string;
        };
        /** @description 出库单明细 */
        StockOutboundItem: {
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 计量单位 */
            goodsUnit?: string;
            /** @description 明细备注 */
            itemRemark?: string;
            /** @description 出库单ID */
            outboundId?: string;
            /**
             * Format: int32
             * @description 出库数量
             */
            quantity?: number;
            /** @description SKU ID */
            skuId?: string;
            /** @description 规格快照 */
            specs?: string;
        };
        /** @description 出库单明细参数 */
        StockOutboundItemDTO: {
            /** @description 商品SPU ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 计量单位 */
            goodsUnit?: string;
            /** @description 明细备注 */
            itemRemark?: string;
            /**
             * Format: int32
             * @description 出库数量
             */
            quantity: number;
            /** @description 商品SKU ID */
            skuId: string;
            /** @description 规格快照 */
            specs?: string;
        };
        /** @description 出库单查询参数 */
        StockOutboundSearchParams: {
            /** @description 结束时间 */
            endDate?: string;
            /**
             * @description 需要驼峰转换蛇形
             * @example false
             */
            notConvert?: boolean;
            /** @description 排序方式 asc/desc */
            order?: string;
            /** @description 出库单号 */
            outboundSn?: string;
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
            /** @description 起始时间 */
            startDate?: string;
            /** @description 单据状态 */
            status?: string;
        };
        /** @description 出库单详情视图 */
        StockOutboundVO: {
            /** @description 审核人 */
            auditBy?: string;
            /** @description 审核备注 */
            auditRemark?: string;
            /**
             * Format: date-time
             * @description 审核时间
             */
            auditTime?: string;
            /**
             * Format: date-time
             * @description 完成时间
             */
            completeTime?: string;
            /** @description 明细列表 */
            items?: components["schemas"]["StockOutboundItem"][];
            /** @description 出库单号 */
            outboundSn?: string;
            /** @description 出库原因ID */
            reasonId?: string;
            /** @description 出库原因名称 */
            reasonName?: string;
            /** @description 备注 */
            remark?: string;
            /** @description 单据状态 */
            status?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /**
             * Format: int32
             * @description 出库总数量
             */
            totalQuantity?: number;
        };
        StockReason: {
            /** @description 类别 */
            category?: string;
            /** @description 出入库原因 */
            reason?: string;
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
        StoreAppealVO: {
            /** @description 申诉商家内容 */
            appealContent?: string;
            /** @description 申诉商家上传的图片 */
            appealImages?: string;
            /** @description 投诉id */
            orderComplaintId?: string;
        };
        StoreDeliverGoodsAddressDTO: {
            /** @description 地址Id， '，'分割 */
            salesConsignorAddressId?: string;
            /** @description 地址名称， '，'分割 */
            salesConsignorAddressPath?: string;
            /** @description 详细地址 */
            salesConsignorDetail?: string;
            /** @description 发货人手机号 */
            salesConsignorMobile?: string;
            /** @description 发货人姓名 */
            salesConsignorName?: string;
        };
        /** @description 店铺部门 */
        StoreDepartment: {
            /** @description 父id */
            parentId: string;
            /**
             * Format: double
             * @description 排序值
             */
            sortOrder?: number;
            /** @description 部门名称 */
            title: string;
        };
        /** @description 店铺角色部门 */
        StoreDepartmentRole: {
            /** @description 部门id */
            departmentId?: string;
            /** @description 角色id */
            roleId?: string;
        };
        StoreDepartmentVO: {
            children?: components["schemas"]["StoreDepartmentVO"][];
            /** @description 父id */
            parentId: string;
            /**
             * Format: double
             * @description 排序值
             */
            sortOrder?: number;
            /** @description 部门名称 */
            title: string;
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
        /** @description 商家订单流水 */
        StoreFlow: {
            /** @description 活动商品结算金额，单位元，最多两位小数；积分和砍价取约定结算价，抽奖取中奖售价，退款为本次冲回金额；已包含于商家应结，不重复相加 */
            activitySettlementPrice?: number;
            /** @description 活动结算类型：NONE无活动结算、POINTS积分商品、KANJIA砍价商品、LOTTERY抽奖商品；来源在付款或奖品收货时冻结，退款沿用原付款类型 */
            activitySettlementType?: string;
            /** @description 最终结算金额（商家入账），单位元 */
            billPrice?: number;
            /** @description 分类ID */
            categoryId?: string;
            /** @description 平台收取交易佣金，单位元 */
            commissionPrice?: number;
            /** @description 单品分销返现支出，单位元 */
            distributionRebate?: number;
            /** @description 流水金额（用户实际支付现金，已扣礼品卡），单位元 */
            finalPrice?: number;
            /**
             * @description 流水类型：PAY/REFUND 支付/退款
             * @enum {string}
             */
            flowType?: "PAY,REFUND";
            /** @description 是否全部退款，true为全部退款 */
            fullRefund?: boolean;
            /** @description 礼品卡平台补贴金额（抵扣金额，由平台承担），单位元 */
            giftCardSubsidyPrice?: number;
            /** @description 商品ID */
            goodsId?: string;
            /** @description 商品名称 */
            goodsName?: string;
            /** @description 图片 */
            image?: string;
            /** @description 客户id */
            memberId?: string;
            /** @description 客户名称 */
            memberName?: string;
            /**
             * Format: int32
             * @description 销售量
             */
            num?: number;
            /** @description 子订单sn */
            orderItemSn?: string;
            /** @description 订单促销类型 */
            orderPromotionType?: string;
            /** @description 订单sn */
            orderSn?: string;
            /** @description 平台承担的付费会员优惠金额，退款流水记录冲回金额，单位元 */
            paidMemberSubsidyPrice?: number;
            /** @description 支付方式名称；LOTTERY表示平台承担的商品抽奖，不是用户现金支付 */
            paymentName?: string;
            /** @description 分账状态 */
            profitSharingStatus?: string;
            /** @description 售后SN */
            refundSn?: string;
            /** @description 商家结算计费基数，含平台补贴；抽奖为中奖售卖价快照，用户实付为0，单位元 */
            settlementBasePrice?: number;
            /** @description 站点优惠券补贴金额，单位元 */
            siteCouponCommission?: number;
            /**
             * Format: double
             * @description 站点优惠券补贴比例
             */
            siteCouponPoint?: number;
            /** @description 平台优惠券 使用金额，单位元 */
            siteCouponPrice?: number;
            /** @description 货品ID */
            skuId?: string;
            /** @description 流水编号 */
            sn?: string;
            /** @description 规格json */
            specs?: string;
            /** @description 店铺id */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 第三方交易流水号 */
            transactionId?: string;
        };
        /** @description 店铺商品分类 */
        StoreGoodsLabel: {
            /** @description 店铺商品分类名称 */
            labelName: string;
            /**
             * Format: int32
             * @description 层级, 从0开始
             */
            level?: number;
            /** @description 父id, 根节点为0 */
            parentId: string;
            /** @description 店铺商品分类排序 */
            sortOrder: number;
            /** @description 店铺ID */
            storeId?: string;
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
        StoreIndexStatisticsVO: {
            /**
             * Format: int64
             * @description 警告库存
             */
            alertQuantityNum?: number;
            /**
             * Format: int64
             * @description 待处理交易投诉数量
             */
            complaint?: number;
            /**
             * Format: int64
             * @description 待收货订单数量
             */
            deliveredOrder?: number;
            /**
             * Format: int64
             * @description 商品总数量
             */
            goodsNum?: number;
            /**
             * Format: int64
             * @description 待回复评价数量
             */
            memberEvaluation?: number;
            /**
             * Format: int32
             * @description 订单总数量
             */
            orderNum?: number;
            /** @description 订单总额（元） */
            orderPrice?: number;
            /**
             * Format: int64
             * @description 待处理退货数量
             */
            returnGoods?: number;
            /**
             * Format: int64
             * @description 待处理退款数量
             */
            returnMoney?: number;
            /**
             * Format: int64
             * @description 可参与秒杀活动数量
             */
            seckillNum?: number;
            /**
             * Format: int64
             * @description 待自提数量
             */
            selfPickNum?: number;
            /**
             * Format: int32
             * @description 访客数UV
             */
            storeUV?: number;
            /**
             * Format: int64
             * @description 待发货订单数量
             */
            unDeliveredOrder?: number;
            /**
             * Format: int64
             * @description 待付款订单数量
             */
            unPaidOrder?: number;
            /**
             * Format: int64
             * @description 待审核商品数量
             */
            waitAuth?: number;
            /**
             * Format: int64
             * @description 待核验订单数量
             */
            waitCheckOrder?: number;
            /**
             * Format: int64
             * @description 未对账结算单数量
             */
            waitPayBill?: number;
            /**
             * Format: int64
             * @description 待上架商品数量
             */
            waitUpper?: number;
        };
        /** @description 店铺-物流公司 */
        StoreLogistics: {
            /** @description 电子面单客户账户、月结账号、客户代码 */
            customerName?: string;
            /** @description 客户密码、电子面单密码 */
            customerPwd?: string;
            /** @description 快递类型 */
            expType?: string;
            /** @description 是否使用电子面单 */
            faceSheetFlag?: boolean;
            /** @description 物流公司ID */
            logisticsId: string;
            /** @description 电子面单密钥 */
            monthCode?: string;
            /** @description 电子面单客户账户名称 */
            partnerName?: string;
            /** @description 支付方式 */
            payType?: string;
            /** @description 归属网点/网点编码,电子面单承载编号 */
            sendSite?: string;
            /** @description 收件快递员 */
            sendStaff?: string;
            /** @description 店铺ID */
            storeId?: string;
        };
        StoreLogisticsCustomerDTO: {
            /** @description 客户代码 */
            customerName?: string;
            /** @description 客户密码 */
            customerPwd?: string;
            /** @description 快递类型 */
            expType?: string;
            /** @description 是否使用电子面单 */
            faceSheetFlag?: boolean;
            /** @description 密钥 */
            monthCode?: string;
            /** @description 电子面单客户账户名称 */
            partnerName?: string;
            /** @description 支付方式 */
            payType?: string;
            /** @description 归属网点/网点编码 */
            sendSite?: string;
            /** @description 收件快递员 */
            sendStaff?: string;
        };
        /** @description 物流公司VO */
        StoreLogisticsVO: {
            /** @description 是否使用电子面单 */
            faceSheetFlag?: boolean;
            /** @description 物流公司ID */
            logisticsId?: string;
            /** @description 物流公司名称 */
            name?: string;
            /** @description 已选择 */
            selected?: string;
        };
        /** @description 店铺菜单权限 */
        StoreMenu: {
            /** @description 前端目录文件 */
            frontRoute?: string;
            /**
             * Format: int32
             * @description 菜单层级
             */
            level?: number;
            /** @description 路由名称 */
            name?: string;
            /** @description 父id */
            parentId?: string;
            /** @description 路径 */
            path?: string;
            /** @description 权限URL，*号模糊匹配，逗号分割 */
            permission?: string;
            /**
             * Format: double
             * @description 排序值
             */
            sortOrder?: number;
            /** @description 菜单标题 */
            title?: string;
        };
        /** @description 店铺角色权限 */
        StoreMenuRole: {
            /** @description 是否拥有操作数据权限，为否则只有查看权限 */
            isSuper?: boolean;
            /** @description 菜单 */
            menuId?: string;
            /** @description 角色id */
            roleId?: string;
            /** @description 店铺id */
            storeId?: string;
        };
        StoreMenuVO: {
            /** @description 子菜单 */
            children?: components["schemas"]["StoreMenuVO"][];
            /** @description 前端目录文件 */
            frontRoute?: string;
            /**
             * Format: int32
             * @description 菜单层级
             */
            level?: number;
            /** @description 路由名称 */
            name?: string;
            /** @description 父id */
            parentId?: string;
            /** @description 路径 */
            path?: string;
            /** @description 权限URL，*号模糊匹配，逗号分割 */
            permission?: string;
            /**
             * Format: double
             * @description 排序值
             */
            sortOrder?: number;
            /** @description 菜单标题 */
            title?: string;
        };
        /** @description 店铺消息 */
        StoreMessage: {
            /** @description 消息内容 */
            content?: string;
            /** @description 关联消息id */
            messageId?: string;
            /** @description 状态 0默认未读 1已读 2回收站 */
            status?: string;
            /** @description 关联店铺id */
            storeId?: string;
            /** @description 关联店铺名称 */
            storeName?: string;
            /** @description 消息标题 */
            title?: string;
        };
        /** @description 店铺业绩报表 */
        StorePerformanceReportVO: {
            /** @description 笔单价（元） */
            avgOrderPrice?: number;
            /** @description 优惠金额（元） */
            discountAmount?: number;
            /**
             * Format: double
             * @description 折扣率
             */
            discountRate?: number;
            /** @description 环比差额（元） */
            momDiff?: number;
            /** @description 环比增长率 */
            momRate?: string;
            /** @description 营业收入（元） */
            operatingIncome?: number;
            /**
             * Format: double
             * @description 营业收入占比
             */
            operatingIncomePercent?: number;
            /** @description 下单转化率 */
            orderConversionRate?: string;
            /** @description 支付金额（元） */
            payAmount?: number;
            /** @description 支付转化率 */
            payConversionRate?: string;
            /**
             * Format: int64
             * @description 订单支付笔数
             */
            payOrderCount?: number;
            /** @description 订单退款金额（元） */
            refundAmount?: number;
            /**
             * Format: int64
             * @description 退款笔数
             */
            refundCount?: number;
            /** @description 统计日期(按日) */
            reportDate?: string;
            /** @description 店铺ID */
            storeId?: string;
            /** @description 店铺名称 */
            storeName?: string;
            /** @description 营业额（元） */
            turnover?: number;
            /** @description 同比差额（元） */
            yoyDiff?: number;
            /** @description 同比增长率 */
            yoyRate?: string;
        };
        /** @description 店铺周期财务汇总 */
        StorePeriodSummaryVO: {
            /** @description 应结金额（元） */
            billPrice?: number;
            /** @description 平台服务费（元） */
            commissionPrice?: number;
            /** @description 分销佣金（元） */
            distributionCommission?: number;
            /** @description 礼品卡补贴（元） */
            giftCardSubsidy?: number;
            /** @description 平台承担的抽奖商品结算金额（元） */
            lotterySettlementPrice?: number;
            /** @description 订单实付（元） */
            orderPrice?: number;
            /** @description 退款金额（元） */
            refundPrice?: number;
            /** @description 平台券补贴（元） */
            siteCouponCommission?: number;
            /** @description 店铺名称 */
            storeName?: string;
        };
        /** @description 店铺角色 */
        StoreRole: {
            /** @description 是否为注册默认角色 */
            defaultRole?: boolean;
            /** @description 备注 */
            description?: string;
            /** @description 角色名 */
            name: string;
        };
        StoreSettingDTO: {
            /** @description 默认页面是否开启 */
            pageShow?: boolean;
            /** @description 是否开启自提 */
            selfPickFlag?: boolean;
            /** @description 详细地址 */
            storeAddressDetail?: string;
            /** @description 地址id，'，'分割 */
            storeAddressIdPath?: string;
            /** @description 地址名称， '，'分割 */
            storeAddressPath?: string;
            /** @description 经纬度 */
            storeCenter?: string;
            /** @description 店铺简介 */
            storeDesc?: string;
            /** @description 店铺logo */
            storeLogo?: string;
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
        /** @description 直播间 */
        Studio: {
            /** @description 主播昵称 */
            anchorName?: string;
            /** @description 主播微信号 */
            anchorWechat?: string;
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
        Traces: {
            logisticCode?: string;
            shipper?: string;
            traces?: {
                [key: string]: unknown;
            }[];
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
    calendarMonth: {
        parameters: {
            query: {
                month: string;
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
        };
    };
    calendarDay: {
        parameters: {
            query: {
                date: string;
                status?: string;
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
        };
    };
    listConfig: {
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
                    "*/*": components["schemas"]["ResultMessageListAppointmentStoreConfig"];
                };
            };
        };
    };
    saveConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentStoreConfigDTO"];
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
        };
    };
    saveGoodsExt: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentGoodsExtSaveDTO"];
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
        };
    };
    pageStaff_1: {
        parameters: {
            query: {
                params: components["schemas"]["AppointmentWorkOrderSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageAppointmentServiceStaff"];
                };
            };
        };
    };
    saveStaff_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentServiceStaffDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAppointmentServiceStaff"];
                };
            };
        };
    };
    deleteStaff_1: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    listEnabledStaff: {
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
                    "*/*": components["schemas"]["ResultMessageListAppointmentServiceStaff"];
                };
            };
        };
    };
    getInStoreSettings: {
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
                    "*/*": components["schemas"]["ResultMessageMapStringObject"];
                };
            };
        };
    };
    saveInStoreSettings: {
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
        };
    };
    getOnSiteSettings: {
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
                    "*/*": components["schemas"]["ResultMessageMapStringObject"];
                };
            };
        };
    };
    saveOnSiteSettings: {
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
        };
    };
    pageStaff: {
        parameters: {
            query: {
                params: components["schemas"]["AppointmentWorkOrderSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageAppointmentServiceStaff"];
                };
            };
        };
    };
    saveStaff: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentServiceStaffDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAppointmentServiceStaff"];
                };
            };
        };
    };
    deleteStaff: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    pageSystemForms: {
        parameters: {
            query?: {
                formName?: string;
                pageNumber?: number;
                pageSize?: number;
                status?: string;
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
                    "*/*": components["schemas"]["ResultMessageIPageAppointmentSystemForm"];
                };
            };
        };
    };
    saveSystemForm: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentSystemFormDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAppointmentSystemForm"];
                };
            };
        };
    };
    getSystemForm: {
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
                    "*/*": components["schemas"]["ResultMessageAppointmentSystemForm"];
                };
            };
        };
    };
    deleteSystemForm: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    listEnabledSystemForms: {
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
                    "*/*": components["schemas"]["ResultMessageListAppointmentSystemForm"];
                };
            };
        };
    };
    getVerificationByOrderSn: {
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
                    "*/*": components["schemas"]["ResultMessageAppointmentVerificationOrderVO"];
                };
            };
        };
    };
    getOrderByVerificationCode_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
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
                    "*/*": components["schemas"]["ResultMessageAppointmentVerificationOrderVO"];
                };
            };
        };
    };
    verifyCode: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentVerifyCodeDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageAppointmentVerificationResultVO"];
                };
            };
        };
    };
    pageWorkOrders: {
        parameters: {
            query: {
                params: components["schemas"]["AppointmentWorkOrderSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageAppointmentWorkOrderVO"];
                };
            };
        };
    };
    claimWorkOrder: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    endService: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    reassignWorkOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentReassignDTO"];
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
        };
    };
    workOrderStatusCounts: {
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
                    "*/*": components["schemas"]["ResultMessageMapStringLong"];
                };
            };
        };
    };
    page_6: {
        parameters: {
            query: {
                /** @description 直播商品状态 */
                auditStatus: string;
                /** @description 商品名称 */
                name: string;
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
                    "*/*": components["schemas"]["ResultMessageIPageCommodityVO"];
                };
            };
        };
    };
    addCommodity: {
        parameters: {
            query: {
                /** @description 直播商品列表 */
                commodityList: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Commodity"][];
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
        };
    };
    delete_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 直播商品ID */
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    page_5: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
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
        };
    };
    add_6: {
        parameters: {
            query: {
                studio: components["schemas"]["Studio"];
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
        };
    };
    deleteInRoom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 直播商品ID */
                liveGoodsId: number;
                /** @description 房间ID */
                roomId: number;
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
                    "*/*": components["schemas"]["ResultMessageStudio"];
                };
            };
        };
    };
    edit_8: {
        parameters: {
            query: {
                /** @description 直播间信息 */
                studio: components["schemas"]["Studio"];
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
        };
    };
    push: {
        parameters: {
            query: {
                /** @description 商品ID */
                goodsId: string;
            };
            header?: never;
            path: {
                /** @description 直播商品ID */
                liveGoodsId: number;
                /** @description 房间ID */
                roomId: number;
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
                    "*/*": components["schemas"]["ResultMessageStudio"];
                };
            };
        };
    };
    studioInfo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 直播间ID */
                studioId: string;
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
                    "*/*": components["schemas"]["ResultMessageStudioVO"];
                };
            };
        };
    };
    page_4: {
        parameters: {
            query: {
                /** @description 店员查询参数 */
                clerkQueryDTO: components["schemas"]["ClerkQueryDTO"];
                /** @description 分页参数 */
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
                    "*/*": components["schemas"]["ResultMessageIPageClerkVO"];
                };
            };
        };
    };
    add_5: {
        parameters: {
            query: {
                /** @description 店员添加参数 */
                clerkAddDTO: components["schemas"]["ClerkAddDTO"];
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
        };
    };
    get_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店员ID */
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
                    "*/*": components["schemas"]["ResultMessageClerkVO"];
                };
            };
        };
    };
    edit_7: {
        parameters: {
            query: {
                /** @description 店员修改参数 */
                clerkEditDTO: components["schemas"]["ClerkEditDTO"];
            };
            header?: never;
            path: {
                /** @description 店员id */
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
                    "*/*": components["schemas"]["ResultMessageClerk"];
                };
            };
        };
    };
    check: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 手机号码 */
                mobile: string;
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
        };
    };
    deleteClerk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店员ID列表 */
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
        };
    };
    disable: {
        parameters: {
            query: {
                /** @description 状态 */
                status: boolean;
            };
            header?: never;
            path: {
                /** @description 店员ID */
                clerkId: string;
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
        };
    };
    resetPassword: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店员ID列表 */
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
        };
    };
    getFileList: {
        parameters: {
            query: {
                fileOwnerDTO: components["schemas"]["FileOwnerDTO"];
                /** @description 名称模糊匹配 */
                title?: string;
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
                    "*/*": components["schemas"]["ResultMessageIPageFile"];
                };
            };
        };
    };
    delete_1: {
        parameters: {
            query?: never;
            header: {
                accessToken: string;
            };
            path: {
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
                    "*/*": components["schemas"]["ResultMessage"];
                };
            };
        };
    };
    upload_1: {
        parameters: {
            query: {
                id: string;
                newName: string;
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
                    "*/*": components["schemas"]["ResultMessageFile"];
                };
            };
        };
    };
    getSceneFileList: {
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
                    "*/*": components["schemas"]["ResultMessageListFileDirectoryDTO"];
                };
            };
        };
    };
    editSceneFileList: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FileDirectory"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageFileDirectory"];
                };
            };
        };
    };
    addSceneFileList: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FileDirectory"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageFileDirectory"];
                };
            };
        };
    };
    deleteSceneFileList: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getUrl_1: {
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
        };
    };
    getByPage: {
        parameters: {
            query: {
                entity: components["schemas"]["StoreDepartment"];
                searchVo: components["schemas"]["SearchVO"];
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
                    "*/*": components["schemas"]["ResultMessageListStoreDepartmentVO"];
                };
            };
        };
    };
    save_2: {
        parameters: {
            query: {
                /** @description 部门信息 */
                storeDepartment: components["schemas"]["StoreDepartment"];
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
                    "*/*": components["schemas"]["ResultMessageStoreDepartment"];
                };
            };
        };
    };
    get_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 部门ID */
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
                    "*/*": components["schemas"]["ResultMessageStoreDepartment"];
                };
            };
        };
    };
    update_4: {
        parameters: {
            query: {
                storeDepartment: components["schemas"]["StoreDepartment"];
            };
            header?: never;
            path: {
                /** @description 部门ID */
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
                    "*/*": components["schemas"]["ResultMessageStoreDepartment"];
                };
            };
        };
    };
    delAllByIds_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 部门ID列表 */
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
        };
    };
    get_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 部门ID */
                departmentId: string;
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
                    "*/*": components["schemas"]["ResultMessageListStoreDepartmentRole"];
                };
            };
        };
    };
    update_3: {
        parameters: {
            query: {
                /** @description 部门角色列表 */
                storeDepartmentRoles: string;
            };
            header?: never;
            path: {
                /** @description 部门ID */
                departmentId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreDepartmentRole"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDepartmentRole"];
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
        };
    };
    updateCommission: {
        parameters: {
            query: {
                commission: number;
            };
            header?: never;
            path: {
                /** @description 分销商品ID */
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
                    "*/*": components["schemas"]["ResultMessageDistributionGoods"];
                };
            };
        };
    };
    cancel_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 分销员商品ID */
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
        };
    };
    distributionCheckGoods: {
        parameters: {
            query: {
                commission: number;
            };
            header?: never;
            path: {
                /** @description 规格ID */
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
                    "*/*": components["schemas"]["ResultMessageDistributionGoods"];
                };
            };
        };
    };
    distributionBatchCheckGoods: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DistributionGoodsBatchCheckDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageListDistributionGoods"];
                };
            };
        };
    };
    distributionOrder: {
        parameters: {
            query: {
                distributionOrderSearchParams: components["schemas"]["DistributionOrderSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageDistributionOrder"];
                };
            };
        };
    };
    exportBillList: {
        parameters: {
            query: {
                params: components["schemas"]["BillSearchParams"];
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
        };
    };
    storeSummary: {
        parameters: {
            query: {
                params: components["schemas"]["FinanceReportSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageStorePeriodSummaryVO"];
                };
            };
        };
    };
    exportStoreSummary: {
        parameters: {
            query: {
                params: components["schemas"]["FinanceReportSearchParams"];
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
        };
    };
    exportStoreFlow: {
        parameters: {
            query: {
                params: components["schemas"]["FinanceStoreFlowSearchParams"];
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
        };
    };
    summary: {
        parameters: {
            query: {
                query: components["schemas"]["GoodsArrivalSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsArrivalSummaryVO"];
                };
            };
        };
    };
    records: {
        parameters: {
            query: {
                query: components["schemas"]["GoodsArrivalSearchParams"];
            };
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsArrivalRecordVO"];
                };
            };
        };
    };
    restock: {
        parameters: {
            query: {
                quantity: number;
                requestId: string;
            };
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
        };
    };
    add_4: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CardKeyAddDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageCardKeyPoolVO"];
                };
            };
        };
    };
    export_1: {
        parameters: {
            query: {
                params: components["schemas"]["CardKeySearchParams"];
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
        };
    };
    importCardKeys: {
        parameters: {
            query: {
                skuId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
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
                    "*/*": components["schemas"]["ResultMessageCardKeyImportResultVO"];
                };
            };
        };
    };
    downloadImportTemplate: {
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
                content?: never;
            };
        };
    };
    list_3: {
        parameters: {
            query: {
                params: components["schemas"]["CardKeySearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageCardKeyPoolVO"];
                };
            };
        };
    };
    stats: {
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
                    "*/*": components["schemas"]["ResultMessageCardKeyStatsVO"];
                };
            };
        };
    };
    voidCard: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    queryBrands: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 分类id */
                categoryId: string;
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
                    "*/*": components["schemas"]["CategoryBrandVO"][];
                };
            };
        };
    };
    getListAll: {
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
                    "*/*": components["schemas"]["ResultMessageListCategoryVO"];
                };
            };
        };
    };
    getCategoryParam: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 分类id */
                category_id: string;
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
                    "*/*": components["schemas"]["Parameters"][];
                };
            };
        };
    };
    batchUpdateAlertQuantity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoodsSkuStockDTO"][];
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
        };
    };
    save_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoodsOperationDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    deleteGoods: {
        parameters: {
            query: {
                /** @description 商品ID */
                goodsId: string[];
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
        };
    };
    downloadStockTemplate: {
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
                content?: never;
            };
        };
    };
    freight: {
        parameters: {
            query: {
                /** @description 商品ID */
                goodsId: string[];
                /** @description 运费模板ID */
                templateId: string;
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
        };
    };
    get_20: {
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
                    "*/*": components["schemas"]["ResultMessageGoodsVO"];
                };
            };
        };
    };
    getGoodsNumVO: {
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
                    "*/*": components["schemas"]["ResultMessageGoodsNumVO"];
                };
            };
        };
    };
    importStockExcel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description 订单批量发货文件
                     */
                    files: string;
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
        };
    };
    getByPage_12: {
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
        };
    };
    getWarningStockByPage: {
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsSku"];
                };
            };
        };
    };
    queryExportStock: {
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
                content?: never;
            };
        };
    };
    scheduleMarket: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoodsMarketScheduleDTO"];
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
        };
    };
    cancelSchedule: {
        parameters: {
            query: {
                status: "UPPER" | "DOWN";
            };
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
        };
    };
    getSkuByList: {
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
                    "*/*": components["schemas"]["ResultMessageListGoodsSkuVO"];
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsSku"];
                };
            };
        };
    };
    underGoods: {
        parameters: {
            query: {
                /** @description 商品ID */
                goodsId: string[];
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
        };
    };
    unpGoods: {
        parameters: {
            query: {
                /** @description 商品ID */
                goodsId: string[];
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
        };
    };
    update_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                goodsId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoodsOperationDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageGoodsOperationDTO"];
                };
            };
        };
    };
    updateAlertQuantity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoodsSkuStockDTO"];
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
        };
    };
    updateStocks: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoodsSkuStockDTO"][];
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
        };
    };
    getByPage_11: {
        parameters: {
            query: {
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsUnit"];
                };
            };
        };
    };
    download_1: {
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
                content?: never;
            };
        };
    };
    downloadV2: {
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
                content?: never;
            };
        };
    };
    importExcel: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description 订单批量发货文件
                     */
                    files: string;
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
        };
    };
    importGoodsV2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description 订单批量发货文件
                     */
                    files: string;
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
                    "*/*": components["schemas"]["ResultMessageGoodsImportResultVO"];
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
                    "*/*": components["schemas"]["ResultMessageListStoreGoodsLabelVO"];
                };
            };
        };
    };
    edit_6: {
        parameters: {
            query: {
                storeGoodsLabel: components["schemas"]["StoreGoodsLabel"];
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
                    "*/*": components["schemas"]["ResultMessageStoreGoodsLabel"];
                };
            };
        };
    };
    add: {
        parameters: {
            query: {
                storeGoodsLabel: components["schemas"]["StoreGoodsLabel"];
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
                    "*/*": components["schemas"]["ResultMessageStoreGoodsLabel"];
                };
            };
        };
    };
    delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺商品分类ID */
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
                    "*/*": components["schemas"]["ResultMessageStoreGoodsLabel"];
                };
            };
        };
    };
    getStoreGoodsLabel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺商品分类ID */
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
                    "*/*": components["schemas"]["ResultMessageStoreGoodsLabel"];
                };
            };
        };
    };
    getByPage_10: {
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
                    "*/*": components["schemas"]["ResultMessageIPageMemberEvaluationListVO"];
                };
            };
        };
    };
    get_19: {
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
        };
    };
    reply: {
        parameters: {
            query: {
                /** @description 回复内容 */
                reply: string;
                /** @description 回复图片 */
                replyImage: string;
            };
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
        };
    };
    getByPage_9: {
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
        };
    };
    get_7: {
        parameters: {
            query: {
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
                    "*/*": components["schemas"]["ResultMessageIPageStoreAddress"];
                };
            };
        };
    };
    add_3: {
        parameters: {
            query: {
                storeAddress: components["schemas"]["StoreAddress"];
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
                    "*/*": components["schemas"]["ResultMessageStoreAddress"];
                };
            };
        };
    };
    get_2: {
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
        };
    };
    edit_5: {
        parameters: {
            query: {
                storeAddress: components["schemas"]["StoreAddress"];
            };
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
        };
    };
    delByIds: {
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
                    "*/*": components["schemas"]["ResultMessageObject"];
                };
            };
        };
    };
    getStoreInfo: {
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
        };
    };
    memberMenu: {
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
                    "*/*": components["schemas"]["ResultMessageListStoreMenuVO"];
                };
            };
        };
    };
    getAllMenuList: {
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
                    "*/*": components["schemas"]["ResultMessageListStoreMenuVO"];
                };
            };
        };
    };
    getPage: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVo: components["schemas"]["PageVO"];
                /** @description 状态 */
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
                    "*/*": components["schemas"]["ResultMessageIPageStoreMessage"];
                };
            };
        };
    };
    disabled: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺消息id */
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
        };
    };
    deleteMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺消息id */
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
        };
    };
    readMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺消息id */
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
        };
    };
    reductionMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 店铺消息id */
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
        };
    };
    getPage_1: {
        parameters: {
            query: {
                /** @description 分页参数 */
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
                    "*/*": components["schemas"]["ResultMessageMapStringObject"];
                };
            };
        };
    };
    get_18: {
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
        };
    };
    getAfterSaleNumVO: {
        parameters: {
            query: {
                /** @description 售后查询参数 */
                afterSaleSearchParams: components["schemas"]["AfterSaleSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageAfterSaleNumVO"];
                };
            };
        };
    };
    confirm: {
        parameters: {
            query: {
                /** @description 备注 */
                remark: string;
                /** @description PASS：审核通过，REFUSE：审核未通过 */
                serviceStatus: string;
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
        };
    };
    exportAfterSaleOrder: {
        parameters: {
            query: {
                /** @description 售后查询参数 */
                afterSaleSearchParams?: string;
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
                    "*/*": components["schemas"]["ResultMessageListAfterSale"];
                };
            };
        };
    };
    getDeliveryTraces: {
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
                    "*/*": components["schemas"]["ResultMessageTraces"];
                };
            };
        };
    };
    getStoreAfterSaleAddress_1: {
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
        };
    };
    getByPage_8: {
        parameters: {
            query: {
                /** @description 售后查询参数 */
                afterSaleSearchParams?: string;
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
        };
    };
    review: {
        parameters: {
            query: {
                /** @description 实际退款金额 */
                actualRefundPrice: number;
                /** @description 备注 */
                remark: string;
                /** @description PASS：审核通过，REFUSE：审核未通过 */
                serviceStatus: string;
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
        };
    };
    getDistributionFlow: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description 结算单ID */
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
                    "*/*": components["schemas"]["ResultMessageIPageStoreFlow"];
                };
            };
        };
    };
    getStoreFlow: {
        parameters: {
            query: {
                /** @description 流水类型:PAY、REFUND */
                flowType: string;
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description 结算单ID */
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
                    "*/*": components["schemas"]["ResultMessageIPageStoreFlow"];
                };
            };
        };
    };
    examine: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 结算单ID */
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
        };
    };
    downLoadDeliverExcel_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 结算单ID */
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
                content?: never;
            };
        };
    };
    get_17: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 结算单ID */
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
                    "*/*": components["schemas"]["ResultMessageBill"];
                };
            };
        };
    };
    getByPage_7: {
        parameters: {
            query: {
                billSearchParams: components["schemas"]["BillSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageBillListVO"];
                };
            };
        };
    };
    get_1: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVO: components["schemas"]["PageVO"];
                /** @description 投诉查询参数 */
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
        };
    };
    update_1: {
        parameters: {
            query: {
                /** @description 投诉信息 */
                orderComplainVO: components["schemas"]["OrderComplaintVO"];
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
                    "*/*": components["schemas"]["ResultMessageOrderComplaintVO"];
                };
            };
        };
    };
    get_16: {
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
        };
    };
    appeal: {
        parameters: {
            query: {
                /** @description 申诉信息 */
                storeAppealVO: components["schemas"]["StoreAppealVO"];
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
                    "*/*": components["schemas"]["ResultMessageOrderComplaintVO"];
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
        };
    };
    updateStatus: {
        parameters: {
            query: {
                /** @description 投诉状态参数 */
                orderComplainVO: components["schemas"]["OrderComplaintOperationParams"];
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
        };
    };
    detail_3: {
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
        };
    };
    cancel_2: {
        parameters: {
            query: {
                /** @description 取消原因 */
                reason: string;
            };
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    createElectronicsFaceSheet: {
        parameters: {
            query: {
                /** @description 物流公司 */
                logisticsId: string;
            };
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    fulfill: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderSn: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderFulfillParamsDTO"];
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
        };
    };
    sellerRemark: {
        parameters: {
            query: {
                /** @description 卖家备注 */
                sellerRemark: string;
            };
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    shunFengDelivery: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    batchDeliver: {
        parameters: {
            query: {
                /** @description 订单批量发货文件 */
                files: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description 订单批量发货文件
                     */
                    files: string;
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
        };
    };
    downLoadDeliverExcel: {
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
                content?: never;
            };
        };
    };
    getOrderByVerificationCode: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 核验码 */
                verificationCode: string;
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
        };
    };
    getPackage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    getTraces: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    getTracesList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    getOrderNumVO: {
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
                    "*/*": components["schemas"]["ResultMessageOrderNumVO"];
                };
            };
        };
    };
    queryExportOrder: {
        parameters: {
            query: {
                /** @description 订单查询参数 */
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
                content?: never;
            };
        };
    };
    take: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 订单sn */
                orderSn: string;
                /** @description 核验码 */
                verificationCode: string;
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
        };
    };
    consignee: {
        parameters: {
            query: {
                memberAddressDTO: components["schemas"]["MemberAddressDTO"];
            };
            header?: never;
            path: {
                /** @description 订单sn */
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
        };
    };
    confirmVerification: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderVerificationConfirmDTO"];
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
        };
    };
    previewVerification: {
        parameters: {
            query: {
                code: string;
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
                    "*/*": components["schemas"]["ResultMessageOrderVerificationPreviewVO"];
                };
            };
        };
    };
    verificationRecords: {
        parameters: {
            query: {
                params: components["schemas"]["OrderVerificationRecordSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageOrderVerificationRecordVO"];
                };
            };
        };
    };
    get_15: {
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
                    "*/*": components["schemas"]["ResultMessageListOrderLog"];
                };
            };
        };
    };
    get_14: {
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
        };
    };
    getByPage_6: {
        parameters: {
            query: {
                /** @description 文章查询参数 */
                articleSearchParams: components["schemas"]["ArticleSearchParams"];
                /** @description 分页参数 */
                pageVO?: string;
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
        };
    };
    get_13: {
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
                    "*/*": components["schemas"]["ResultMessageListStoreLogisticsVO"];
                };
            };
        };
    };
    cancel_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 物流公司ID */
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
        };
    };
    checked: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 物流公司ID */
                logisticsId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreLogisticsCustomerDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStoreLogistics"];
                };
            };
        };
    };
    getStoreLogistics: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 物流公司ID */
                logisticsId: string;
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
                    "*/*": components["schemas"]["ResultMessageStoreLogistics"];
                };
            };
        };
    };
    updateStoreLogistics: {
        parameters: {
            query: {
                storeLogisticsCustomerDTO: components["schemas"]["StoreLogisticsCustomerDTO"];
            };
            header?: never;
            path: {
                /** @description 物流公司ID */
                logisticsId: string;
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
                    "*/*": components["schemas"]["ResultMessageStoreLogistics"];
                };
            };
        };
    };
    getChecked: {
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
                    "*/*": components["schemas"]["ResultMessageListStoreLogisticsVO"];
                };
            };
        };
    };
    getCheckedFaceSheet: {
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
                    "*/*": components["schemas"]["ResultMessageListStoreLogisticsVO"];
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
        };
    };
    refreshToken: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 刷新token */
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
        };
    };
    resetByMobile_1: {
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
                    "*/*": components["schemas"]["ResultMessageMember"];
                };
            };
        };
    };
    resetByMobile: {
        parameters: {
            query: {
                /** @description 新密码 */
                newPassword: string;
                /** @description 密码 */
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
        };
    };
    create_4: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DamageReportCreateDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    get_12: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    approve: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    cancel_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    complete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    items_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageListDamageReportItem"];
                };
            };
        };
    };
    reject: {
        parameters: {
            query: {
                /** @description 驳回备注 */
                remark: string;
            };
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    submit_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 报损单ID */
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
                    "*/*": components["schemas"]["ResultMessageDamageReport"];
                };
            };
        };
    };
    page_10: {
        parameters: {
            query: {
                endDate?: string;
                page: components["schemas"]["PageVO"];
                startDate?: string;
                status?: string;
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
                    "*/*": components["schemas"]["ResultMessageIPageDamageReport"];
                };
            };
        };
    };
    statusCount_1: {
        parameters: {
            query?: {
                endDate?: string;
                startDate?: string;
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
                    "*/*": components["schemas"]["ResultMessageMapStringLong"];
                };
            };
        };
    };
    page_3: {
        parameters: {
            query: {
                params: components["schemas"]["ProcurementInboundSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageProcurementInbound"];
                };
            };
        };
    };
    create_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProcurementInboundCreateDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageProcurementInbound"];
                };
            };
        };
    };
    detail_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 入库单ID */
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
                    "*/*": components["schemas"]["ResultMessageProcurementInbound"];
                };
            };
        };
    };
    items: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 入库单ID */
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
                    "*/*": components["schemas"]["ResultMessageListProcurementInboundItem"];
                };
            };
        };
    };
    create_2: {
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
                    "*/*": components["schemas"]["ResultMessageInventoryCount"];
                };
            };
        };
    };
    get_11: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 盘点单ID */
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
                    "*/*": components["schemas"]["ResultMessageInventoryCount"];
                };
            };
        };
    };
    download: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 盘点单ID */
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
                    "*/*": components["schemas"]["ResultMessageListInventoryCountItem"];
                };
            };
        };
    };
    export: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 盘点单ID */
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
                content?: never;
            };
        };
    };
    itemsPage: {
        parameters: {
            query: {
                goodsName?: string;
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description 盘点单ID */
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
                    "*/*": components["schemas"]["ResultMessageIPageInventoryCountItem"];
                };
            };
        };
    };
    page_9: {
        parameters: {
            query: {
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
                    "*/*": components["schemas"]["ResultMessageIPageInventoryCount"];
                };
            };
        };
    };
    page_2: {
        parameters: {
            query: {
                params: components["schemas"]["ProcurementOrderSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageProcurementOrder"];
                };
            };
        };
    };
    create_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProcurementOrderCreateDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageProcurementOrderVO"];
                };
            };
        };
    };
    detail_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 采购单ID */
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
                    "*/*": components["schemas"]["ResultMessageProcurementOrderVO"];
                };
            };
        };
    };
    audit_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 采购单ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AuditActionDTO"];
            };
        };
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
        };
    };
    close: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 采购单ID */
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
        };
    };
    statusCount: {
        parameters: {
            query: {
                params: components["schemas"]["ProcurementOrderSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageMapStringLong"];
                };
            };
        };
    };
    submit_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 采购单ID */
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
        };
    };
    page_8: {
        parameters: {
            query: {
                category: string;
                pageVO: components["schemas"]["PageVO"];
                reason: string;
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
                    "*/*": components["schemas"]["ResultMessageIPageStockReason"];
                };
            };
        };
    };
    getCouponList: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
                /** @description 优惠券查询参数 */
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
        };
    };
    updateCoupon: {
        parameters: {
            query: {
                /** @description 优惠券VO */
                couponVO: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CouponVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageCoupon"];
                };
            };
        };
    };
    addCoupon: {
        parameters: {
            query: {
                /** @description 优惠券VO */
                couponVO: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CouponVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageCouponVO"];
                };
            };
        };
    };
    getCouponList_1: {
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
                    "*/*": components["schemas"]["ResultMessageCoupon"];
                };
            };
        };
    };
    delAllByIds: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 优惠券ID列表 */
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
        };
    };
    getReceiveByPage: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
                /** @description 优惠券领取查询参数 */
                searchParams: components["schemas"]["MemberCouponSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageMemberCouponVO"];
                };
            };
        };
    };
    updateCouponStatus_1: {
        parameters: {
            query: {
                /** @description 优惠券ID列表 */
                couponIds: string;
                /** @description 优惠券结束时间 */
                endTime: number;
                /** @description 优惠券开始时间 */
                startTime: number;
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
        };
    };
    getFullDiscountByPage: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
                /** @description 满优惠活动查询参数 */
                searchParams: components["schemas"]["FullDiscountSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageFullDiscount"];
                };
            };
        };
    };
    editFullDiscount: {
        parameters: {
            query: {
                /** @description 满优惠活动VO */
                fullDiscountVO: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FullDiscountVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    addFullDiscount: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FullDiscountVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageFullDiscount"];
                };
            };
        };
    };
    get_10: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 满优惠活动ID */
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
                    "*/*": components["schemas"]["ResultMessageFullDiscountVO"];
                };
            };
        };
    };
    deleteFullDiscount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 满优惠活动ID */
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
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    updateCouponStatus: {
        parameters: {
            query: {
                /** @description 结束时间 */
                endTime: number;
                /** @description 开始时间 */
                startTime: number;
            };
            header?: never;
            path: {
                /** @description 满额活动ID */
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
        };
    };
    getPintuanByPage: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVo: components["schemas"]["PageVO"];
                /** @description 拼团活动查询参数 */
                queryParam: components["schemas"]["PintuanSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPagePintuan"];
                };
            };
        };
    };
    editPintuan: {
        parameters: {
            query: {
                /** @description 拼团活动VO */
                pintuan: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PintuanVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    addPintuan: {
        parameters: {
            query: {
                /** @description 拼团活动VO */
                pintuan: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PintuanVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    get_9: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 拼团活动ID */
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
                    "*/*": components["schemas"]["ResultMessagePintuanVO"];
                };
            };
        };
    };
    deletePintuan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 拼团活动ID */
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
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    getPintuanGoodsByPage: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVo: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description 拼团活动ID */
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
                    "*/*": components["schemas"]["ResultMessageIPagePromotionGoods"];
                };
            };
        };
    };
    openPintuan: {
        parameters: {
            query: {
                /** @description 拼团结束时间 */
                endTime: number;
                /** @description 拼团开始时间 */
                startTime: number;
            };
            header?: never;
            path: {
                /** @description 拼团活动ID */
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
                    "*/*": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    getSeckillPage: {
        parameters: {
            query: {
                pageVo: components["schemas"]["PageVO"];
                queryParam: components["schemas"]["SeckillSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageSeckill"];
                };
            };
        };
    };
    getSeckill: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                seckillId: string;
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
                    "*/*": components["schemas"]["ResultMessageSeckill"];
                };
            };
        };
    };
    getSeckillApplyPage: {
        parameters: {
            query: {
                pageVo: components["schemas"]["PageVO"];
                queryParam: components["schemas"]["SeckillSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageSeckillApply"];
                };
            };
        };
    };
    getSeckillApply: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                seckillApplyId: string;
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
                    "*/*": components["schemas"]["ResultMessageSeckillApply"];
                };
            };
        };
    };
    addSeckillApply: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                seckillId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SeckillApplyVO"][];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultMessageString"];
                };
            };
        };
    };
    deleteSeckillApply: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                seckillId: string;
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
        };
    };
    page_1: {
        parameters: {
            query: {
                pageVo: components["schemas"]["PageVO"];
                storeRole: components["schemas"]["StoreRole"];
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
                    "*/*": components["schemas"]["ResultMessagePage"];
                };
            };
        };
    };
    add_2: {
        parameters: {
            query: {
                storeRole: components["schemas"]["StoreRole"];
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
                    "*/*": components["schemas"]["ResultMessageStoreRole"];
                };
            };
        };
    };
    delByIds_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 角色ID列表 */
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
                    "*/*": components["schemas"]["ResultMessageRole"];
                };
            };
        };
    };
    edit_4: {
        parameters: {
            query: {
                storeRole: components["schemas"]["StoreRole"];
            };
            header?: never;
            path: {
                /** @description 角色ID */
                roleId: string;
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
                    "*/*": components["schemas"]["ResultMessageStoreRole"];
                };
            };
        };
    };
    get_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 角色ID */
                roleId: string;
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
                    "*/*": components["schemas"]["ResultMessageListStoreMenuRole"];
                };
            };
        };
    };
    save: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 角色ID */
                roleId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuRole"][];
            };
        };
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
        };
    };
    list_2: {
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
                    "*/*": components["schemas"]["ResultMessageListFreightTemplateVO"];
                };
            };
        };
    };
    add_1: {
        parameters: {
            query: {
                /** @description 运费模板VO */
                freightTemplateVO: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FreightTemplateVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageFreightTemplateVO"];
                };
            };
        };
    };
    list: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 商家模板ID */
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
                    "*/*": components["schemas"]["ResultMessageFreightTemplateVO"];
                };
            };
        };
    };
    edit_2: {
        parameters: {
            query: {
                /** @description 运费模板VO */
                freightTemplateVO: string;
            };
            header?: never;
            path: {
                /** @description 商家模板ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FreightTemplateVO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageFreightTemplateVO"];
                };
            };
        };
    };
    edit_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 商家模板ID */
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
        };
    };
    getAllByPage: {
        parameters: {
            query: {
                /** @description 搜索关键词 */
                key: string;
                /** @description 操作人名称 */
                operatorName: string;
                /** @description 分页VO */
                pageVo: components["schemas"]["PageVO"];
                /** @description 搜索VO */
                searchVo: components["schemas"]["SearchVO"];
                /** @description 日志类型 */
                type?: number;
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
        };
    };
    getPageData: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 页面ID */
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
        };
    };
    pageDataList: {
        parameters: {
            query: {
                /** @description 分页VO */
                pageVO: components["schemas"]["PageVO"];
            };
            header?: never;
            path: {
                /** @description 客户端类型 */
                pageClientType: string;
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
                    "*/*": components["schemas"]["ResultMessageIPagePageDataListVO"];
                };
            };
        };
    };
    release: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 页面ID */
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
        };
    };
    remove: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 页面ID */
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
        };
    };
    addPageData: {
        parameters: {
            query: {
                pageData: components["schemas"]["PageData"];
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
        };
    };
    updatePageData: {
        parameters: {
            query: {
                /** @description 页面数据 */
                pageData: components["schemas"]["PageData"];
            };
            header?: never;
            path: {
                /** @description 页面ID */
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
        };
    };
    get: {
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
                    "*/*": components["schemas"]["ResultMessageStoreVO"];
                };
            };
        };
    };
    edit: {
        parameters: {
            query: {
                /** @description 商家设置DTO */
                storeSettingDTO: components["schemas"]["StoreSettingDTO"];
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
        };
    };
    edit_1: {
        parameters: {
            query: {
                /** @description 商家EUID */
                merchantEuid: string;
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
        };
    };
    mpQrcode: {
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
        };
    };
    getStoreAfterSaleAddress: {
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
                    "*/*": components["schemas"]["ResultMessageStoreAfterSaleAddressDTO"];
                };
            };
        };
    };
    editStoreAfterSaleAddress: {
        parameters: {
            query: {
                /** @description 商家退货收件地址DTO */
                storeAfterSaleAddressDTO: components["schemas"]["StoreAfterSaleAddressDTO"];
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
        };
    };
    getStoreDeliverGoodsAddress: {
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
                    "*/*": components["schemas"]["ResultMessageStoreDeliverGoodsAddressDTO"];
                };
            };
        };
    };
    editStoreDeliverGoodsAddress: {
        parameters: {
            query: {
                /** @description 商家发货地址DTO */
                storeDeliverGoodsAddressDTO: components["schemas"]["StoreDeliverGoodsAddressDTO"];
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
        };
    };
    getStoreDetail: {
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
        };
    };
    getByPage_5: {
        parameters: {
            query: {
                /** @description 商品统计查询参数 */
                statisticsQueryParam: components["schemas"]["GoodsStatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageListGoodsStatisticsDataVO"];
                };
            };
        };
    };
    index: {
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
                    "*/*": components["schemas"]["ResultMessageStoreIndexStatisticsVO"];
                };
            };
        };
    };
    getByPage_4: {
        parameters: {
            query: {
                /** @description 商品统计查询参数 */
                statisticsQueryParam: components["schemas"]["GoodsStatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageListGoodsStatisticsDataVO"];
                };
            };
        };
    };
    statisticsChart: {
        parameters: {
            query: {
                /** @description 订单统计查询参数 */
                statisticsQueryParam: components["schemas"]["StatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageListOrderStatisticsDataVO"];
                };
            };
        };
    };
    order: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVO: components["schemas"]["PageVO"];
                /** @description 订单统计查询参数 */
                statisticsQueryParam: components["schemas"]["StatisticsQueryParam"];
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
        };
    };
    overview: {
        parameters: {
            query: {
                /** @description 订单统计查询参数 */
                statisticsQueryParam: components["schemas"]["StatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageOrderOverviewVO"];
                };
            };
        };
    };
    refund: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVO: components["schemas"]["PageVO"];
                /** @description 订单统计查询参数 */
                statisticsQueryParam: components["schemas"]["StatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageIPageAfterSale"];
                };
            };
        };
    };
    getByPage_3: {
        parameters: {
            query: {
                /** @description 分页参数 */
                pageVO: components["schemas"]["PageVO"];
                /** @description 退款统计查询参数 */
                statisticsQueryParam: components["schemas"]["StatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageIPageRefundOrderStatisticsDataVO"];
                };
            };
        };
    };
    getPrice: {
        parameters: {
            query: {
                /** @description 退款统计查询参数 */
                statisticsQueryParam: components["schemas"]["StatisticsQueryParam"];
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
        };
    };
    goodsComparison: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                param: components["schemas"]["SalesReportQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsComparisonReportVO"];
                };
            };
        };
    };
    exportGoodsComparison: {
        parameters: {
            query: {
                param: components["schemas"]["SalesReportQueryParam"];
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
        };
    };
    goodsSalesSummary: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                param: components["schemas"]["SalesReportQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageIPageGoodsSalesSummaryReportVO"];
                };
            };
        };
    };
    exportGoodsSalesSummary: {
        parameters: {
            query: {
                param: components["schemas"]["SalesReportQueryParam"];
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
        };
    };
    salesOrderDetail: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                param: components["schemas"]["SalesReportQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageIPageSalesOrderDetailReportVO"];
                };
            };
        };
    };
    exportSalesOrderDetail: {
        parameters: {
            query: {
                param: components["schemas"]["SalesReportQueryParam"];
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
        };
    };
    storePerformance: {
        parameters: {
            query: {
                pageVO: components["schemas"]["PageVO"];
                param: components["schemas"]["SalesReportQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageIPageStorePerformanceReportVO"];
                };
            };
        };
    };
    exportStorePerformance: {
        parameters: {
            query: {
                param: components["schemas"]["SalesReportQueryParam"];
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
        };
    };
    getByPage_2: {
        parameters: {
            query: {
                /** @description 流量统计查询参数 */
                queryParam: components["schemas"]["StatisticsQueryParam"];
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
                    "*/*": components["schemas"]["ResultMessageListPlatformViewVO"];
                };
            };
        };
    };
    page_7: {
        parameters: {
            query: {
                params: components["schemas"]["StockFlowSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageStockFlow"];
                };
            };
        };
    };
    page: {
        parameters: {
            query: {
                params: components["schemas"]["StockOutboundSearchParams"];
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
                    "*/*": components["schemas"]["ResultMessageIPageStockOutbound"];
                };
            };
        };
    };
    create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StockOutboundCreateDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStockOutboundVO"];
                };
            };
        };
    };
    detail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 出库单ID */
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
                    "*/*": components["schemas"]["ResultMessageStockOutboundVO"];
                };
            };
        };
    };
    update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 出库单ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StockOutboundCreateDTO"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResultMessageStockOutboundVO"];
                };
            };
        };
    };
    audit: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 出库单ID */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StockOutboundAuditDTO"];
            };
        };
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
        };
    };
    cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 出库单ID */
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
        };
    };
    submit: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 出库单ID */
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
        };
    };
    getByPage_1: {
        parameters: {
            query: {
                /** @description 分页参数 */
                page: components["schemas"]["PageVO"];
                /** @description 发票查询参数 */
                receiptSearchParams: components["schemas"]["ReceiptSearchParams"];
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
        };
    };
    issueElectronicInvoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 发票ID */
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
        };
    };
    fastRedElectronicInvoice: {
        parameters: {
            query?: {
                /** @description 冲红原因：1-销货退回，2-开票有误，3-服务中止，4-发生销售折让 */
                redInvoiceLabel?: string;
            };
            header?: never;
            path: {
                /** @description 发票ID */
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
        };
    };
    retryElectronicInvoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 发票ID */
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
        };
    };
    invoicing: {
        parameters: {
            query: {
                receiptInvoicingDTO: components["schemas"]["ReceiptInvoicingDTO"];
            };
            header?: never;
            path: {
                /** @description 发票ID */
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
        };
    };
    getElectronicInvoiceMode: {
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
                    "*/*": components["schemas"]["ResultMessageMapStringObject"];
                };
            };
        };
    };
    get_8: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 发票ID */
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
        };
    };
    getByOrderSn: {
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
                    "*/*": components["schemas"]["ResultMessageReceipt"];
                };
            };
        };
    };
}
