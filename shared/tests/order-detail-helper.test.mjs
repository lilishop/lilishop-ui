/**
 * @lilishop/shared 订单详情纯函数（orderDetail.js）回归测试
 * 覆盖价格/规格解析、优惠明细聚合防无限递归、拆单包裹匹配与待发数量计算、履约进度状态与发货请求体构建。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

import { describe, expect, it } from "vitest";
import {
  buildOrderFulfillPayload,
  buildOrderSteps,
  calcOrderItemsTotalNum,
  calcRemainingDeliveryNum,
  calcShippedPackageNum,
  formatAppointmentSlot,
  formatConsigneeAddress,
  formatOperatorType,
  formatOrderPromotionText,
  generateOrderBarcodeBars,
  getLatestPackageTrace,
  getOperatorTagType,
  getOrderStatusTagType,
  getPackageItemSpecsText,
  getPackageItemThumb,
  hasPackageTraces,
  isGiftOrderItem,
  isPackageItemMatch,
  maskMobilePhone,
  mergePromotionDiscounts,
  parseAppointmentFormGroups,
  parseOrderItemSpecs,
  parsePriceDetail,
  resolveOrderStepIndex,
  resolveOrderStepState,
} from "../utils/orderDetail.js";

describe("订单价格、规格、促销与基础展示工具", () => {
  it("parsePriceDetail 兼容对象、JSON 字符串与非法输入", () => {
    expect(parsePriceDetail('{"goodsPrice":199.5,"flowPrice":180}')).toEqual({
      goodsPrice: 199.5,
      flowPrice: 180,
    });
    expect(parsePriceDetail({ goodsPrice: 88 })).toEqual({ goodsPrice: 88 });
    expect(parsePriceDetail("{broken json")).toEqual({});
    expect(parsePriceDetail("[1,2]")).toEqual({});
    expect(parsePriceDetail(null)).toEqual({});
  });

  it("parseOrderItemSpecs 默认剔除 images 且不修改原对象", () => {
    const raw = { 颜色: "星空灰", 尺码: "L", images: ["a.png"] };
    expect(parseOrderItemSpecs(raw)).toEqual({ 颜色: "星空灰", 尺码: "L" });
    expect(raw.images).toEqual(["a.png"]);
    expect(parseOrderItemSpecs('{"容量":"256G","images":"x"}')).toEqual({
      容量: "256G",
    });
    expect(
      parseOrderItemSpecs('{"容量":"256G","images":"x"}', {
        stripImages: false,
      })
    ).toEqual({ 容量: "256G", images: "x" });
    expect(parseOrderItemSpecs("invalid")).toEqual({});
  });

  it("formatOrderPromotionText 与 isGiftOrderItem 正确识别多活动组合与赠品", () => {
    expect(isGiftOrderItem({ promotionType: "GIFT" })).toBe(true);
    expect(isGiftOrderItem({ promotionType: "SECKILL" })).toBe(false);
    expect(formatOrderPromotionText({ promotionType: "SECKILL,COUPON" })).toBe(
      "秒杀 优惠券"
    );
    expect(
      formatOrderPromotionText({ promotionType: "GIFT,FULL_DISCOUNT" })
    ).toBe("满赠赠品 满减");
    expect(formatOrderPromotionText({ promotionType: "" })).toBe("未参与");
    expect(formatOrderPromotionText(null)).toBe("未参与");
  });

  it("maskMobilePhone、formatConsigneeAddress 与预约解析边界正确", () => {
    expect(maskMobilePhone("13800138000", false)).toBe("13800138000");
    expect(maskMobilePhone("13800138000", true)).toBe("138****8000");
    expect(maskMobilePhone("", true)).toBe("-");

    expect(formatConsigneeAddress("北京市,市辖区,朝阳区", "望京SOHO")).toBe(
      "北京市 市辖区 朝阳区 望京SOHO"
    );
    expect(formatConsigneeAddress("", "")).toBe("-");

    expect(
      formatAppointmentSlot({
        slotDate: "2026-12-08T00:00:00",
        slotStartTime: "09:00",
        slotEndTime: "11:00",
      })
    ).toBe("2026-12-08 09:00-11:00");
    expect(formatAppointmentSlot({})).toBe("");

    const groups = parseAppointmentFormGroups(
      JSON.stringify({
        fields: [
          { fieldKey: "carNo", fieldLabel: "车牌号" },
          { fieldKey: "emptyField", fieldLabel: "空项" },
        ],
        answers: [{ carNo: "京A88888", emptyField: "" }, { emptyField: null }],
      })
    );
    expect(groups).toEqual([
      [{ fieldKey: "carNo", fieldLabel: "车牌号", value: "京A88888" }],
    ]);
  });
});

describe("优惠明细聚合（回归修复 >=3 种不同促销递归栈溢出）", () => {
  it("支持 3 种以上不同促销及重复促销 ID 聚合，不修改入参且保留两位小数", () => {
    const raw = [
      { promotionId: "p1", promotionName: "满减", discountPrice: 10.1 },
      { promotionId: "p2", promotionName: "店铺券", discountPrice: 5.25 },
      { promotionId: "p3", promotionName: "平台券", discountPrice: 3.0 },
      { promotionId: "p1", promotionName: "满减", discountPrice: 4.2 },
      { promotionId: "p4", promotionName: "会员折扣", discountPrice: 2.15 },
    ];
    const merged = mergePromotionDiscounts(raw);
    expect(merged).toEqual([
      { promotionId: "p1", promotionName: "满减", discountPrice: 14.3 },
      { promotionId: "p2", promotionName: "店铺券", discountPrice: 5.25 },
      { promotionId: "p3", promotionName: "平台券", discountPrice: 3 },
      { promotionId: "p4", promotionName: "会员折扣", discountPrice: 2.15 },
    ]);
    // 原数组首项不被原地修改
    expect(raw[0].discountPrice).toBe(10.1);
  });
});

describe("履约进度、拆单包裹匹配与发货请求构建", () => {
  it("履约步骤与取消态状态映射准确", () => {
    expect(getOrderStatusTagType("UNPAID")).toBe("warning");
    expect(getOrderStatusTagType("COMPLETED")).toBe("success");
    expect(getOperatorTagType("MANAGER")).toBe("danger");
    expect(formatOperatorType("MANAGER")).toBe("平台管理员");

    expect(resolveOrderStepIndex("UNPAID")).toBe(1);
    expect(resolveOrderStepIndex("UNDELIVERED")).toBe(2);
    expect(resolveOrderStepIndex("DELIVERED")).toBe(3);
    expect(resolveOrderStepIndex("COMPLETED")).toBe(4);

    expect(resolveOrderStepState("UNDELIVERED", 1)).toEqual({
      finished: true,
      stateClass: "is-done",
    });
    expect(resolveOrderStepState("UNDELIVERED", 2)).toEqual({
      finished: false,
      stateClass: "is-active",
    });
    expect(resolveOrderStepState("CANCELLED", 0)).toEqual({
      finished: true,
      stateClass: "is-done",
    });
    expect(resolveOrderStepState("CANCELLED", 1)).toEqual({
      finished: false,
      stateClass: "is-cancelled",
    });

    const steps = buildOrderSteps({
      createTime: "2026-12-06 01:00:00",
      payStatus: "PAID",
      orderStatus: "UNDELIVERED",
    });
    expect(steps).toHaveLength(4);
    expect(steps[1].desc).toBe("已付款");
    expect(steps[2].desc).toBe("待发货");

    expect(calcOrderItemsTotalNum([{ num: 2 }, { num: "3" }, {}])).toBe(5);
    const barcode = generateOrderBarcodeBars();
    expect(barcode.bars.length).toBeGreaterThan(10);
    expect(barcode.totalWidth).toBeGreaterThan(50);
  });

  it("拆单包裹匹配、已发/待发数量、缩略图、规格与轨迹读取准确", () => {
    const orderItems = [
      {
        id: "oi-1",
        sn: "OISN-1",
        num: 5,
        image: "https://cdn.example/1.jpg",
        specs: '{"颜色":"黑","尺码":"M","images":"skip"}',
      },
      {
        id: "oi-2",
        sn: "OISN-2",
        num: 2,
        deliverNumber: 2,
        remainDeliverNumber: 0,
      },
    ];
    const packages = [
      {
        orderPackageItemList: [{ orderItemSn: "OISN-1", deliverNumber: 2 }],
        traces: {
          traces: [{ AcceptTime: "2026-12-06 09:00", AcceptStation: "已签收" }],
        },
      },
      {
        orderPackageItemList: [{ orderItemId: "oi-1", num: 1 }],
      },
    ];

    expect(isPackageItemMatch(orderItems[0], { orderItemSn: "OISN-1" })).toBe(
      true
    );
    expect(calcShippedPackageNum(orderItems[0], packages)).toBe(3);
    expect(calcRemainingDeliveryNum(orderItems[0], packages)).toBe(2);
    expect(calcRemainingDeliveryNum(orderItems[1], packages)).toBe(0);

    expect(
      getPackageItemThumb({ orderItemSn: "OISN-1" }, orderItems)
    ).toBe("https://cdn.example/1.jpg");
    expect(
      getPackageItemSpecsText({ orderItemSn: "OISN-1" }, orderItems)
    ).toBe("颜色: 黑  |  尺码: M");

    expect(hasPackageTraces(packages[0])).toBe(true);
    expect(getLatestPackageTrace(packages[0]).AcceptStation).toBe("已签收");
    expect(hasPackageTraces(packages[1])).toBe(false);
    expect(getLatestPackageTrace(packages[1])).toEqual({});
  });

  it("buildOrderFulfillPayload 按整单/拆单/无需配送三种模式输出准确契约", () => {
    expect(
      buildOrderFulfillPayload({
        fulfillmentMode: "WHOLE",
        logisticsId: "SF",
        logisticsNo: "SF123456",
        deliveryRemark: "ignored",
      })
    ).toEqual({
      fulfillmentMode: "WHOLE",
      logisticsId: "SF",
      logisticsNo: "SF123456",
    });

    expect(
      buildOrderFulfillPayload({
        fulfillmentMode: "NO_DELIVERY",
        logisticsId: "SF",
        deliveryRemark: "  同城专人送达  ",
      })
    ).toEqual({
      fulfillmentMode: "NO_DELIVERY",
      deliveryRemark: "同城专人送达",
    });

    expect(
      buildOrderFulfillPayload({
        fulfillmentMode: "SPLIT",
        logisticsId: "ZTO",
        logisticsNo: "ZTO999",
        selectedOrderItemIds: ["oi-1", "oi-2"],
        deliveryNumMap: { "oi-1": 2, "oi-2": 0 },
      })
    ).toEqual({
      fulfillmentMode: "SPLIT",
      logisticsId: "ZTO",
      logisticsNo: "ZTO999",
      items: [{ orderItemId: "oi-1", deliveryNum: 2 }],
    });
  });
});
