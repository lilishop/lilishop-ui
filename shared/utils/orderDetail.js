/**
 * 运营后台（manager）与商家端（seller）订单详情页共享纯函数模块
 * 集中收敛价格明细解析、商品规格/促销展示、履约步骤状态、拆单包裹匹配、可发数量计算、
 * 优惠明细聚合（修复原递归死循环缺陷）与脱敏/条码计算逻辑，仅做无副作用纯计算。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

/** @type {Readonly<Record<string, string>>} */
const ORDER_STATUS_TAG_MAP = Object.freeze({
  UNPAID: "warning",
  PAID: "primary",
  UNDELIVERED: "primary",
  DELIVERED: "success",
  COMPLETED: "success",
  CANCELLED: "info",
});

/** @type {Readonly<Record<string, string>>} */
const OPERATOR_TAG_MAP = Object.freeze({
  MEMBER: "success",
  STORE: "warning",
  MANAGER: "danger",
  SYSTEM: "info",
});

/** @type {Readonly<Record<string, string>>} */
const OPERATOR_LABEL_MAP = Object.freeze({
  MEMBER: "买家",
  STORE: "商家",
  MANAGER: "平台管理员",
  SYSTEM: "系统",
});

/** @type {ReadonlyArray<readonly [string, string]>} */
const PROMOTION_LABELS = Object.freeze([
  ["GIFT", "满赠赠品"],
  ["LOTTERY", "抽奖奖品"],
  ["PINTUAN", "拼团"],
  ["SECKILL", "秒杀"],
  ["COUPON", "优惠券"],
  ["FULL_DISCOUNT", "满减"],
  ["POINTS_GOODS", "积分商品"],
]);

/** 发货单 SVG 矢量条形码宽度序列（黑白交替，确保打印 100% 清晰渲染） */
const BARCODE_WIDTHS = Object.freeze([
  2, 1, 3, 1, 2, 1, 1, 3, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 3, 1, 1, 2, 2, 1,
  3, 1, 2, 1, 3, 2, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1,
]);

/**
 * 解析订单价格明细字段（兼容后端直接返回对象或 JSON 字符串）。
 *
 * @param {Record<string, any>|string|null|undefined} priceDetailDTO 订单价格明细原始值
 * @returns {Record<string, any>} 解析后的价格明细对象
 */
export function parsePriceDetail(priceDetailDTO) {
  if (!priceDetailDTO) return {};
  if (typeof priceDetailDTO === "string") {
    try {
      const parsed = JSON.parse(priceDetailDTO);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch {
      return {};
    }
  }
  return typeof priceDetailDTO === "object" && !Array.isArray(priceDetailDTO)
    ? priceDetailDTO
    : {};
}

/**
 * 解析订单商品 SKU 规格 JSON，默认剔除 images 字段。
 *
 * @param {string|Record<string, any>|null|undefined} specs 规格 JSON 字符串或对象
 * @param {{ stripImages?: boolean }} [options] 解析选项
 * @returns {Record<string, any>} 规格键值对象
 */
export function parseOrderItemSpecs(specs, { stripImages = true } = {}) {
  if (!specs) return {};
  /** @type {Record<string, any>} */
  let obj = {};
  if (typeof specs === "string") {
    try {
      const parsed = JSON.parse(specs);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return {};
      }
      obj = { ...parsed };
    } catch {
      return {};
    }
  } else if (typeof specs === "object" && !Array.isArray(specs)) {
    obj = { ...specs };
  } else {
    return {};
  }
  if (stripImages) {
    delete obj.images;
  }
  return obj;
}

/**
 * 判断订单商品行是否为满赠赠品。
 *
 * @param {Record<string, any>|null|undefined} row 订单商品行
 * @returns {boolean} 是否为赠品行
 */
export function isGiftOrderItem(row) {
  if (!row) return false;
  return row.promotionType === "GIFT";
}

/**
 * 将商品行参与的逗号分隔促销类型编码格式化为中文展示文本。
 *
 * @param {Record<string, any>|null|undefined} row 订单商品行
 * @returns {string} 促销活动说明，未参与返回「未参与」
 */
