<template>
  <div class="wrapper">
    <div class="shop">
      <h3>售后详情</h3>
      <div class="shop-item">
        <div class="label-item">
          <span>售后类型</span>
          <span>{{serviceTypeList[res.serviceType]}}</span>
        </div>
        <div class="label-item">
          <span>售后单状态</span>
          <span>{{serviceStatusList[res.serviceStatus]}}</span>
        </div>

        <div class="label-item">
          <span>退款时间</span>
          <span>{{
            res.refundTime
              ? $filters.unixToDate(new Date(res.refundTime).getTime() / 1000)
              : "暂无"
          }}</span>
        </div>
        <div class="label-item">
          <span>申请退款金额</span>
          <span :style="{ color: $mainColor }">
            {{ $filters.unitPrice(res.applyRefundPrice, "￥") }}</span>
        </div>
        <div class="label-item">
          <span>商家备注</span>
          <span>{{res.auditRemark || '暂无'}}</span>
        </div>
        <div class="label-item">
          <span>申请原因</span>
          <span>{{res.reason || '暂无'}}</span>
        </div>

      </div>
      <div class="shop-item">
        <div class="label-item">
          <span>用户名</span>
          <span>{{res.memberName}}</span>
        </div>
        <div class="label-item">
          <span>店铺名称</span>
          <span>{{res.storeName}}</span>
        </div>
        <div class="label-item">
          <span>创建时间</span>
          <span>{{res.createTime}}</span>
        </div>
      </div>
      <h3>商品详情</h3>
      <div class="shop-item">

        <component
          :is="res.goodsId ? 'a' : 'button'"
          :type="res.goodsId ? undefined : 'button'"
          :href="res.goodsId ? goodsEditHref(res.goodsId) : undefined"
          class="goods-item"
          @click="handleGoodsLinkClick($event, res.goodsId)"
        >
          <div class="goods-img">
            <img
              class="img"
              :src="res.goodsImage"
              width="100"
              height="100"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </div>
          <div class="goods-title">
            <div class="goods-name">{{ res.goodsName }}</div>
            <div class="goods-num">{{ "x" + res.num }}</div>
            <div class="goods-price">{{ $filters.unitPrice(res.flowPrice, "￥") }}</div>
          </div>
        </component>
      </div>
      <div class="count-price">
        <div class="label-item">
          <span>实际退款金额</span>
          <span class="flowPrice">{{ $filters.unitPrice(res.flowPrice, "￥") }}</span>
        </div>
      </div>
    </div>

  </div>
</template>
<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { customRouterPush } from "@/utils/filters";

defineProps(["res"]);

const router = useRouter();

// 售后类型
const serviceTypeList = reactive({
  CANCEL: "取消",
  RETURN_GOODS: "退货",
  EXCHANGE_GOODS: "换货",
  RETURN_MONEY: "退款",
});
const serviceStatusList = reactive({
  APPLY: "申请售后",
  PASS: "通过售后",
  REFUSE: "拒绝售后",
  BUYER_RETURN: "买家退货，待卖家收货",
  SELLER_RE_DELIVERY: "商家换货/补发",
  SELLER_CONFIRM: "卖家确认收货",
  SELLER_TERMINATION: "卖家终止售后",
  BUYER_CONFIRM: "买家确认收货",
  BUYER_CANCEL: "买家取消售后",
  WAIT_REFUND: "等待平台退款",
  COMPLETE: "完成售后",
});

/**
 * 解析商品编辑页链接地址，支持新标签页打开与右键复制
 * @param {string|number} goodsId 商品ID
 * @returns {string} 解析后的路由 href
 */
function goodsEditHref(goodsId) {
  return router.resolve({
    name: "goods-operation-edit",
    query: { id: goodsId },
  }).href;
}

/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {string|number} goodsId 商品ID
 */
function handleGoodsLinkClick(event, goodsId) {
  if (goodsId && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) {
    return;
  }
  if (goodsId) {
    event.preventDefault();
  }
  handleClickGoods(goodsId);
}

function handleClickGoods(goodsId) {
  if (!goodsId) {
    Message.warning("商品信息不存在");
    return;
  }
  customRouterPush({
    name: "goods-operation-edit",
    query: { id: goodsId },
  });
}
</script>
<style lang="scss" scoped>
.shop {
  padding: 5px 0;
  background: #fff;
}
.shop-item {
  display: flex;
  flex-wrap: wrap;
}
h3 {
  margin: 20px 16px;
  font-size: 18px;
}
.goods-price {
  font-size: 18px;
  color: red;
  font-variant-numeric: tabular-nums;
}
.goods-num {
  font-variant-numeric: tabular-nums;
}
.goods-item {
  display: flex;
  width: 100%;
  margin: 16px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  text-decoration: none;
  font: inherit;
  cursor: pointer;

  &:hover .goods-name {
    color: #409eff;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 4px;
    border-radius: 6px;
  }
}
.count-price {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
.flowPrice {
  font-size: 24px;
  color: red;
  font-variant-numeric: tabular-nums;
}
.goods-title {
  margin: 0 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-weight: bold;
}
.img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 10px;
}
.label-item {
  margin: 10px 0;
  width: 33%;
  padding: 8px;
  align-items: center;
  font-weight: bold;
  display: flex;
  > span:nth-child(1) {
    width: 90px;
    color: #999;
  }
  > span:nth-child(2) {
    text-align: left;
    white-space: normal;
    overflow-wrap: break-word;
    font-variant-numeric: tabular-nums;
  }
}
</style>
