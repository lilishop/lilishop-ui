<!--
  商家端订单「打印发货单」弹窗组件
  负责收件人信息脱敏切换、商品规格明细预览与浏览器发货单打印。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-dialog
    :model-value="modelValue"
    width="530px"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <template #header>
      <div style="line-height: 26px; height: 26px;">
        <span style="float: left;">打印发货单</span>
        <el-button
          size="small"
          style="margin-right: 35px; float: right; padding-bottom: 2px;"
          @click="toggleMask"
        >
          {{ printHiddenFlag ? "显示" : "隐藏" }}敏感信息
        </el-button>
      </div>
    </template>

    <div style="max-height: 500px; overflow-y: auto; overflow-x: hidden;">
      <div id="printInfo">
        <el-row v-if="orderInfo.order?.remark">
          <el-col :span="24">
            <p class="lineH30 f14">备注：{{ orderInfo.order.remark }}</p>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <p class="lineH30 f14">收件人：{{ orderInfo.order?.consigneeName }}</p>
          </el-col>
          <el-col v-if="orderInfo.order?.consigneeMobile" :span="12">
            <p class="lineH30 f14">
              手机号：{{ maskMobilePhone(orderInfo.order.consigneeMobile, printHiddenFlag) }}
            </p>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <p class="lineH30 f14">
              收货地址：{{ orderInfo.order?.consigneeAddressPath }}{{ orderInfo.order?.consigneeDetail }}
            </p>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <p class="printgoodtitle">商品信息</p>
            <div class="printgoodinfo">
              <div v-for="(item, index) in orderInfo.orderItems || []" :key="index" class="printgooditem">
                <div class="printgoodname">
                  <p>{{ item.goodsName }}</p>
                  <div class="printgoodguid">
                    <span v-for="(itemchild, keychild) in parseOrderItemSpecs(item.specs)" :key="keychild">
                      <span class="printgoodguiditem">{{ keychild }} : {{ itemchild }}</span>
                    </span>
                  </div>
                </div>
                <span class="printgoodnumber">数量：{{ item.num }}</span>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <template #footer>
      <el-button @click="$emit('update:modelValue', false)">关闭</el-button>
      <el-button type="primary" @click="handlePrintInvoice">打印发货单</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from "vue";
import { maskMobilePhone, parseOrderItemSpecs } from "@lilishop/shared/utils/orderDetail";
import { printElement } from "@/utils/print";

defineOptions({ name: "SellerOrderPrintDialog" });

defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  orderInfo: {
    type: Object,
    default: () => ({ order: {}, orderItems: [] }),
  },
});

defineEmits(["update:modelValue"]);

const printHiddenFlag = ref(false);

function toggleMask() {
  printHiddenFlag.value = !printHiddenFlag.value;
}

function handlePrintInvoice() {
  printElement("printInfo", "发货单");
}
</script>
