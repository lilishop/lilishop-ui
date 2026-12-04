<!--
  用途：管理端百望云电子发票系统配置表单（对应 SettingEnum.ELECTRONIC_INVOICE_SETTING）
  作者：Bulbasaur
  日期：2026-12-03
-->
<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="160px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit"
    >
      <el-form-item label="开启百望电子发票" prop="enabled">
        <el-switch v-model="formValidate.enabled" />
        <span class="form-tip">关闭时仍可沿用商家手动上传发票附件模式</span>
      </el-form-item>

      <el-form-item label="电子开票主体" prop="issuerMode">
        <el-radio-group v-model="formValidate.issuerMode">
          <el-radio-button value="STORE">商家电子开票</el-radio-button>
          <el-radio-button value="PLATFORM">平台电子开票</el-radio-button>
        </el-radio-group>
        <span class="form-tip">选择「平台电子开票」后，仅平台管理端可发起电子开票，商家端仅可查看</span>
      </el-form-item>

      <el-form-item label="开放平台网关地址" prop="gatewayUrl">
        <el-input
          v-model.trim="formValidate.gatewayUrl"
          placeholder="沙箱：https://sandbox-openapi.baiwang.com/router/rest"
          autocomplete="off"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="开发者 AppKey" prop="appKey">
        <el-input v-model.trim="formValidate.appKey" autocomplete="off" spellcheck="false" />
      </el-form-item>

      <el-form-item label="开发者 AppSecret" prop="appSecret">
        <el-input
          v-model.trim="formValidate.appSecret"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="租户管理员账号" prop="username">
        <el-input v-model.trim="formValidate.username" autocomplete="off" spellcheck="false" />
      </el-form-item>

      <el-form-item label="租户管理员密码" prop="password">
        <el-input
          v-model.trim="formValidate.password"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="用户盐值" prop="userSalt">
        <el-input
          v-model.trim="formValidate.userSalt"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="销方纳税人识别号" prop="taxNo">
        <el-input v-model.trim="formValidate.taxNo" autocomplete="off" spellcheck="false" />
      </el-form-item>

      <el-form-item label="开票终端/数电账号" prop="invoiceTerminalCode">
        <el-input
          v-model.trim="formValidate.invoiceTerminalCode"
          placeholder="可选，按百望开票终端或数电账号填写"
          autocomplete="off"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="默认开票员" prop="drawer">
        <el-input v-model.trim="formValidate.drawer" placeholder="可选" autocomplete="off" />
      </el-form-item>

      <el-form-item label="默认税率" prop="defaultTaxRate">
        <el-input
          v-model.trim="formValidate.defaultTaxRate"
          placeholder="如 0.13、0.06、0.03、0.01"
          autocomplete="off"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="默认税收分类编码" prop="defaultGoodsCode">
        <el-input
          v-model.trim="formValidate.defaultGoodsCode"
          placeholder="19位编码，留空由百望自动匹配"
          autocomplete="off"
          spellcheck="false"
        />
      </el-form-item>

      <div class="label-btns">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const DEFAULT_FORM = {
  enabled: false,
  issuerMode: "STORE",
  gatewayUrl: "https://sandbox-openapi.baiwang.com/router/rest",
  appKey: "",
  appSecret: "",
  username: "",
  password: "",
  userSalt: "",
  taxNo: "",
  invoiceTerminalCode: "",
  drawer: "",
  defaultTaxRate: "0.13",
  defaultGoodsCode: "",
};

const props = defineProps(["res", "type"]);

const formValidate = ref({ ...DEFAULT_FORM });
const formValidateRef = ref(null);
const saving = ref(false);

const ruleValidate = computed(() => {
  const requiredWhenEnabled = !!formValidate.value.enabled;
  return {
    gatewayUrl: [{ required: requiredWhenEnabled, message: "请填写开放平台网关地址", trigger: "blur" }],
    appKey: [{ required: requiredWhenEnabled, message: "请填写开发者 AppKey", trigger: "blur" }],
    appSecret: [{ required: requiredWhenEnabled, message: "请填写开发者 AppSecret", trigger: "blur" }],
    username: [{ required: requiredWhenEnabled, message: "请填写租户管理员账号", trigger: "blur" }],
    password: [{ required: requiredWhenEnabled, message: "请填写租户管理员密码", trigger: "blur" }],
    userSalt: [{ required: requiredWhenEnabled, message: "请填写用户盐值", trigger: "blur" }],
    taxNo: [{ required: requiredWhenEnabled, message: "请填写销方纳税人识别号", trigger: "blur" }],
    defaultTaxRate: [{ required: requiredWhenEnabled, message: "请填写默认税率", trigger: "blur" }],
  };
});

function submit() {
  if (saving.value) return;
  formValidateRef.value?.validate((valid) => {
    if (!valid) return;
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
  });
}

function init() {
  let parsed = {};
  try {
    parsed = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    parsed = {};
  }
  formValidate.value = { ...DEFAULT_FORM, ...parsed };
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 12px;
}

:deep(.el-input) {
  width: 380px !important;
  max-width: 100%;
  margin: 0 10px;
}
</style>
