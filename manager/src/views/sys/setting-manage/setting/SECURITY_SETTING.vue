<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="200px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit('formValidateRef')"
    >
      <el-form-item label="数据脱敏级别" prop="sensitiveLevel">
        <el-radio-group v-model="formValidate.sensitiveLevel">
          <el-radio :value="0">不做脱敏</el-radio>
          <el-radio :value="1">管理端脱敏</el-radio>
          <el-radio :value="2">全端脱敏</el-radio>
        </el-radio-group>
        <span class="desc">控制手机号、收货地址、身份证等敏感信息脱敏显示策略</span>
      </el-form-item>

      <el-form-item label="演示站点保护" prop="isDemoSite">
        <el-switch
          v-model="formValidate.isDemoSite"
          active-text="开启"
          inactive-text="关闭"
          aria-label="演示站点保护"
        />
        <span class="desc">开启后拦截核心管理端修改与删除请求，防止演示数据被篡改</span>
      </el-form-item>

      <el-form-item label="买家端Token有效期" prop="buyerTokenExpireTime">
        <el-input type="number" min="1" inputmode="numeric" v-model="formValidate.buyerTokenExpireTime">
          <template #append>分钟</template>
        </el-input>
        <span class="desc">买家访问令牌（AccessToken）有效时长，默认 1440 分钟（24 小时）</span>
      </el-form-item>

      <el-form-item label="买家端刷新令牌有效期" prop="buyerRefreshTokenExpireTime">
        <el-input type="number" min="1" inputmode="numeric" v-model="formValidate.buyerRefreshTokenExpireTime">
          <template #append>分钟</template>
        </el-input>
        <span class="desc">买家无感续期（RefreshToken）有效时长，默认 43200 分钟（30 天），不可短于访问令牌</span>
      </el-form-item>

      <el-form-item label="管理/商家端Token有效期" prop="managerTokenExpireTime">
        <el-input type="number" min="1" inputmode="numeric" v-model="formValidate.managerTokenExpireTime">
          <template #append>分钟</template>
        </el-input>
        <span class="desc">管理后台及商家端访问令牌有效时长，默认 120 分钟（2 小时，到期由前端自动无感续期）</span>
      </el-form-item>

      <el-form-item label="管理/商家端刷新令牌有效期" prop="managerRefreshTokenExpireTime">
        <el-input type="number" min="1" inputmode="numeric" v-model="formValidate.managerRefreshTokenExpireTime">
          <template #append>分钟</template>
        </el-input>
        <span class="desc">管理后台及商家端无感续期有效时长，默认 10080 分钟（7 天），不可短于访问令牌</span>
      </el-form-item>

      <div class="label-btns submit-btns">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存设置</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { getCurrentInstance, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";
import { handleSubmit } from "./validate";

const props = defineProps(["res", "type"]);
const { proxy } = getCurrentInstance();

const formValidateRef = ref(null);
const saving = ref(false);
const formValidate = ref({
  sensitiveLevel: 1,
  isDemoSite: false,
  buyerTokenExpireTime: 1440,
  buyerRefreshTokenExpireTime: 43200,
  managerTokenExpireTime: 120,
  managerRefreshTokenExpireTime: 10080,
});

function validatePositiveInt(rule, value, callback) {
  const str = String(value ?? "").trim();
  if (!/^[1-9]\d*$/.test(str)) {
    callback(new Error("请输入大于0的整数"));
  } else {
    callback();
  }
}

function validateRefreshNotShorterThan(accessField) {
  return (rule, value, callback) => {
    const refreshVal = Number(value);
    const accessVal = Number(formValidate.value[accessField]);
    if (Number.isFinite(refreshVal) && Number.isFinite(accessVal) && refreshVal < accessVal) {
      callback(new Error("刷新令牌有效期不能短于访问令牌有效期"));
      return;
    }
    callback();
  };
}

const ruleValidate = reactive({
  buyerTokenExpireTime: [
    { required: true, message: "请输入买家端Token有效时间", trigger: "blur" },
    { validator: validatePositiveInt, trigger: ["blur", "change"] },
  ],
  buyerRefreshTokenExpireTime: [
    { required: true, message: "请输入买家端刷新令牌有效时间", trigger: "blur" },
    { validator: validatePositiveInt, trigger: ["blur", "change"] },
    { validator: validateRefreshNotShorterThan("buyerTokenExpireTime"), trigger: ["blur", "change"] },
  ],
  managerTokenExpireTime: [
    { required: true, message: "请输入管理端Token有效时间", trigger: "blur" },
    { validator: validatePositiveInt, trigger: ["blur", "change"] },
  ],
  managerRefreshTokenExpireTime: [
    { required: true, message: "请输入管理端刷新令牌有效时间", trigger: "blur" },
    { validator: validatePositiveInt, trigger: ["blur", "change"] },
    { validator: validateRefreshNotShorterThan("managerTokenExpireTime"), trigger: ["blur", "change"] },
  ],
});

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

function init() {
  if (props.res) {
    try {
      const parsed = typeof props.res === "string" ? JSON.parse(props.res) : props.res;
      formValidate.value = {
        sensitiveLevel: Number(parsed.sensitiveLevel ?? 1),
        isDemoSite: parsed.isDemoSite === true || parsed.isDemoSite === "true",
        buyerTokenExpireTime: Number(parsed.buyerTokenExpireTime ?? 1440),
        buyerRefreshTokenExpireTime: Number(parsed.buyerRefreshTokenExpireTime ?? 43200),
        managerTokenExpireTime: Number(parsed.managerTokenExpireTime ?? 120),
        managerRefreshTokenExpireTime: Number(parsed.managerRefreshTokenExpireTime ?? 10080),
      };
    } catch (e) {
      console.error("解析安全设置失败", e);
    }
  }
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

:deep(.el-form-item__label) {
  white-space: nowrap !important;
}

:deep(.el-form-item__content) {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 0;
}

.el-radio-group {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
}

.desc {
  margin-left: 12px;
  color: #999;
  font-size: 12px;
  line-height: 1.5;
}

.submit-btns {
  margin-left: 200px;
}
</style>
