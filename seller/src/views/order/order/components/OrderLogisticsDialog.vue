<!--
  商家端订单「查询物流」弹窗组件
  兼容多包裹拆单轨迹列表与单包裹传统轨迹数据结构。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-dialog
    :model-value="modelValue"
    title="查询物流"
    width="40%"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <div class="layui-layer-wrap">
      <dl>
        <dt>订单号：</dt>
        <dd>
          <div class="text-box">{{ sn }}</div>
        </dd>
      </dl>
    </div>

    <template v-if="packageTraceList.length > 0">
      <div v-for="(packageItem, packageIndex) in packageTraceList" :key="packageIndex">
        <div class="layui-layer-wrap">
          <template v-if="isNoDeliveryPackage(packageItem)">
            <dl>
              <dt>配送方式：</dt>
              <dd><div class="text-box">无需配送</div></dd>
            </dl>
            <dl v-if="packageItem.logisticsTime">
              <dt>发货时间：</dt>
              <dd><div class="text-box">{{ packageItem.logisticsTime }}</div></dd>
            </dl>
            <dl v-if="packageItem.deliveryRemark">
              <dt>配送说明：</dt>
              <dd><div class="text-box">{{ packageItem.deliveryRemark }}</div></dd>
            </dl>
          </template>
          <template v-else>
            <dl>
              <dt>物流公司：</dt>
              <dd><div class="text-box">{{ packageItem.logisticsName }}</div></dd>
            </dl>
            <dl>
              <dt>快递单号：</dt>
              <dd><div class="text-box">{{ packageItem.logisticsNo }}</div></dd>
            </dl>
          </template>
          <div class="div-express-log">
            <ul class="express-log express-log-name">
              <li v-for="(item, index) in packageItem.orderPackageItemList" :key="index">
                <span class="time" style="width: 50%;"><span>商品名称：</span><span>{{ item.goodsName }}</span></span>
                <span class="time" style="width: 30%;"><span>发货时间：</span><span>{{ item.logisticsTime }}</span></span>
                <span class="time" style="width: 20%;"><span>发货数量：</span><span>{{ item.deliverNumber }}</span></span>
              </li>
            </ul>
          </div>
          <div v-if="!isNoDeliveryPackage(packageItem)" class="div-express-log">
            <ul v-if="packageItem.traces && packageItem.traces.traces" class="express-log">
              <li v-for="(item, index) in packageItem.traces.traces" :key="index">
                <span class="time">{{ item.AcceptTime || item.acceptTime }}</span>
                <span class="detail">{{ item.AcceptStation || item.remark }}</span>
              </li>
            </ul>
            <ul v-else class="express-log"><li>暂无物流信息</li></ul>
          </div>
        </div>
      </div>
    </template>

    <div v-if="packageTraceList.length === 0 && logisticsInfo">
      <div class="layui-layer-wrap">
        <dl>
          <dt>物流公司：</dt>
          <dd><div class="text-box">{{ logisticsInfo.shipper }}</div></dd>
        </dl>
        <dl>
          <dt>快递单号：</dt>
          <dd><div class="text-box">{{ logisticsInfo.logisticCode }}</div></dd>
        </dl>
        <div class="div-express-log">
          <ul v-if="logisticsInfo && logisticsInfo.traces" class="express-log">
            <li v-for="(item, index) in logisticsInfo.traces" :key="index">
              <span class="time">{{ item.AcceptTime }}</span>
              <span class="detail">{{ item.AcceptStation }}</span>
            </li>
          </ul>
          <ul v-else class="express-log"><li>暂无物流信息</li></ul>
        </div>
      </div>
    </div>

    <template #footer>
      <el-button @click="$emit('update:modelValue', false)">取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { isNoDeliveryPackage } from "@/utils/orderFulfill";

defineOptions({ name: "SellerOrderLogisticsDialog" });

defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  sn: {
    type: String,
    default: "",
  },
  packageTraceList: {
    type: Array,
    default: () => [],
  },
  logisticsInfo: {
    type: Object,
    default: () => ({}),
  },
});

defineEmits(["update:modelValue"]);
</script>