export function formatOrderPromotionText(row) {
  if (!row || !row.promotionType) return "未参与";
  const types = String(row.promotionType)
    .split(",")
    .map((item) => item.trim());
  const matched = [];
  for (const [code, label] of PROMOTION_LABELS) {
    if (types.includes(code)) {
      matched.push(label);
    }
  }
  return matched.length ? matched.join(" ") : "未参与";
}

/**
 * 格式化手机号（支持打印发货单时一键脱敏隐藏中间号段）。
 *
 * @param {string|number|null|undefined} mobile 手机号
 * @param {boolean} [masked=false] 是否脱敏
 * @returns {string} 格式化后的手机号或 "-"
 */
export function maskMobilePhone(mobile, masked = false) {
  if (mobile == null || mobile === "") return "-";
  const str = String(mobile);
  if (!masked) return str;
  return str.replace(/^(.{3})(?:\d+)(.{4})$/, "$1****$2");
}

/**
 * 拼接行政区划路径与详细收货地址，逗号自动转换为空格。
 *
 * @param {string|null|undefined} path 行政区划路径（逗号分隔）
 * @param {string|null|undefined} detail 详细街道门牌地址
 * @returns {string} 拼接后的完整地址，均为空时返回 "-"
 */
export function formatConsigneeAddress(path, detail) {
  const cleanPath = (path || "").replace(/,/g, " ").trim();
  const cleanDetail = (detail || "").trim();
  const full = [cleanPath, cleanDetail].filter(Boolean).join(" ");
  return full || "-";
}

/**
 * 格式化预约服务日期与时段文本（YYYY-MM-DD HH:mm-HH:mm）。
 *
 * @param {Record<string, any>|null|undefined} ext 预约扩展信息对象
 * @returns {string} 预约时段文本，无日期返回空串
 */
export function formatAppointmentSlot(ext) {
  const v = ext || {};
  if (!v.slotDate) return "";
  const date = String(v.slotDate).slice(0, 10);
  const slot =
    v.slotStartTime && v.slotEndTime
      ? `${v.slotStartTime}-${v.slotEndTime}`
      : "";
  return [date, slot].filter(Boolean).join(" ");
}

/**
 * 解析预约补充表单答卷 JSON 为分组展示结构。
 *
 * @param {string|Record<string, any>|null|undefined} formAnswerJson 表单答卷 JSON 或对象
 * @returns {Array<Array<{ fieldKey: string, fieldLabel: string, value: any }>>} 非空答卷分组
 */
export function parseAppointmentFormGroups(formAnswerJson) {
  if (!formAnswerJson) return [];
  /** @type {any} */
  let parsed = formAnswerJson;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return [];
    }
  }
  const fields = Array.isArray(parsed?.fields) ? parsed.fields : [];
  const answers = Array.isArray(parsed?.answers) ? parsed.answers : [];
  return answers
    .map((/** @type {any} */ group) => {
      /** @type {Record<string, any>} */
      const map =
        group && typeof group === "object" && !Array.isArray(group)
          ? group
          : {};
      const source = fields.length
        ? fields
        : Object.keys(map).map((key) => ({ fieldKey: key, fieldLabel: key }));
      return source
        .map((/** @type {any} */ field) => ({
          fieldKey: field.fieldKey,
          fieldLabel: field.fieldLabel || field.fieldKey,
          value: map[field.fieldKey] ?? "",
        }))
        .filter((/** @type {any} */ row) => row.value !== "" && row.value != null);
    })
    .filter((/** @type {any[]} */ rows) => rows.length > 0);
}

/**
 * 映射订单状态对应的 Element Plus Tag 语义类型。
 *
 * @param {string|null|undefined} status 订单状态编码
 * @returns {string} Element Plus Tag 类型
 */
export function getOrderStatusTagType(status) {
  return (status && ORDER_STATUS_TAG_MAP[status]) || "info";
}

/**
 * 生成运营后台订单 4 步履约进度条节点（买家下单 → 买家付款 → 商家发货 → 订单完成）。
 *
 * @param {Record<string, any>|null|undefined} order 订单主对象
 * @returns {Array<{ title: string, desc: string }>} 4 步履约进度节点
 */
