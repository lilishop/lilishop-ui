<template>
  <div class="pwd-page">
    <header class="page-head">
      <button type="button" class="back-link" @click="goBack">‹ 返回账户安全</button>
      <h1 class="page-title">{{ pageTitle }}</h1>
      <p class="page-sub">{{ pageSubtitle }}</p>
    </header>

    <!-- 手机号验证步骤（设置支付密码流程保留兼容） -->
    <el-form
      v-if="(status === '2' || status === '3') && !showPwd"
      ref="formDataRef"
      :model="formData"
      :rules="ruleInLines"
      label-position="left"
      label-width="96px"
      class="pwd-form"
    >
      <el-form-item label="绑定手机">
        <span class="phone-text">{{ displayMobile }}</span>
      </el-form-item>
      <el-form-item label="图形验证码" prop="picture">
        <el-input v-model="formData.picture" maxlength="4" placeholder="请输入图形验证码" />
      </el-form-item>
      <el-form-item label="短信验证码" prop="msg">
        <el-input v-model="formData.msg" maxlength="6" placeholder="请输入 6 位短信验证码" />
      </el-form-item>
      <div class="action-bar">
        <el-button type="primary" size="small" @click="submitRegister">下一步</el-button>
        <el-button size="small" @click="goBack">取消</el-button>
      </div>
    </el-form>

    <!-- 修改登录密码 -->
    <el-form
      v-if="status === '1' && !showPwd"
      ref="formRegisterRef"
      :model="formRegister"
      :rules="ruleInline"
      label-position="left"
      label-width="96px"
      class="pwd-form"
    >
      <el-form-item label="当前密码" prop="password">
        <el-input
          v-model="formRegister.password"
          type="password"
          show-password
          clearable
          maxlength="32"
          autocomplete="current-password"
          placeholder="请输入当前登录密码"
        />
      </el-form-item>
      <el-form-item label="新密码" prop="newPassword">
        <el-input
          v-model="formRegister.newPassword"
          type="password"
          show-password
          clearable
          maxlength="32"
          autocomplete="new-password"
          placeholder="请输入至少 6 位新密码"
        />
      </el-form-item>
      <el-form-item label="确认新密码" prop="againPassword">
        <el-input
          v-model="formRegister.againPassword"
          type="password"
          show-password
          clearable
          maxlength="32"
          autocomplete="new-password"
          placeholder="请再次输入新密码"
        />
      </el-form-item>
      <div class="action-bar">
        <el-button type="primary" size="small" :loading="saving" @click="handleRegist">
          保存新密码
        </el-button>
        <el-button size="small" @click="goBack">取消</el-button>
      </div>
    </el-form>

    <!-- 设置密码 -->
    <el-form
      v-if="showPwd"
      ref="formDataUpdateRef"
      :model="formDataUpdate"
      :rules="ruleIn"
      label-position="left"
      label-width="96px"
      class="pwd-form"
    >
      <el-form-item label="新密码" prop="newPassword">
        <el-input
          v-model="formDataUpdate.newPassword"
          type="password"
          show-password
          clearable
          maxlength="32"
          autocomplete="new-password"
          placeholder="请输入至少 6 位新密码"
        />
      </el-form-item>
      <el-form-item label="确认新密码" prop="againPassword">
        <el-input
          v-model="formDataUpdate.againPassword"
          type="password"
          show-password
          clearable
          maxlength="32"
          autocomplete="new-password"
          placeholder="请再次输入新密码"
        />
      </el-form-item>
      <div class="action-bar">
        <el-button type="primary" size="small" :loading="saving" @click="setPassword">
          确认设置
        </el-button>
        <el-button size="small" @click="goBack">取消</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { setPwd, editPwd } from "@/api/account";
import { getMemberMsg } from "@/api/login.js";
import storage from "@/plugins/storage.js";
import { md5 } from "@/plugins/md5.js";
import { secrecyMobile } from "@/plugins/filters.js";

defineOptions({ name: "modifyPwd" });

const route = useRoute();
const router = useRouter();

/** 1 为修改登录密码，2 为设置密码，3 为校验下一步；缺省时兜底进入修改登录密码 */
const status = ref("1");
const mobile = ref("");
const showPwd = ref(false);
const saving = ref(false);

const formData = reactive({
  picture: "",
  msg: "",
});
const formDataUpdate = reactive({
  newPassword: "",
  againPassword: "",
});
const formRegister = reactive({
  password: "",
  againPassword: "",
  newPassword: "",
});

const ruleInLines = {
  picture: [{ required: true, message: "请输入图形验证码", trigger: "blur" }],
  msg: [{ required: true, message: "请输入短信验证码", trigger: "blur" }],
};

const ruleIn = {
  newPassword: [
    { required: true, message: "请输入新密码", trigger: "blur" },
    { type: "string", min: 6, message: "密码长度不能少于 6 位", trigger: "blur" },
  ],
  againPassword: [
    { required: true, message: "请再次输入新密码", trigger: "blur" },
    {
      trigger: "blur",
      validator: (_rule, value, callback) => {
        if (value !== formDataUpdate.newPassword) {
          callback(new Error("两次输入的密码不一致"));
          return;
        }
        callback();
      },
    },
  ],
};

