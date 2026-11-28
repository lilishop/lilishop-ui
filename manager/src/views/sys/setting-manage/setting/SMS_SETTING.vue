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
        <h2 class="section-title">基础设置</h2>
        <el-form-item label="是否测试模式" prop="isTestModel">
          <div class="field-item">
            <el-radio-group v-model="formValidate.isTestModel">
              <el-radio-button value="true">开启</el-radio-button>
              <el-radio-button value="false">关闭</el-radio-button>
            </el-radio-group>
            <span class="field-desc">测试模式则不实际发送短信，短信验证码为：111111</span>
          </div>
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">短信模板</h2>
        <el-form-item label="登录短信模板CODE" prop="loginTemplateCode">
          <el-input v-model.trim="formValidate.loginTemplateCode" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="注册短信模板CODE" prop="registerTemplateCode">
          <el-input v-model.trim="formValidate.registerTemplateCode" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="找回密码短信模板CODE" prop="findPasswordTemplateCode">
          <el-input v-model.trim="formValidate.findPasswordTemplateCode" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="设置密码短信模板CODE" prop="walletPasswordTemplateCode">
          <el-input v-model.trim="formValidate.walletPasswordTemplateCode" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="支付密码短信模板CODE" prop="payPasswordTemplateCode">
          <el-input v-model.trim="formValidate.payPasswordTemplateCode" autocomplete="off" spellcheck="false" />
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">平台配置</h2>
        <el-form-item label="平台" prop="type">
          <el-radio-group v-model="formValidate.type" @change="handleTypeChange">
            <el-radio-button value="ALI">阿里云</el-radio-button>
            <el-radio-button value="HUAWEI">华为云</el-radio-button>
            <el-radio-button value="TENCENT">腾讯云</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <!-- 阿里云 -->
        <el-form-item v-if="formValidate.type === 'ALI'" label="accessKeyId" prop="accessKeyId">
          <el-input
            v-model.trim="formValidate.accessKeyId"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'ALI'" label="accessSecret" prop="accessSecret">
          <el-input
            v-model.trim="formValidate.accessSecret"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'ALI'" label="短信签名" prop="signName">
          <el-input v-model.trim="formValidate.signName" autocomplete="off" spellcheck="false" />
        </el-form-item>

        <!-- 华为云 -->
        <el-form-item v-if="formValidate.type === 'HUAWEI'" label="APP_Key" prop="huaweiAppKey">
          <el-input
            v-model.trim="formValidate.huaweiAppKey"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'HUAWEI'" label="APP_Secret" prop="huaweiAppSecret">
          <el-input
            v-model.trim="formValidate.huaweiAppSecret"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'HUAWEI'" label="短信签名通道号" prop="huaweiSender">
          <el-input v-model.trim="formValidate.huaweiSender" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'HUAWEI'" label="短信签名" prop="huaweiSignature">
          <el-input v-model.trim="formValidate.huaweiSignature" autocomplete="off" spellcheck="false" />
        </el-form-item>

        <!-- 腾讯云 -->
        <el-form-item v-if="formValidate.type === 'TENCENT'" label="用户的 SecretId" prop="tencentSecretId">
          <el-input
            v-model.trim="formValidate.tencentSecretId"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'TENCENT'" label="用户的 SecretKey" prop="tencentSecretKey">
          <el-input
            v-model.trim="formValidate.tencentSecretKey"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
          />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'TENCENT'" label="短信应用ID" prop="tencentSdkAppId">
          <el-input v-model.trim="formValidate.tencentSdkAppId" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item v-if="formValidate.type === 'TENCENT'" label="短信签名" prop="tencentSignName">
          <el-input v-model.trim="formValidate.tencentSignName" autocomplete="off" spellcheck="false" />
        </el-form-item>
      </div>

      <div class="submit-bar">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存</el-button>
      </div>
    </el-form>
  </div>
</template>
<script setup>
import { getCurrentInstance, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";
import { handleSubmit } from "./validate";

const DEFAULT_FORM = {
  isTestModel: "false",
  type: "",
  loginTemplateCode: "",
  registerTemplateCode: "",
  findPasswordTemplateCode: "",
  walletPasswordTemplateCode: "",
  payPasswordTemplateCode: "",
  accessKeyId: "",
  regionId: "",
  picLocation: "",
  accessSecret: "",
  signName: "",
  tencentSecretId: "",
  tencentSecretKey: "",
  tencentSdkAppId: "",
  tencentSignName: "",
  huaweiAppKey: "",
  huaweiAppSecret: "",
  huaweiSender: "",
  huaweiSignature: "",
};

const props = defineProps(["res", "type"]);

// handleSubmit 通过 vm.$refs 访问表单实例
const { proxy } = getCurrentInstance();

const result = ref({});
const ruleValidate = reactive({}); // 验证规则
const formValidate = ref({ ...DEFAULT_FORM });
const saving = ref(false);
// 表单实例：原模板 ref="formValidate" 与 data 同名会互相覆盖，改名 formValidateRef
const formValidateRef = ref(null);

function handleTypeChange() {
  formValidateRef.value?.clearValidate();
}

// 保存
function submit(name) {
  if (saving.value) return;
  handleSubmit(proxy, name)
    .then(() => {
      setupSetting();
    })
    .catch(() => {});
}

// 保存设置
function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  setSetting(props.type, formValidate.value)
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

// 实例化数据
function init() {
  try {
    result.value = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    result.value = {};
  }

  const normalized = {};
  Object.keys(result.value).forEach((item) => {
    normalized[item] = result.value[item] == null ? "" : String(result.value[item]);
  });

  formValidate.value = { ...DEFAULT_FORM, ...normalized };
  Object.keys(DEFAULT_FORM).forEach((item) => {
    ruleValidate[item] = [
      {
        required: true,
        message: item === "type" ? "请选择短信平台" : "请填写必填项",
        trigger: item === "type" || item === "isTestModel" ? "change" : "blur",
      },
    ];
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

.field-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.field-desc {
  margin-top: 8px;
  color: #999;
  font-size: 12px;
  line-height: 1.4;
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
