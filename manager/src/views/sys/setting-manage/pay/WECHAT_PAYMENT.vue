<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      scroll-to-error
      @submit.prevent="submit"
    >
      <el-form-item label="JSAPI支付应用ID" prop="jsapiAppId">
        <el-input v-model="formValidate.jsapiAppId" name="jsapiAppId" autocomplete="off" spellcheck="false" maxlength="300" class="w200" />
      </el-form-item>
      <el-form-item label="Native支付应用ID" prop="nativeAppId">
        <el-input v-model="formValidate.nativeAppId" name="nativeAppId" autocomplete="off" spellcheck="false" maxlength="300" class="w200" />
      </el-form-item>
      <el-form-item label="小程序支付应用ID" prop="mpAppId">
        <el-input v-model="formValidate.mpAppId" name="mpAppId" autocomplete="off" spellcheck="false" maxlength="300" class="w200" />
      </el-form-item>
      <el-form-item label="H5支付应用ID" prop="h5AppId">
        <el-input v-model="formValidate.h5AppId" name="h5AppId" autocomplete="off" spellcheck="false" maxlength="300" class="w200" />
      </el-form-item>
      <el-form-item label="APP支付应用ID" prop="appAppId">
        <el-input v-model="formValidate.appAppId" name="appAppId" autocomplete="off" spellcheck="false" maxlength="300" class="w200" />
      </el-form-item>
      <el-form-item label="商户号" prop="mchId">
        <el-input v-model="formValidate.mchId" name="mchId" autocomplete="off" spellcheck="false" maxlength="300" class="w200" />
      </el-form-item>
      <el-form-item label="APIv3密钥" prop="apiKey3">
        <el-input
          v-model="formValidate.apiKey3"
          name="apiKey3"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
          maxlength="300"
        />
      </el-form-item>
      <el-form-item label="API证书-证书序列号" prop="serialNumber">
        <el-input v-model="formValidate.serialNumber" name="serialNumber" autocomplete="off" spellcheck="false" maxlength="300" />
      </el-form-item>
      <el-form-item class="form-item-view-el" label="apiclient_key" prop="apiclientKey">
        <el-input
          v-model="formValidate.apiclientKey"
          name="apiclientKey"
          autocomplete="off"
          spellcheck="false"
          :rows="6"
          maxlength="2500"
          show-word-limit
          type="textarea"
          placeholder="请粘贴商户 API 私钥（apiclient_key.pem）内容…"
        />
      </el-form-item>
      <el-form-item label="加签方式" prop="publicType">
        <el-radio-group v-model="formValidate.publicType" @change="handlePublicTypeChange">
          <el-radio-button value="CERT">平台证书</el-radio-button>
          <el-radio-button value="KEY">微信支付公钥</el-radio-button>
        </el-radio-group>
        <span class="desc">商户接收APIv3的请求应答、回调时验签使用，以下两种方式只能使用一种</span>
      </el-form-item>
      <!-- 当加签方式选择“KEY”时展示 -->
      <el-form-item v-if="formValidate.publicType === 'KEY'" label="公钥证书ID" prop="publicId">
        <el-input v-model="formValidate.publicId" name="publicId" autocomplete="off" spellcheck="false" maxlength="300" />
      </el-form-item>
      <el-form-item v-if="formValidate.publicType === 'KEY'" class="form-item-view-el" label="公钥证书" prop="publicKey">
        <el-input
          v-model="formValidate.publicKey"
          name="publicKey"
          autocomplete="off"
          spellcheck="false"
          :rows="6"
          maxlength="2500"
          show-word-limit
          type="textarea"
          placeholder="请粘贴微信支付公钥证书内容…"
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
import { ref, reactive } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const props = defineProps(["res", "type"]);

const saving = ref(false);
const ruleValidate = reactive({
  mchId: [{ required: true, message: "请输入商户号", trigger: "blur" }],
  apiKey3: [{ required: true, message: "请输入 APIv3 密钥", trigger: "blur" }],
  serialNumber: [{ required: true, message: "请输入证书序列号", trigger: "blur" }],
  apiclientKey: [{ required: true, message: "请输入 apiclient_key", trigger: "blur" }],
  publicType: [{ required: true, message: "请选择加签方式", trigger: "change" }],
  publicId: [{ required: true, message: "请输入公钥证书ID", trigger: "blur" }],
  publicKey: [{ required: true, message: "请输入公钥证书", trigger: "blur" }],
  callbackUrl: [{ required: true, message: "请输入支付回调域名", trigger: "blur" }],
});
const formValidate = ref({
  jsapiAppId: "",
  nativeAppId: "",
  mpAppId: "",
  h5AppId: "",
  appAppId: "",
  mchId: "",
  apiKey3: "",
  serialNumber: "",
  apiclientKey: "",
  publicType: "CERT",
  publicId: "",
  publicKey: "",
  callbackUrl: "",
});
const formValidateRef = ref(null);

function handlePublicTypeChange() {
  formValidateRef.value?.clearValidate?.(["publicId", "publicKey"]);
}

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
    jsapiAppId: "",
    nativeAppId: "",
    mpAppId: "",
    h5AppId: "",
    appAppId: "",
    mchId: "",
    apiKey3: "",
    serialNumber: "",
    apiclientKey: "",
    publicType: "CERT",
    publicId: "",
    publicKey: "",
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
