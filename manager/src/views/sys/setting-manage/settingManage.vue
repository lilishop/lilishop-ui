
<template>
  <div class="mgmt-page setting-manage-page">
    <el-card shadow="never" v-loading="loading">
      <el-tabs v-model="selected" class="setting-tabs" @tab-change="clickTab">
        <el-tab-pane
          v-for="tabItem in tabWay"
          :key="tabItem.type"
          :label="tabItem.name"
          :name="tabItem.type"
        >
          <el-alert
            v-if="loadError && selected === tabItem.type"
            type="error"
            :closable="false"
            show-icon
            class="setting-error-alert"
            title="加载配置失败，为避免覆盖原配置已暂缓渲染表单"
          >
            <template #default>
              <el-button type="primary" link @click="getSettingData(selected)">点击重试</el-button>
            </template>
          </el-alert>
          <component
            v-else-if="settingData && selected === tabItem.type"
            :is="templateSetting[tabItem.type]"
            :res="settingData"
            :type="tabItem.type"
          />
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>
<script setup>
import { ref, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getSetting } from "@/api/index.js";
import templateSetting from "./template";

defineOptions({ name: "setting-manage-entry" });

const route = useRoute();

const selected = ref(""); // 已选
const settingData = ref(""); // 模板数据
const loading = ref(false);
const loadError = ref(false);
const setting = ref([
  //基础配置
  {
    type: "BASE_SETTING",
    name: "基础配置",
  },
  //商品设置
  {
    type: "GOODS_SETTING",
    name: "商品设置",
  },
  //订单配置
  {
    type: "ORDER_SETTING",
    name: "订单配置",
  },
  //积分设置
  { type: "POINT_SETTING", name: "积分设置" },
  {
    type: "WITHDRAWAL_SETTING",
    name: "提现设置",
  },
  //  快递查询设置
  {
    type: "LOGISTICS_SETTING",
    name: "快递查询设置",
  },
  //静态资源配置
  {
    type: "OSS_SETTING",
    name: "静态资源配置",
  },
  //短信配置
  {
    type: "SMS_SETTING",
    name: "短信配置",
  },
  //阿里短信配置
  {
    type: "IM_SETTING",
    name: "客服设置",
  },
  {
    type: "LIVE_SETTING",
    name: "直播设置",
  },
  {
    type: "VERIFICATION_SETTING",
    name: "验证码设置",
  },
  {
    type: "SECURITY_SETTING",
    name: "安全设置",
  },
  {
    type: "ELECTRONIC_INVOICE_SETTING",
    name: "电子发票设置",
  },
]);
const authLogin = ref([
  // 登录设置
  { type: "CONNECT_SETTING", name: "登录设置" },
  // 微信设置
  { type: "WECHAT_CONNECT", name: "微信设置" },
  // QQ设置
  { type: "QQ_CONNECT", name: "QQ设置" },
]);
const pay = ref([
  //支付宝支付设置
  { type: "PAYMENT_SUPPORT", name: "支付开启/关闭" },
  //支付宝支付设置
  { type: "ALIPAY_PAYMENT", name: "支付宝支付设置" },
  //微信支付设置
  { type: "WECHAT_PAYMENT", name: "微信支付设置" },
]);
const tabWay = ref([]); // tab数据
const settingRequestSeq = ref(0);

watch(
  () => route.name,
  () => {
    selected.value = "";
    getSettingData("");
  }
);

onMounted(() => {
  clickTab(selected.value);
});

// tab切换
function clickTab(name) {
  selected.value = name;
  getSettingData(name);
}

function resolveTabWay() {
  const tabMap = {
    setting: setting.value,
    authLogin: authLogin.value,
    pay: pay.value,
  };
  tabWay.value = tabMap[route.name] || [];
}

function normalizeSettingResult(res) {
  if (!res || res.result == null) {
    return {};
  }
  const raw = res.result;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  if (typeof raw === "object") {
    return raw;
  }
  return {};
}

/**
 * 进入页面请求第一个配置
 */
function getSettingData(name) {
  settingData.value = "";
  loadError.value = false;
  resolveTabWay();

  if (!name) {
    if (!tabWay.value.length) {
      return;
    }
    name = tabWay.value[0].type;
    selected.value = name;
  }

  const requestId = ++settingRequestSeq.value;
  loading.value = true;
  getSetting(name)
    .then((res) => {
      if (requestId !== settingRequestSeq.value) {
        return;
      }
      if (res && res.success === false) {
        loadError.value = true;
        return;
      }
      settingData.value = JSON.stringify(normalizeSettingResult(res));
    })
    .catch(() => {
      if (requestId !== settingRequestSeq.value) {
        return;
      }
      loadError.value = true;
    })
    .finally(() => {
      if (requestId === settingRequestSeq.value) {
        loading.value = false;
      }
    });
}
</script>

<style scoped lang="scss">
.setting-error-alert {
  margin: 12px 0;
}

.setting-tabs {
  :deep(.el-tabs__item:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
    border-radius: 4px;
  }
}
</style>
