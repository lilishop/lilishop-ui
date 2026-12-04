<template>
  <div class="wrapper">
    <div class="shop">
      <h3>订单详情</h3>
      <div class="shop-item">
        <div class="label-item">
          <span>订单来源</span>
          <span>{{ $filters.clientTypeWay(res.clientType) }}</span>
        </div>
        <div class="label-item">
          <span>订单状态</span>
          <span>{{ orderStatusList[res.orderStatus] }}</span>
        </div>
        <div class="label-item">
          <span>付款状态</span>
          <span>{{
            res.payStatus == "UNPAID"
              ? "未付款"
              : res.payStatus == "PAID"
              ? "已付款"
              : ""
          }}</span>
        </div>
        <div class="label-item">
          <span>支付时间</span>
          <span>{{ res.paymentTime || "暂无" }}</span>
        </div>
        <div class="label-item">
          <span>支付方式</span>
          <span
            >{{ res.paymentMethod == "ONLINE" ? "在线支付" : ""
            }}{{
              res.paymentMethod == "ALIPAY"
                ? "支付宝"
                : res.paymentMethod == "BANK_TRANSFER"
                ? "银行卡"
                : "" || "暂无"
            }}</span
          >
        </div>
      </div>
      <div class="shop-item">
        <div class="label-item">
          <span>用户名</span>
          <span>{{ res.memberName }}</span>
        </div>
        <div class="label-item">
          <span>店铺名称</span>
          <span>{{ res.storeName }}</span>
        </div>
        <div class="label-item">
          <span>创建时间</span>
          <span>{{ res.createTime }}</span>
        </div>
      </div>
      <h3>商品详情</h3>
      <div class="shop-item">
        <component
          :is="item.goodsId ? 'a' : 'button'"
          v-for="(item, index) in res.orderItems"
          :key="index"
          :type="item.goodsId ? undefined : 'button'"
          :href="item.goodsId ? goodsEditHref(item.goodsId) : undefined"
          class="goods-item"
          @click="handleGoodsLinkClick($event, item.goodsId)"
        >
          <div class="goods-img">
            <img
              class="img"
              :src="item.image"
              width="100"
              height="100"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </div>
          <div class="goods-title">
            <div class="goods-name">{{ item.name }}</div>
            <div class="goods-num">{{ "x" + item.num }}</div>
            <div class="goods-price">{{ $filters.unitPrice(res.flowPrice, "￥") }}</div>
          </div>
        </component>
      </div>
      <div class="count-price">
        <div class="label-item">
          <span>总价格</span>
          <span class="flowPrice" :style="{ color: $mainColor }">
            {{ $filters.unitPrice(res.flowPrice, "￥") }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { customRouterPush } from "@/utils/filters";

defineProps(["res"]);

const router = useRouter();

const orderStatusList = ref({
  // 订单状态
  UNDELIVERED: "待发货",
  UNPAID: "未付款",
  PAID: "已付款",
  DELIVERED: "已发货",
  CANCELLED: "已关闭",
  COMPLETED: "已完成",
  TAKE: "已完成",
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
  padding: 10px 0;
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
    width: 70px;
    color: #999;
  }
  > span:nth-child(2) {
    font-variant-numeric: tabular-nums;
  }
}
</style>