export function buildOrderSteps(order) {
  const o = order || {};
  return [
    { title: "买家下单", desc: o.createTime || "已提交订单" },
    {
      title: "买家付款",
      desc: o.paymentTime || (o.payStatus === "PAID" ? "已付款" : "待买家支付"),
    },
    {
      title: "商家发货",
      desc:
        o.logisticsTime ||
        (o.orderStatus === "DELIVERED" || o.orderStatus === "COMPLETED"
          ? "已发货"
          : "待发货"),
    },
    {
      title: "订单完成",
      desc:
        o.completeTime ||
        (o.orderStatus === "COMPLETED" ? "交易完成" : "等待收货确认"),
    },
  ];
}

/**
 * 根据订单状态计算当前履约进度索引（0~4，表示已完成步骤数）。
 *
 * @param {string|null|undefined} orderStatus 订单状态编码
 * @returns {number} 已完成步骤计数
 */
export function resolveOrderStepIndex(orderStatus) {
  if (!orderStatus || orderStatus === "UNPAID") return 1;
  if (orderStatus === "PAID" || orderStatus === "UNDELIVERED") return 2;
  if (orderStatus === "DELIVERED") return 3;
  if (orderStatus === "COMPLETED") return 4;
  return 1;
}

/**
 * 计算履约步骤节点是否已完成及对应样式类名。
 * 已取消订单仅保留第 0 步（买家下单）为已完成，其余标记为 is-cancelled。
 *
 * @param {string|null|undefined} orderStatus 订单状态编码
 * @param {number} stepIdx 步骤下标（0~3）
 * @returns {{ finished: boolean, stateClass: "is-done" | "is-active" | "is-pending" | "is-cancelled" }} 步骤状态
 */
export function resolveOrderStepState(orderStatus, stepIdx) {
  if (orderStatus === "CANCELLED") {
    return {
      finished: stepIdx === 0,
      stateClass: stepIdx === 0 ? "is-done" : "is-cancelled",
    };
  }
  const current = resolveOrderStepIndex(orderStatus);
  if (stepIdx < current) {
    return { finished: true, stateClass: "is-done" };
  }
  if (stepIdx === current) {
    return { finished: false, stateClass: "is-active" };
  }
  return { finished: false, stateClass: "is-pending" };
}

/**
 * 映射订单流转日志操作人角色标签类型。
 *
 * @param {string|null|undefined} type 操作人类型（MEMBER/STORE/MANAGER/SYSTEM）
 * @returns {string} Element Plus Tag 类型
 */
export function getOperatorTagType(type) {
  return (type && OPERATOR_TAG_MAP[type]) || "primary";
}

/**
 * 格式化订单流转日志操作人角色名称。
 *
 * @param {string|null|undefined} type 操作人类型
 * @returns {string} 操作人中文角色名
 */
export function formatOperatorType(type) {
  return (type && OPERATOR_LABEL_MAP[type]) || type || "系统";
}

/**
 * 汇总订单商品明细总件数。
 *
 * @param {Array<{ num?: number|string }>|null|undefined} orderItems 订单商品明细列表
 * @returns {number} 商品总件数
 */
export function calcOrderItemsTotalNum(orderItems) {
  if (!Array.isArray(orderItems) || orderItems.length === 0) return 0;
  return orderItems.reduce((acc, cur) => acc + (Number(cur?.num) || 0), 0);
}

/**
 * 按 promotionId 聚合订单优惠明细（不修改入参对象，并避免浮点尾差）。
 * 替代商家端旧实现中在存在 >=3 种不同优惠时会触发栈溢出的递归逻辑。
 *
 * @param {Array<Record<string, any>>|null|undefined} discountPriceDetail 原始优惠明细数组
 * @returns {Array<Record<string, any>>} 按 promotionId 合并后的优惠明细数组
 */
export function mergePromotionDiscounts(discountPriceDetail) {
  if (!Array.isArray(discountPriceDetail) || discountPriceDetail.length === 0) {
    return [];
  }
  /** @type {Map<string, Record<string, any>>} */
  const grouped = new Map();
  discountPriceDetail.forEach((item, index) => {
    if (!item || typeof item !== "object") return;
    const key =
      item.promotionId != null && item.promotionId !== ""
        ? `id:${String(item.promotionId)}`
        : `idx:${index}`;
    const amount = Number(item.discountPrice) || 0;
    const existing = grouped.get(key);
    if (existing) {
      existing.discountPrice = Number(
        (Number(existing.discountPrice) + amount).toFixed(2)
      );
    } else {
      grouped.set(key, {
        ...item,
        discountPrice: Number(amount.toFixed(2)),
      });
    }
  });
  return Array.from(grouped.values());
}

