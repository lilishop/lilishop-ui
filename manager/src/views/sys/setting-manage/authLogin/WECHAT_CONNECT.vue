<template>
  <div class="layout">
    <div class="row" v-for="(item, index) in formValidate" :key="item.clientType || index">
      <div class="col">
        <el-card shadow="never" :body-style="{ padding: '0 16px' }">
          <div class="icon-item" v-if="item.clientType == 'APP'">
            <img class="icon" width="100" height="100" src="../../../../assets/setting/app.svg" alt="" />
          </div>
          <div class="icon-item" v-if="item.clientType == 'PC'">
            <img class="icon" width="100" height="100" src="../../../../assets/setting/pc.svg" alt="" />
          </div>
          <div class="icon-item" v-if="item.clientType == 'WECHAT_MP'">
            <img class="icon" width="100" height="100" src="../../../../assets/setting/wechat_mp.svg" alt="" />
          </div>
          <div class="icon-item" v-if="item.clientType == 'H5'">
            <img class="icon" width="100" height="100" src="../../../../assets/setting/h5.svg" alt="" />
          </div>
          <h3 class="pay-title">{{ way[item.clientType] }}</h3>
          <div>
            <el-divider content-position="left">登录设置</el-divider>
            <div class="pay-list">
              <el-form
                style="width: 100%"
                ref="formValidateRef"
                :model="item"
                :rules="ruleValidate"
                label-width="100px"
                @submit.prevent="submitItem(index)"
              >
                <el-form-item label="appId" prop="appId">
                  <el-input
                    v-model="item.appId"
                    name="appId"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="请输入 AppID"
                    class="label-appkey"
                  />
                </el-form-item>
                <el-form-item label="appSecret" prop="appSecret">
                  <el-input
                    v-model="item.appSecret"
                    name="appSecret"
                    type="password"
                    show-password
                    autocomplete="new-password"
                    spellcheck="false"
                    placeholder="请输入 AppSecret"
                  />
                </el-form-item>
                <div class="save-btn-wrap">
                  <el-button type="primary" native-type="submit" :loading="saving">保存设置</el-button>
                </div>
              </el-form>
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const DEFAULT_WECHAT_CONNECT_ITEMS = [
  { clientType: "PC", appId: "", appSecret: "" },
  { clientType: "H5", appId: "", appSecret: "" },
  { clientType: "APP", appId: "", appSecret: "" },
  { clientType: "WECHAT_MP", appId: "", appSecret: "" },
];

const props = defineProps(["res", "type"]);

const saving = ref(false);
const ruleValidate = ref({
  appId: [{ required: true, message: "请输入 AppID", trigger: "blur" }],
  appSecret: [{ required: true, message: "请输入 AppSecret", trigger: "blur" }],
});
const way = reactive({
  APP: "APP",
  H5: "手机网页（微商城）",
  WECHAT_MP: "微信小程序",
  PC: "WEB网页",
});
const formValidate = ref([]);
const formValidateRef = ref([]);

function submitItem(index) {
  if (saving.value) return;
  const formEl = Array.isArray(formValidateRef.value)
    ? formValidateRef.value[index]
    : formValidateRef.value;
  if (formEl?.validate) {
    formEl.validate((valid) => {
      if (valid) setupSetting();
    });
  } else {
    setupSetting();
  }
}

function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  setSetting(props.type, {
    wechatConnectSettingItems: formValidate.value,
  })
    .then((res) => {
      if (res && res.success) {
        ElMessage.success("保存成功");
      } else {
        ElMessage.error((res && res.message) || "保存失败");
      }
    })
    .catch(() => {
      ElMessage.error("保存失败，请稍后重试");
    })
    .finally(() => {
      saving.value = false;
    });
}

function init() {
  let setting = {};
  try {
    setting = JSON.parse(props.res || "{}") || {};
  } catch {
    setting = {};
  }
  const items = setting.wechatConnectSettingItems;
  formValidate.value =
    Array.isArray(items) && items.length
      ? items.map((i) => ({ ...i }))
      : DEFAULT_WECHAT_CONNECT_ITEMS.map((i) => ({ ...i }));
}

init();
</script>

<style lang="scss" scoped>
@import "../setting/style.scss";
.pay-title {
  text-align: center;
  margin: 10px 0;
}

.col {
  width: 100%;
}
.layout {
  padding: 20px;

  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-start;
}
.row {
  width: 350px;
  max-width: 100%;
  margin-right: 20px;
  display: flex;
  margin-bottom: 20px;
}

.save-btn-wrap {
  display: flex;
  justify-content: center;
}

.label-item {
  display: flex;
  align-items: center;
}
.pay-list {
  display: flex;
  justify-content: center;
  padding-bottom: 10px;
  flex-direction: column;
  align-items: center;
  :deep(.el-button){
    width: 100px;
  }
}
.icon-item {
  width: 100%;
  padding: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.el-form-item {
  display: flex;
  align-items: center;
}
.icon {
  width: 100px;
  height: 100px;
}
</style>
