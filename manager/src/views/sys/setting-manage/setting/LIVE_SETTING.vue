<template>
  <div class="setting-page">
    <el-form
      ref="formValidateRef"
      label-width="180px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit('formValidateRef')"
    >
      <div class="setting-section">
        <h2 class="section-title">推流 / 拉流</h2>
        <el-form-item label="直播推流域名" prop="domain">
          <el-input
            v-model.trim="formValidate.domain"
            placeholder="请输入直播推流域名"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="小程序直播推流域名" prop="mpPushDomain">
          <el-input
            v-model.trim="formValidate.mpPushDomain"
            placeholder="请输入小程序直播推流域名"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="直播拉流域名" prop="pullDomain">
          <el-input
            v-model.trim="formValidate.pullDomain"
            placeholder="请输入直播拉流域名"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">应用配置</h2>
        <el-form-item label="直播应用名称" prop="appName">
          <el-input
            v-model.trim="formValidate.appName"
            placeholder="请输入直播应用名称"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="直播流名称" prop="streamName">
          <el-input
            v-model.trim="formValidate.streamName"
            placeholder="请输入直播流名称"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">密钥配置</h2>
        <el-form-item label="密钥Id" prop="secretId">
          <el-input
            v-model.trim="formValidate.secretId"
            placeholder="请输入密钥Id"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="密钥Key" prop="secretKey">
          <el-input
            v-model.trim="formValidate.secretKey"
            placeholder="请输入密钥Key"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="推流鉴权秘钥" prop="key">
          <el-input
            v-model.trim="formValidate.key"
            placeholder="请输入推流鉴权秘钥"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">回调配置</h2>
        <el-form-item label="直播回调地址" prop="callBackUrl">
          <el-input
            v-model.trim="formValidate.callBackUrl"
            type="url"
            placeholder="请输入直播回调地址"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">IM 配置</h2>
        <el-form-item label="直播IM SDK APPID" prop="imSdkAppid">
          <el-input
            v-model.trim="formValidate.imSdkAppid"
            placeholder="请输入直播IM SDK APPID"
            autocomplete="off"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="直播IM SDK 密钥" prop="imSdkSecretKey">
          <el-input
            v-model.trim="formValidate.imSdkSecretKey"
            placeholder="请输入直播IM SDK 密钥"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
      </div>

      <div class="submit-bar">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const DEFAULT_FORM = {
  domain: "",
  mpPushDomain: "",
  pullDomain: "",
  appName: "",
  streamName: "",
  secretId: "",
  secretKey: "",
  key: "",
  callBackUrl: "",
  imSdkAppid: "",
  imSdkSecretKey: "",
};

const OPTIONAL_FIELDS = ["mpPushDomain", "callBackUrl"];

const props = defineProps(["res", "type"]);

const ruleValidate = ref({});
const formValidate = ref({ ...DEFAULT_FORM });
const saving = ref(false);

// 模板 ref 与 data 字段同名陷阱：模板 ref 改名为 formValidateRef，通过映射表支持 submit(name) 动态取值
const formValidateRef = ref(null);
const formRefs = { formValidateRef };

function init() {
  let result = {};
  try {
    result = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    result = {};
  }
  formValidate.value = { ...DEFAULT_FORM };
  Object.keys(DEFAULT_FORM).forEach((field) => {
    if (result[field] != null && result[field] !== undefined) {
      formValidate.value[field] = result[field];
    }
  });
  ruleValidate.value = {};
  Object.keys(DEFAULT_FORM).forEach((item) => {
    if (OPTIONAL_FIELDS.includes(item)) return;
    ruleValidate.value[item] = [
      {
        required: true,
        message: "请填写必填项",
        trigger: "blur",
      },
    ];
  });
}

function submit(name) {
  if (saving.value) return;
  const formRef = formRefs[name]?.value;
  if (!formRef) return;
  formRef.validate((valid, fields) => {
    if (valid) {
      setupSetting();
    } else {
      const firstKey = fields ? Object.keys(fields)[0] : "";
      if (firstKey && typeof formRef.scrollToField === "function") {
        formRef.scrollToField(firstKey);
      }
      const firstMessage = firstKey && fields[firstKey]?.[0]?.message;
      ElMessage.error(firstMessage || "请正确填写内容!");
    }
  });
}

function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  const payload = { ...DEFAULT_FORM };
  Object.keys(DEFAULT_FORM).forEach((field) => {
    payload[field] = formValidate.value[field] ?? "";
  });
  setSetting(props.type, payload)
    .then((res) => {
      if (res.success) {
        ElMessage.success("保存成功!");
      } else {
        ElMessage.error(res.message || "保存失败!");
      }
    })
    .catch(() => {
      ElMessage.error("保存失败，请稍后重试");
    })
    .finally(() => {
      saving.value = false;
    });
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

.setting-page {
  padding: 16px 0;
}

.setting-section {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 20px 24px 4px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 20px;
}

// 覆盖共享样式里 :deep(.el-input) 的 200px !important，统一输入框宽度
:deep(.el-input) {
  width: 400px !important;
  max-width: 100%;
}

.submit-bar {
  text-align: center;
  margin: 24px 0 8px;
}
</style>