const ruleInline = {
  password: [{ required: true, message: "请输入当前密码", trigger: "blur" }],
  newPassword: [
    { required: true, message: "请输入新密码", trigger: "blur" },
    { type: "string", min: 6, message: "密码长度不能少于 6 位", trigger: "blur" },
  ],
  againPassword: [
    { required: true, message: "请再次输入新密码", trigger: "blur" },
    {
      trigger: "blur",
      validator: (_rule, value, callback) => {
        if (value !== formRegister.newPassword) {
          callback(new Error("两次输入的密码不一致"));
          return;
        }
        callback();
      },
    },
  ],
};

const formDataRef = ref(null);
const formRegisterRef = ref(null);
const formDataUpdateRef = ref(null);

const pageTitle = computed(() => (status.value === "2" || status.value === "3" ? "设置密码" : "修改登录密码"));
const pageSubtitle = computed(() =>
  status.value === "2" || status.value === "3"
    ? "完成安全验证后设置新的账户密码"
    : "密码长度至少 6 位，建议结合字母与数字提升安全性"
);

const displayMobile = computed(() => {
  if (!mobile.value) return "未绑定手机号";
  return secrecyMobile(mobile.value);
});

/**
 * 返回账户安全页
 */
function goBack() {
  router.push({ name: "AccountSafe" });
}

/**
 * 加载当前登录会员手机号用于验证展示
 */
function loadMobile() {
  const rawUserInfo = storage.getItem("userInfo");
  if (rawUserInfo) {
    try {
      const userInfo = JSON.parse(rawUserInfo);
      if (userInfo && userInfo.mobile) mobile.value = userInfo.mobile;
    } catch {
      // 忽略异常缓存，后续通过接口刷新
    }
  }
  if (!storage.getItem("accessToken")) return;
  getMemberMsg()
    .then((res) => {
      if (res.success && res.result) {
        storage.setItem("userInfo", res.result);
        mobile.value = res.result.mobile || "";
      }
    })
    .catch((err) => {
      console.warn("获取会员信息失败", err);
    });
}

/**
 * 归一化密码修改接口的错误文案
 * @param {string} message 原始错误信息
 * @returns {string} 友好提示文案
 */
function normalizePwdError(message) {
  if (!message) return "修改失败，请稍后重试";
  if (String(message).includes("旧密码") || String(message).includes("密码不正确")) {
    return "当前密码不正确";
  }
  return message;
}

/**
 * 校验并提交登录密码修改
 */
function handleRegist() {
  if (saving.value) return;
  formRegisterRef.value.validate((valid) => {
    if (!valid) return;
    const { newPassword, againPassword, password } = formRegister;
    if (newPassword !== againPassword) {
      Message.error("两次输入的密码不一致");
      return;
    }
    saving.value = true;
    editPwd({
      newPassword: md5(newPassword),
      password: md5(password),
    })
      .then((res) => {
        if (res.success && res.result) {
          Message.success("登录密码修改成功");
          router.push({ name: "AccountSafe" });
        } else {
          Message.error(normalizePwdError(res.message));
        }
      })
      .catch((err) => {
        Message.error(normalizePwdError(err?.message || err?.data?.message));
      })
      .finally(() => {
        saving.value = false;
      });
  });
}

/**
 * 校验手机验证码并进入密码设置步骤
 */
function submitRegister() {
  formDataRef.value.validate((valid) => {
    if (valid) {
      showPwd.value = true;
    }
  });
}

/**
 * 校验并提交新密码设置
 */
function setPassword() {
  if (saving.value) return;
  formDataUpdateRef.value.validate((valid) => {
    if (!valid) return;
    const { newPassword, againPassword } = formDataUpdate;
    if (newPassword !== againPassword) {
      Message.error("两次输入的密码不一致");
      return;
    }
    saving.value = true;
    setPwd({ password: md5(newPassword) })
      .then((res) => {
        if (res.success || (res.message === "success" && res.result)) {
          Message.success("密码设置成功");
          router.push({ name: "AccountSafe" });
        }
      })
      .finally(() => {
        saving.value = false;
      });
  });
}

onMounted(() => {
  status.value = route.query.status ? String(route.query.status) : "1";
  document.title = pageTitle.value;
  loadMobile();
});
</script>

<style scoped lang="scss">
.pwd-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-head {
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.back-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.page-title {
  margin: 8px 0 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.pwd-form {
  max-width: 460px;

  :deep(.el-form-item) {
    margin-bottom: 20px;
  }

  :deep(.el-form-item__label) {
    color: #374151;
    font-size: 14px;
    font-weight: 500;
  }

  :deep(.el-input__wrapper) {
    min-height: 36px;
    border-radius: 6px;
  }
}

.phone-text {
  color: #14171f;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.action-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 96px;
  margin-top: 28px;

  .el-button {
    margin: 0;
  }
}

@media (max-width: 640px) {
  .action-bar {
    padding-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .back-link {
    transition: none;
  }
}
</style>
