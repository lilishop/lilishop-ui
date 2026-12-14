<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit('formValidateRef')"
    >
      <el-form-item label="提现审核是否开启">
        <el-switch
          v-model="formValidate.apply"
          active-text="开"
          inactive-text="关"
          aria-label="提现审核是否开启"
        />
      </el-form-item>

      <el-form-item label="最低提现金额" prop="minPrice">
        <span class="currency-prefix" aria-hidden="true">￥</span>
        <el-input-number
          class="label-appkey"
          v-model="formValidate.minPrice"
          :min="0"
          :precision="2"
          :controls="false"
        />
        <span class="min-price-tip">设为 0 表示不设提现门槛（微信小程序审核要求不可设置提现门槛）</span>
      </el-form-item>

      <el-form-item label="提现方式" prop="type">
        <el-radio-group v-model="formValidate.type" @change="handleTypeChange">
          <el-radio value="WECHAT">微信</el-radio>
          <el-radio value="ALI">支付宝</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item v-if="formValidate.type === 'WECHAT'" label="微信提现应用ID" prop="wechatAppId">
        <el-input
          class="label-appkey"
          v-model.trim="formValidate.wechatAppId"
          autocomplete="off"
          spellcheck="false"
        />
      </el-form-item>

      <el-form-item label="提现规则说明" prop="withdrawRule">
        <div class="rule-box">
          <el-input
            v-model="formValidate.withdrawRule"
            type="textarea"
            :rows="6"
            resize="none"
            placeholder="请输入提现规则说明（需包含可提现额度、每日提现次数、提现时间、到账时间等，以满足微信审核要求）"
          />
          <div class="rule-tip">展示在移动端/小程序提现页面底部，用于满足微信审核对提现规则公示的要求。</div>
        </div>
      </el-form-item>

      <div class="label-btns">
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

const DEFAULT_WITHDRAW_RULE = `1. 可提现额度：不设最低提现门槛，0.01 元起即可随时提现，单笔最高提现 9999 元，且不超过当前可用余额；
2. 每日提现次数：每个用户每日最多可申请提现 5 次，单日累计限额以渠道官方限额为准；
3. 提现时间：支持全天 24 小时随时发起提现申请；
4. 到账时间：提交申请后由平台审核处理，审核通过后自动转账至您的微信零钱/支付宝账户，通常实时到账，最迟 1~3 个工作日内到账；
5. 手续费说明：平台提现免收手续费；
6. 异常处理：如提现未通过审核或打款失败，冻结金额将自动原路退回账户余额；如有疑问请联系在线客服协助处理。`;

const PLACEHOLDER_RULES = new Set(["我是提现说明", "提现说明", "暂无", "暂无说明"]);

const props = defineProps(["res", "type"]);

// handleSubmit(that, name) 通过 that.$refs[name] 取表单实例
const { proxy } = getCurrentInstance();

const ruleValidate = reactive({
  minPrice: [
    { required: true, type: "number", message: "请填写最低提现金额", trigger: ["blur", "change"] },
    { type: "number", min: 0, message: "最低提现金额必须是非负数字", trigger: "change" },
  ],
  type: [{ required: true, message: "请选择提现方式", trigger: "change" }],
  wechatAppId: [{
    validator: (rule, value, callback) => {
      if (formValidate.value.type === "WECHAT" && !value?.trim()) callback(new Error("请填写微信提现应用ID"));
      else callback();
    },
    trigger: "blur",
  }],
});
const formValidate = ref({});
const saving = ref(false);

// 模板 ref 与 data 同名会互相覆盖，改名 formValidateRef 并同步改 script
const formValidateRef = ref(null);

function handleTypeChange() {
  formValidateRef.value?.clearValidate(["wechatAppId"]);
}

function submit(name) {
  if (saving.value) return;
  handleSubmit(proxy, name)
    .then(() => {
      setupSetting();
    })
    .catch(() => {});
}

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

/** 保留字段真实类型，并兼容旧配置中的字符串数字、布尔值和字符串 null。 */
function init() {
  let data = {};
  try {
    data = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    data = {};
  }
  const values = Object.fromEntries(Object.entries(data).map(([key, value]) => {
    const text = typeof value === "string" ? value.trim() : value;
    return [key, text === "" || text === "null" ? null : text];
  }));
  formValidate.value = {
    ...values,
    minPrice: values.minPrice == null ? undefined : Number(values.minPrice),
    fee: values.fee == null ? null : Number(values.fee),
    apply: values.apply === true || values.apply === "true",
    type: values.type || "WECHAT",
    wechatAppId: values.wechatAppId || "",
    wechatAppIdSource: values.wechatAppIdSource || null,
    withdrawRule:
      values.withdrawRule && !PLACEHOLDER_RULES.has(values.withdrawRule)
        ? values.withdrawRule
        : DEFAULT_WITHDRAW_RULE,
  };
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

:deep(.el-form-item__content) {
  align-items: flex-start;
  padding-bottom: 5px;
}

.min-price-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 12px;
  line-height: 32px;
}

.currency-prefix {
  margin-right: 6px;
  line-height: 32px;
}

.rule-box {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 500px;
}

.rule-tip {
  font-size: 12px;
  color: #999;
  line-height: 1.5;
  margin-top: 6px;
}
</style>
