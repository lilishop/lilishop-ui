<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="160px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      scroll-to-error
      @submit.prevent="submit"
    >
      <el-form-item label="appId" prop="appId">
        <el-input
          v-model="formValidate.appId"
          name="appId"
          autocomplete="off"
          spellcheck="false"
          placeholder="请输入支付宝应用 AppID"
          maxlength="300"
          class="w200"
        />
      </el-form-item>
      <el-form-item label="certPath" prop="certPath">
        <el-input
          v-model="formValidate.certPath"
          name="certPath"
          autocomplete="off"
          spellcheck="false"
          placeholder="请输入应用公钥证书路径"
          maxlength="300"
        />
      </el-form-item>
      <el-form-item label="alipayPublicCertPath" prop="alipayPublicCertPath">
        <el-input
          v-model="formValidate.alipayPublicCertPath"
          name="alipayPublicCertPath"
          autocomplete="off"
          spellcheck="false"
          placeholder="请输入支付宝公钥证书路径"
          maxlength="300"
        />
      </el-form-item>
      <el-form-item label="privateKey" class="label-item" prop="privateKey">
        <el-input
          v-model="formValidate.privateKey"
          name="privateKey"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
          placeholder="请输入应用私钥"
          maxlength="3000"
        />
      </el-form-item>
      <el-form-item label="rootCertPath" prop="rootCertPath">
        <el-input
          v-model="formValidate.rootCertPath"
          name="rootCertPath"
          autocomplete="off"
          spellcheck="false"
          placeholder="请输入支付宝根证书路径"
          maxlength="300"
        />
      </el-form-item>
      <el-form-item label="支付回调域名" prop="callbackUrl">
        <el-input
          v-model="formValidate.callbackUrl"
          name="callbackUrl"
          type="url"
          autocomplete="off"
          spellcheck="false"
          placeholder="例如：https://api.example.com"
          maxlength="300"
        />
      </el-form-item>
      <div class="label-btns">
        <el-button type="primary" native-type="submit" :loading="saving">保存设置</el-button>
      </div>
    </el-form>
  </div>
</template>
<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const props = defineProps(["res", "type"]);

const saving = ref(false);
const ruleValidate = reactive({
  appId: [{ required: true, message: "请输入 appId", trigger: "blur" }],
  certPath: [{ required: true, message: "请输入 certPath", trigger: "blur" }],
  alipayPublicCertPath: [{ required: true, message: "请输入 alipayPublicCertPath", trigger: "blur" }],
  privateKey: [{ required: true, message: "请输入 privateKey", trigger: "blur" }],
  rootCertPath: [{ required: true, message: "请输入 rootCertPath", trigger: "blur" }],
  callbackUrl: [{ required: true, message: "请输入支付回调域名", trigger: "blur" }],
});
const formValidate = ref({
  appId: "",
  certPath: "",
  alipayPublicCertPath: "",
  privateKey: "",
  rootCertPath: "",
  callbackUrl: "",
});
const formValidateRef = ref(null);

function submit() {
  if (saving.value) return;
  formValidateRef.value?.validate((valid) => {
    if (valid) {
      setupSetting();
    }
  });
}
function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  setSetting(props.type, formValidate.value)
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
  formValidate.value = {
    appId: "",
    certPath: "",
    alipayPublicCertPath: "",
    privateKey: "",
    rootCertPath: "",
    callbackUrl: "",
    ...setting,
  };
}

init();
</script>

<style lang="scss" scoped>
@import "../setting/style.scss";

.label-item {
  display: flex;
}
:deep(.el-input) {
  width: 450px !important;
  max-width: 100%;
  margin: 0 10px;
}
.el-input {
  width: 450px;
  max-width: 100%;
  margin-right: 10px;
}
.el-input.w200 {
  width: 250px !important;
  max-width: 100%;
}
</style>
