<!--
  商家端订单「发货」弹窗组件
  支持整单发货（WHOLE）、拆单发货（SPLIT）与无需配送（NO_DELIVERY）三种模式，
  内置剩余待发数计算、多选勾连、表单校验与已有包裹概览。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-dialog v-model="visible" title="订单发货" width="1200px" append-to-body>
    <div v-if="showFulfillModeSelector" class="fulfill-mode-selector">
      <el-radio-group v-model="fulfillForm.fulfillmentMode">
        <el-radio v-if="allowOperation.fulfillWhole" label="WHOLE">整单发货</el-radio>
        <el-radio v-if="allowOperation.fulfillSplit" label="SPLIT">拆单发货</el-radio>
        <el-radio v-if="allowOperation.fulfillNoDelivery" label="NO_DELIVERY">无需配送</el-radio>
      </el-radio-group>
    </div>
    <div v-else-if="fulfillForm.fulfillmentMode === 'SPLIT'" class="fulfill-mode-tip">继续拆单发货</div>

    <el-form ref="fulfillFormRef" :model="fulfillForm" label-width="100px" :rules="fulfillRules">
      <template v-if="fulfillForm.fulfillmentMode !== 'NO_DELIVERY'">
        <el-form-item label="物流公司" prop="logisticsId">
          <el-select v-model="fulfillForm.logisticsId" placeholder="请选择物流公司" filterable style="width: 260px">
            <el-option
              v-for="item in checkedLogistics"
              :key="getLogisticsId(item)"
              :label="getLogisticsName(item)"
              :value="getLogisticsId(item)"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号" prop="logisticsNo">
          <el-input v-model="fulfillForm.logisticsNo" placeholder="请输入物流单号" style="width: 260px" />
        </el-form-item>
      </template>

      <el-form-item
        v-if="fulfillForm.fulfillmentMode === 'NO_DELIVERY'"
        label="配送说明"
        prop="deliveryRemark"
      >
        <el-input
          v-model="fulfillForm.deliveryRemark"
          type="textarea"
          :rows="3"
          maxlength="500"
          show-word-limit
          placeholder="选填，如：商家自行配送，预计今日送达"
          style="width: 480px"
        />
      </el-form-item>

      <el-form-item label-width="0" class="part-delivery-goods-item">
        <div v-if="deliverableOrderItems.length" class="part-delivery-table-wrap">
          <el-table
            v-if="fulfillForm.fulfillmentMode === 'SPLIT'"
            ref="fulfillTable"
            border
            :data="deliverableOrderItems"
            style="width: 100%"
            @selection-change="handleFulfillSelectionChange"
          >
            <el-table-column type="selection" width="55" :selectable="isPartDeliveryRowSelectable" />
            <el-table-column label="商品" min-width="420">
              <template #default="{ row }">
                <div class="part-delivery-goods">
                  <img :src="row.image" class="part-delivery-goods-img" alt="" />
                  <div class="part-delivery-goods-info">
                    <div class="part-delivery-goods-name">
                      <el-tag v-if="isGiftOrderItem(row)" size="small" type="danger" effect="plain" style="margin-right: 5px;">赠品</el-tag>
                      {{ row.goodsName }}
                    </div>
                    <div
                      v-for="(specValue, specKey) in parseOrderItemSpecs(row.specs)"
                      :key="specKey"
                      class="part-delivery-goods-spec"
                    >
                      <span>{{ specKey }}：{{ specValue }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="单价" min-width="110" align="center">
              <template #default="{ row }">
                {{ $filters.unitPrice(row.unitPrice || 0, "￥") }}
              </template>
            </el-table-column>
            <el-table-column label="待发/购买" min-width="120" align="center">
              <template #default="{ row }">
                {{ getRemainingDeliveryNum(row) }} / {{ row.num }}
              </template>
            </el-table-column>
            <el-table-column label="本次发货" min-width="140" align="center">
              <template #default="{ row }">
                <el-input-number
                  v-model="fulfillForm.deliveryNumMap[getOrderItemIdentity(row)]"
                  :min="1"
                  :max="getRemainingDeliveryNum(row)"
                  :precision="0"
                  controls-position="right"
                  size="default"
                  class="part-delivery-num-input"
                  @change="(val) => handleFulfillNumChange(row, val)"
                />
              </template>
            </el-table-column>
            <el-table-column label="已发" min-width="80" align="center">
              <template #default="{ row }">
                {{ getShippedPackageNum(row) }}
              </template>
            </el-table-column>
          </el-table>

          <el-table v-else border :data="deliverableOrderItems" style="width: 100%">
            <el-table-column label="商品" min-width="420">
              <template #default="{ row }">
                <div class="part-delivery-goods">
                  <img :src="row.image" class="part-delivery-goods-img" alt="" />
                  <div class="part-delivery-goods-info">
                    <div class="part-delivery-goods-name">
                      <el-tag v-if="isGiftOrderItem(row)" size="small" type="danger" effect="plain" style="margin-right: 5px;">赠品</el-tag>
                      {{ row.goodsName }}
                    </div>
                    <div
                      v-for="(specValue, specKey) in parseOrderItemSpecs(row.specs)"
                      :key="specKey"
                      class="part-delivery-goods-spec"
                    >
                      <span>{{ specKey }}：{{ specValue }}</span>
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="单价" min-width="110" align="center">
              <template #default="{ row }">
                {{ $filters.unitPrice(row.unitPrice || 0, "￥") }}
              </template>
            </el-table-column>
            <el-table-column label="待发数量" min-width="120" align="center">
              <template #default="{ row }">
                {{ getRemainingDeliveryNum(row) }}
              </template>
            </el-table-column>
            <el-table-column label="购买数量" min-width="100" align="center" prop="num" />
          </el-table>
        </div>
        <div v-else class="delivery-empty">暂无可发货商品</div>
      </el-form-item>
    </el-form>

    <div v-if="orderPackages.length" class="package-list">
      <div class="package-title">已有包裹</div>
      <el-table :data="orderPackages" border size="small">
        <el-table-column label="方式" width="100">
          <template #default="{ row }">{{ getFulfillmentModeLabel(row.fulfillmentMode) }}</template>
        </el-table-column>
        <el-table-column label="物流/说明" min-width="200">
          <template #default="{ row }">
            <template v-if="isNoDeliveryPackage(row)">
              无需配送<span v-if="row.deliveryRemark">（{{ row.deliveryRemark }}）</span>
            </template>
            <template v-else>{{ row.logisticsName }} / {{ row.logisticsNo }}</template>
          </template>
        </el-table-column>
        <el-table-column prop="logisticsTime" label="发货时间" width="170" />
      </el-table>
    </div>

    <template #footer>
      <el-button @click="visible = false">关闭</el-button>
      <el-button type="primary" :loading="fulfillSubmitting" @click="submitFulfill">确认发货</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { computed, nextTick, ref, watch } from "vue";
import * as API_Order from "@/api/order";
import {
  getFulfillmentModeLabel,
  isNoDeliveryPackage,
  resolveDefaultFulfillmentMode,
  validateFulfillForm,
} from "@/utils/orderFulfill";
import {
  buildOrderFulfillPayload,
  calcRemainingDeliveryNum,
  calcShippedPackageNum,
  getOrderItemIdentity,
  isGiftOrderItem,
  parseOrderItemSpecs,
} from "@lilishop/shared/utils/orderDetail";
import { Message } from "@/utils/message";

defineOptions({ name: "SellerOrderFulfillDialog" });

const props = defineProps({
  sn: {
    type: String,
    default: "",
  },
  orderStatus: {
    type: String,
    default: "",
  },
  allowOperation: {
    type: Object,
    default: () => ({}),
  },
  orderItems: {
    type: Array,
    default: () => [],
  },
  orderPackages: {
    type: Array,
    default: () => [],
  },
  defaultSplitFromRoute: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["fulfilled", "refresh-packages"]);

const visible = ref(false);
const fulfillSubmitting = ref(false);
const fulfillFormRef = ref(null);
const fulfillTable = ref(null);
const checkedLogistics = ref([]);

const fulfillForm = ref({
  fulfillmentMode: "WHOLE",
  logisticsNo: "",
  logisticsId: "",
  deliveryRemark: "",
  selectedOrderItemIds: [],
  deliveryNumMap: {},
});

const fulfillRules = {
  logisticsNo: [{ required: true, message: "发货单号不能为空", trigger: "change" }],
  logisticsId: [{ required: true, message: "请选择物流公司", trigger: "change" }],
};

const showFulfillModeSelector = computed(() => {
  if (props.orderStatus === "PARTS_DELIVERED") return false;
  const op = props.allowOperation || {};
  return [op.fulfillWhole, op.fulfillSplit, op.fulfillNoDelivery].filter(Boolean).length > 1;
});

const deliverableOrderItems = computed(() => {
  return (props.orderItems || []).filter((item) => {
    if (!getOrderItemIdentity(item)) return false;
    return getRemainingDeliveryNum(item) > 0;
  });
});

watch(
  [() => props.orderPackages, () => props.orderItems],
  () => {
    if (visible.value) {
      initFulfillNumMap();
    }
  },
  { deep: true }
);

function getLogisticsId(item) {
  return item && (item.logisticsId || item.id);
}

function getLogisticsName(item) {
  return item && (item.logisticsName || item.name || item.logisticsCompany || item.logisticsId || item.id);
}

function getShippedPackageNum(item) {
  return calcShippedPackageNum(item, props.orderPackages);
}

function getRemainingDeliveryNum(item) {
  return calcRemainingDeliveryNum(item, props.orderPackages);
}

function initFulfillNumMap() {
  const deliveryMap = {};
  deliverableOrderItems.value.forEach((item) => {
    const id = getOrderItemIdentity(item);
    if (id) {
      deliveryMap[id] = getRemainingDeliveryNum(item);
    }
  });
  fulfillForm.value.deliveryNumMap = deliveryMap;
}

function isPartDeliveryRowSelectable(row) {
  return getRemainingDeliveryNum(row) > 0;
}

function handleFulfillNumChange(row, value) {
  const id = getOrderItemIdentity(row);
  if (!id) return;
  const num = Number(value);
  if (!Number.isFinite(num) || num < 1) return;
  if (!fulfillForm.value.selectedOrderItemIds.includes(id)) {
    fulfillForm.value.selectedOrderItemIds = [...fulfillForm.value.selectedOrderItemIds, id];
    nextTick(() => {
      fulfillTable.value?.toggleRowSelection(row, true);
    });
  }
}

function handleFulfillSelectionChange(selection) {
  const selectedIds = [];
  selection.forEach((item) => {
    const id = getOrderItemIdentity(item);
    if (!id) return;
    selectedIds.push(id);
    if (fulfillForm.value.deliveryNumMap[id] == null) {
      fulfillForm.value.deliveryNumMap[id] = getRemainingDeliveryNum(item);
    }
  });
  fulfillForm.value.selectedOrderItemIds = selectedIds;
}

function resetFulfillForm(clearMode = true) {
  const mode = clearMode
    ? resolveDefaultFulfillmentMode(props.allowOperation, props.orderStatus) || "WHOLE"
    : fulfillForm.value.fulfillmentMode;
  fulfillForm.value = {
    fulfillmentMode: mode,
    logisticsNo: "",
    logisticsId: "",
    deliveryRemark: "",
    selectedOrderItemIds: [],
    deliveryNumMap: {},
  };
  nextTick(() => {
    fulfillFormRef.value?.clearValidate();
    fulfillTable.value?.clearSelection();
  });
}

function loadCheckedLogistics() {
  API_Order.getLogisticsChecked().then((res) => {
    if (res.success) {
      checkedLogistics.value = Array.isArray(res.result) ? res.result : [];
    }
  });
}

function open(presetMode) {
  resetFulfillForm(true);
  if (presetMode === "SPLIT" || props.defaultSplitFromRoute) {
    fulfillForm.value.fulfillmentMode = "SPLIT";
  } else {
    const mode = resolveDefaultFulfillmentMode(props.allowOperation, props.orderStatus);
    if (mode) fulfillForm.value.fulfillmentMode = mode;
  }
  initFulfillNumMap();
  visible.value = true;
  loadCheckedLogistics();
  emit("refresh-packages");
}

function submitFulfill() {
  const mode = fulfillForm.value.fulfillmentMode;
  const payload = buildOrderFulfillPayload(fulfillForm.value);
  const validateMsg = validateFulfillForm(mode, payload);
  if (validateMsg) {
    Message.error(validateMsg);
    return;
  }
  if (mode !== "NO_DELIVERY") {
    fulfillFormRef.value.validate((valid) => {
      if (!valid) return;
      doSubmitFulfill(payload);
    });
  } else {
    doSubmitFulfill(payload);
  }
}

function doSubmitFulfill(payload) {
  fulfillSubmitting.value = true;
  API_Order.orderFulfill(props.sn, payload)
    .then((res) => {
      if (res.success) {
        Message.success("发货成功");
        visible.value = false;
        resetFulfillForm(false);
        emit("fulfilled");
      } else if (res.code === 1003) {
        Message.warning(res.message || "访问过于频繁，请稍后再试");
      }
    })
    .finally(() => {
      fulfillSubmitting.value = false;
    });
}

defineExpose({ open });
</script>