/**
 * 提取订单明细行的唯一标识（优先 id，依次回退 orderItemId / sn）。
 *
 * @param {Record<string, any>|null|undefined} item 订单商品行
 * @returns {string|number|undefined} 订单项标识
 */
export function getOrderItemIdentity(item) {
  if (!item) return undefined;
  return item.id || item.orderItemId || item.sn;
}

/**
 * 判断包裹明细项是否对应指定的订单商品行（兼容多字段主键/子单号匹配）。
 *
 * @param {Record<string, any>|null|undefined} orderItem 订单商品行
 * @param {Record<string, any>|null|undefined} pkgItem 包裹内商品明细行
 * @returns {boolean} 是否匹配
 */
export function isPackageItemMatch(orderItem, pkgItem) {
  if (!orderItem || !pkgItem) return false;
  const orderKeys = [
    getOrderItemIdentity(orderItem),
    orderItem.sn,
    orderItem.id,
    orderItem.orderItemId,
  ]
    .filter(Boolean)
    .map(String);
  const pkgKeys = [
    pkgItem.orderItemSn,
    pkgItem.orderItemId,
    pkgItem.orderItemsId,
    pkgItem.id,
    pkgItem.sn,
  ]
    .filter(Boolean)
    .map(String);
  return pkgKeys.some((key) => orderKeys.includes(key));
}

/**
 * 计算订单商品行已发货数量。
 * 优先读取后端返回的 item.deliverNumber；若缺失则从包裹明细中累加。
 *
 * @param {Record<string, any>|null|undefined} orderItem 订单商品行
 * @param {Array<Record<string, any>>|null|undefined} orderPackages 订单包裹列表
 * @returns {number} 已发货数量
 */
export function calcShippedPackageNum(orderItem, orderPackages) {
  if (
    orderItem != null &&
    orderItem.deliverNumber != null &&
    orderItem.deliverNumber !== ""
  ) {
    const direct = Number(orderItem.deliverNumber);
    if (Number.isFinite(direct)) return direct;
  }
  const orderItemId = getOrderItemIdentity(orderItem);
  if (!orderItemId || !Array.isArray(orderPackages) || !orderPackages.length) {
    return 0;
  }
  let total = 0;
  orderPackages.forEach((pkg) => {
    (pkg?.orderPackageItemList || []).forEach((/** @type {any} */ pkgItem) => {
      if (isPackageItemMatch(orderItem, pkgItem)) {
        total += Number(pkgItem.deliverNumber ?? pkgItem.num ?? 0);
      }
    });
  });
  return total;
}

/**
 * 计算订单商品行剩余待发数量（最小为 0）。
 * 优先读取后端返回的 item.remainDeliverNumber；否则按购买数减去已发数计算。
 *
 * @param {Record<string, any>|null|undefined} orderItem 订单商品行
 * @param {Array<Record<string, any>>|null|undefined} orderPackages 订单包裹列表
 * @returns {number} 剩余待发数量
 */
export function calcRemainingDeliveryNum(orderItem, orderPackages) {
  if (
    orderItem != null &&
    orderItem.remainDeliverNumber != null &&
    orderItem.remainDeliverNumber !== ""
  ) {
    const remain = Number(orderItem.remainDeliverNumber);
    if (Number.isFinite(remain)) return Math.max(remain, 0);
  }
  const total = Number(orderItem?.num) || 0;
  return Math.max(total - calcShippedPackageNum(orderItem, orderPackages), 0);
}

/**
 * 查找包裹商品缩略图（优先自身 thumbnail，否则从订单商品明细反查）。
 *
 * @param {Record<string, any>|null|undefined} pkgItem 包裹商品项
 * @param {Array<Record<string, any>>|null|undefined} orderItems 订单商品列表
 * @returns {string} 图片地址
 */
