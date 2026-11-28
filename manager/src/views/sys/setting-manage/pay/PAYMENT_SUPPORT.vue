<template>
  <div v-loading="loading" class="setting-page">
    <el-empty v-if="!loading && !paymentOptions.length" description="暂无可配置的支付方式" />
    <div class="setting-section" v-for="item in formValidate" :key="item.client">
      <h3 class="section-title">
        <img class="client-icon" width="28" height="28" :src="clientIcons[item.client]" alt="" />
        <span>{{ way[item.client] || item.client }}</span>
      </h3>
      <div class="pay-options">
        <el-checkbox
          v-for="payment in paymentOptions"
          :key="payment"
          :disabled="saving"
          :model-value="item.supports.includes(payment)"
          :label="payWay[payment] || payment"
          @change="(val) => togglePay(item, payment, val)"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { setSetting } from "@/api/index";
import { getPaymentSupportForm } from "@/api/setting";
import iconApp from "../../../../assets/setting/app.svg";
import iconPc from "../../../../assets/setting/pc.svg";
import iconWechatMp from "../../../../assets/setting/wechat_mp.svg";
import iconH5 from "../../../../assets/setting/h5.svg";

const DEFAULT_PAYMENT_SUPPORT_ITEMS = [
  { client: "PC", supports: [] },
  { client: "H5", supports: [] },
  { client: "APP", supports: [] },
  { client: "WECHAT_MP", supports: [] },
];

const props = defineProps(["res", "type"]);

const loading = ref(false);
const saving = ref(false);
const way = {
  APP: "APP",
  H5: "手机网页",
  WECHAT_MP: "微信小程序",
  PC: "电脑网页",
};
const clientIcons = {
  APP: iconApp,
  PC: iconPc,
  WECHAT_MP: iconWechatMp,
  H5: iconH5,
};
const formValidate = ref([]);
const payWay = {
  ALIPAY: "支付宝支付",
  WECHAT: "微信支付",
  WALLET: "余额支付",
};
const supportForm = ref({});

const paymentOptions = computed(() => supportForm.value.payments || []);

function togglePay(row, payment, checked) {
  if (saving.value) return;
  const clientName = way[row.client] || row.client;
  const payName = payWay[payment] || payment;
  ElMessageBox.confirm(
    `确认要${checked ? "开启" : "关闭"}「${clientName}」的「${payName}」吗？`,
    "修改支付设置",
    { type: "warning" }
  )
    .then(() => {
      if (saving.value) return;
      const prevSupports = [...row.supports];
      if (checked) {
        if (!row.supports.includes(payment)) {
          row.supports.push(payment);
        }
      } else {
        row.supports = row.supports.filter((p) => p !== payment);
      }
      saving.value = true;
      setSetting(props.type, { paymentSupportItems: formValidate.value })
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("保存成功");
          } else {
            row.supports = prevSupports;
            ElMessage.error((res && res.message) || "保存失败");
          }
        })
        .catch(() => {
          row.supports = prevSupports;
          ElMessage.error("保存失败，请稍后重试");
        })
        .finally(() => {
          saving.value = false;
        });
    })
    .catch(() => {});
}

function init() {
  let setting = {};
  try {
    setting = JSON.parse(props.res || "{}") || {};
  } catch {
    setting = {};
  }
  const items = setting.paymentSupportItems;
  formValidate.value =
    Array.isArray(items) && items.length
      ? items.map((item) => ({
          ...item,
          supports: (item.supports || []).filter((p) => p in payWay),
        }))
      : DEFAULT_PAYMENT_SUPPORT_ITEMS.map((item) => ({
          ...item,
          supports: [...item.supports],
        }));

  loading.value = true;
  getPaymentSupportForm()
    .then((res) => {
      if (res && res.success && res.result) {
        supportForm.value = res.result;
      }
    })
    .catch(() => {
      ElMessage.error("加载支付方式选项失败");
    })
    .finally(() => {
      loading.value = false;
    });
}

init();
</script>

<style lang="scss" scoped>
@import "../setting/style.scss";

.setting-page {
  padding: 16px;
}

.setting-section {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 20px 24px;
  margin-bottom: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

.client-icon {
  width: 28px;
  height: 28px;
}

.pay-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
}
</style>