export function getPackageItemThumb(pkgItem, orderItems) {
  if (pkgItem && pkgItem.thumbnail) {
    return pkgItem.thumbnail;
  }
  const match = (orderItems || []).find((row) =>
    isPackageItemMatch(row, pkgItem)
  );
  return match?.image || match?.goodsImage || "";
}

/**
 * 查找包裹商品对应的规格展示串（"颜色: 黑色  |  尺码: L"）。
 *
 * @param {Record<string, any>|null|undefined} pkgItem 包裹商品项
 * @param {Array<Record<string, any>>|null|undefined} orderItems 订单商品列表
 * @returns {string} 规格展示文本
 */
export function getPackageItemSpecsText(pkgItem, orderItems) {
  const match = (orderItems || []).find((row) =>
    isPackageItemMatch(row, pkgItem)
  );
  if (!match || !match.specs) return "";
  const specsObj = parseOrderItemSpecs(match.specs, { stripImages: true });
  return Object.entries(specsObj)
    .map(([k, v]) => `${k}: ${v}`)
    .join("  |  ");
}

/**
 * 判断包裹是否已返回物流轨迹节点。
 *
 * @param {Record<string, any>|null|undefined} pkg 订单包裹对象
 * @returns {boolean} 是否存在轨迹
 */
export function hasPackageTraces(pkg) {
  return Boolean(
    pkg &&
      pkg.traces &&
      Array.isArray(pkg.traces.traces) &&
      pkg.traces.traces.length > 0
  );
}

/**
 * 获取包裹最新一条物流轨迹记录（无轨迹时返回空对象）。
 *
 * @param {Record<string, any>|null|undefined} pkg 订单包裹对象
 * @returns {Record<string, any>} 最新物流轨迹对象
 */
export function getLatestPackageTrace(pkg) {
  if (!hasPackageTraces(pkg)) return {};
  return pkg?.traces?.traces?.[0] || {};
}

/**
 * 构建商家端订单发货接口请求体（支持整单 WHOLE / 拆单 SPLIT / 无需配送 NO_DELIVERY）。
 *
 * @param {{
 *   fulfillmentMode?: string,
 *   logisticsId?: string|number,
 *   logisticsNo?: string,
 *   deliveryRemark?: string,
 *   selectedOrderItemIds?: Array<string|number>,
 *   deliveryNumMap?: Record<string, number|string>
 * }} form 发货表单状态
 * @returns {Record<string, any>} 发货接口请求体
 */
export function buildOrderFulfillPayload(form) {
  const f = form || {};
  const mode = f.fulfillmentMode || "WHOLE";
  /** @type {Record<string, any>} */
  const payload = { fulfillmentMode: mode };
  if (mode === "WHOLE" || mode === "SPLIT") {
    payload.logisticsId = f.logisticsId;
    payload.logisticsNo = f.logisticsNo;
  }
  if (mode === "NO_DELIVERY") {
    const remark = (f.deliveryRemark || "").trim();
    if (remark) payload.deliveryRemark = remark;
  }
  if (mode === "SPLIT") {
    const selectedIds = Array.isArray(f.selectedOrderItemIds)
      ? f.selectedOrderItemIds
      : [];
    const numMap = f.deliveryNumMap || {};
    payload.items = selectedIds
      .map((orderItemId) => ({
        orderItemId,
        deliveryNum: Number(numMap[String(orderItemId)]),
      }))
      .filter(
        (item) =>
          item.orderItemId != null &&
          item.orderItemId !== "" &&
          Number.isFinite(item.deliveryNum) &&
          item.deliveryNum > 0
      );
  }
  return payload;
}

/**
 * 生成发货单打印预览用的矢量条形码条纹坐标与总宽度。
 *
 * @returns {{ bars: Array<{ x: number, width: number }>, totalWidth: number }} 条码 SVG 数据
 */
export function generateOrderBarcodeBars() {
  /** @type {Array<{ x: number, width: number }>} */
  const bars = [];
  let currentX = 0;
  for (let i = 0; i < BARCODE_WIDTHS.length; i++) {
    const w = BARCODE_WIDTHS[i];
    if (i % 2 === 0) {
      bars.push({ x: currentX, width: w });
    }
    currentX += w;
  }
  return { bars, totalWidth: currentX };
}
