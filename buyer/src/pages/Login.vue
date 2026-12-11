<template>
  <AuthLayout
    headline="好物精选，直达日常"
    subtitle="自营与品牌好店一站直购，订单履约与售后进度全程透明可查。"
    @backdrop-click="hideVerify"
  >
    <template #header-action>
      <router-link to="/">返回商城首页</router-link>
    </template>

    <!-- 登录方式切换 -->
    <div class="login-tabs" role="tablist" aria-label="登录方式">
      <button
        type="button"
        role="tab"
        :aria-selected="type"
        :class="{ active: type }"
        @click="type = true"
      >
        账号登录
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="!type"
        :class="{ active: !type }"
        @click="type = false"
      >
        验证码登录
      </button>
    </div>

    <!-- 账号密码登录 -->
    <el-form
      ref="formInlineRef"
      :model="formData"
      :rules="ruleInline"
      v-show="type === true"
      @submit.prevent="handleSubmit('formInline')"
    >
      <el-form-item prop="username">
        <el-input
          v-model.trim="formData.username"
          type="text"
          clearable
          autocomplete="username"
          aria-label="用户名或手机号"
          placeholder="请输入用户名或手机号"
        />
      </el-form-item>
      <el-form-item prop="password">
        <el-input
          v-model="formData.password"
          type="password"
          show-password
          clearable
          autocomplete="current-password"
          aria-label="密码"
          placeholder="请输入密码"
        />
      </el-form-item>
      <div class="form-aux-row">
        <router-link to="/forgetPassword" class="aux-link">忘记密码？</router-link>
      </div>
      <el-form-item class="submit-item">
        <el-button
          class="auth-primary-btn"
          native-type="submit"
          :loading="submitLoading"
          @click.stop
        >
          登录
        </el-button>
      </el-form-item>
    </el-form>

    <!-- 短信验证码登录 -->
    <el-form
      ref="formSmsRef"
      :model="formSms"
      :rules="ruleInline"
      v-show="type === false"
      @submit.prevent="handleSubmit('formSms')"
    >
      <el-form-item prop="mobile">
        <el-input
          v-model.trim="formSms.mobile"
          type="tel"
          inputmode="tel"
          maxlength="11"
          clearable
          autocomplete="tel"
          aria-label="手机号"
          placeholder="请输入 11 位手机号"
        />
      </el-form-item>
      <el-form-item prop="code">
        <el-input
          v-model.trim="formSms.code"
          type="text"
          inputmode="numeric"
          maxlength="6"
          autocomplete="one-time-code"
          aria-label="短信验证码"
          placeholder="请输入短信验证码"
        >
          <template #append>
            <el-button class="code-btn" :disabled="time !== 60" @click.stop="sendCode">
              {{ codeMsg }}
            </el-button>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item class="submit-item">
        <el-button
          class="auth-primary-btn"
          native-type="submit"
          :loading="submitLoading"
          @click.stop
        >
          登录
        </el-button>
      </el-form-item>
    </el-form>

    <p class="agreement-line">
      登录即表示同意
      <router-link to="/article?id=1371992704333905920">《用户协议》</router-link>
      与
      <router-link to="/article?id=1371779927900160000">《隐私政策》</router-link>
    </p>

    <div class="card-footer">
      <div class="oauth-group">
        <span class="oauth-label">其他方式</span>
        <button type="button" class="oauth-text-btn" @click="handleWebLogin('WECHAT_PC')">
          微信
        </button>
        <span class="oauth-dot" aria-hidden="true">·</span>
        <button type="button" class="oauth-text-btn" @click="handleWebLogin('QQ')">
          QQ
        </button>
      </div>
      <div class="signup-prompt">
        还没有账号？
        <router-link class="signup-link" to="/signUp">立即注册</router-link>
      </div>
    </div>

    <!-- 拼图验证码弹层 -->
    <template #overlay>
      <verify ref="verifyRef" class="verify-con" verifyType="LOGIN" @change="verifyChange" />
    </template>
  </AuthLayout>
</template>

<script setup>
import { onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import AuthLayout from "@/components/auth/AuthLayout.vue";
import { Message, Spin } from "@/utils/message";
import * as RegExp from "@/plugins/RegExp.js";
import { md5 } from "@/plugins/md5.js";
import * as apiLogin from "@/api/login.js";
import { sendSms } from "@/api/common.js";
import { webLogin, loginCallback } from "@/api/login.js";
import storage from "@/plugins/storage.js";
import verify from "@/components/verify";

defineOptions({ name: "Login" });

const route = useRoute();
const router = useRouter();

const formInlineRef = ref(null);
const formSmsRef = ref(null);
const verifyRef = ref(null);
const formRefs = {
  formInline: formInlineRef,
  formSms: formSmsRef,
};

const type = ref(true); // true 账号登录  false 验证码登录
const submitLoading = ref(false);
const formData = reactive({
  username: "",
  password: "",
});
const formSms = reactive({
  code: "",
  mobile: "",
});
const verifyStatus = ref(false);
const codeSent = ref(false);
const ruleInline = {
  username: [{ required: true, message: "请输入用户名或手机号", trigger: "blur" }],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    { type: "string", min: 6, message: "密码不能少于 6 位", trigger: "blur" },
  ],
  mobile: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    {
      pattern: RegExp.mobile,
      message: "请输入正确的 11 位手机号",
      trigger: "blur",
    },
  ],
  code: [{ required: true, message: "请输入短信验证码", trigger: "blur" }],
};
const codeMsg = ref("获取验证码");
const interval = ref(null);
const time = ref(60);

/** 关闭滑块安全验证弹层 */
function hideVerify() {
  verifyRef.value?.close?.();
}

/** 安全解析登录后的站内回跳地址，避免 query 缺失或非法 JSON 导致跳转失败 */
function navigateAfterLogin() {
  const { rePath, query: rawQuery } = route.query;
  if (typeof rePath === "string" && rePath.startsWith("/") && !rePath.startsWith("//")) {
    let parsedQuery = {};
    if (typeof rawQuery === "string" && rawQuery.trim()) {
      try {
        const obj = JSON.parse(rawQuery);
        if (obj && typeof obj === "object" && !Array.isArray(obj)) {
          parsedQuery = obj;
        }
      } catch (e) {
        parsedQuery = {};
      }
    }
    router.push({ path: rePath, query: parsedQuery });
    return;
  }
  router.push("/");
}

/** 统一提交登录表单 */
function handleSubmit(name) {
  if (submitLoading.value) return;
  formRefs[name].value.validate((valid) => {
    if (!valid) return;
    if (type.value) {
      verifyRef.value?.init();
      return;
    }
    if (!codeSent.value) {
      Message.warning("请先获取短信验证码");
      return;
    }
    submitLoading.value = true;
    const payload = { ...formSms };
    apiLogin
      .smsLogin(payload)
      .then((res) => {
        hideVerify();
        if (res.success) {
          loginSuccess(res.result.accessToken, res.result.refreshToken);
        } else {
          submitLoading.value = false;
          Message.error(res.message || "登录失败");
        }
      })
      .catch(() => {
        submitLoading.value = false;
      });
  });
}

/** 校验手机号并唤起滑块发送短信验证码 */
function sendCode() {
  if (time.value !== 60) return;
  if (!formSms.mobile) {
    Message.warning("请先填写手机号");
    return;
  }
  if (!RegExp.mobile.test(formSms.mobile)) {
    Message.warning("请输入正确的 11 位手机号");
    return;
  }
  verifyRef.value?.init();
}

/** 滑块验证通过后发送登录短信验证码并启动倒计时 */
function dispatchSms() {
  sendSms({
    mobile: formSms.mobile,
    verificationEnums: "LOGIN",
  })
    .then((res) => {
      if (res.success) {
        Message.success("验证码发送成功");
        codeSent.value = true;
        clearInterval(interval.value);
        interval.value = setInterval(() => {
          time.value -= 1;
          if (time.value <= 0) {
            time.value = 60;
            codeMsg.value = "重新获取";
            verifyStatus.value = false;
            clearInterval(interval.value);
          } else {
            codeMsg.value = `${time.value}s 后重发`;
          }
        }, 1000);
      } else {
        verifyStatus.value = false;
        Message.warning(res.message || "验证码发送失败");
      }
    })
    .catch(() => {
      verifyStatus.value = false;
    });
}

/** 处理滑块安全验证结果 */
function verifyChange(con) {
  if (!con.status) return;
  if (type.value === true) {
    const payload = {
      username: formData.username,
      password: md5(formData.password),
    };
    hideVerify();
    submitLoading.value = true;
    Spin.show();
    apiLogin
      .login(payload)
      .then((res) => {
        if (res.success) {
          loginSuccess(res.result.accessToken, res.result.refreshToken);
        } else {
          Spin.hide();
          submitLoading.value = false;
          Message.error(res.message || "登录失败");
        }
      })
      .catch(() => {
        Spin.hide();
        submitLoading.value = false;
      });
  } else {
    verifyStatus.value = true;
    hideVerify();
    dispatchSms();
  }
}

/** 跳转第三方 OAuth 登录 */
function handleWebLogin(channel) {
  webLogin(channel);
}

/** 保存令牌、拉取会员信息并安全跳转 */
function loginSuccess(accessToken, refreshToken) {
  Message.success("登录成功");
  storage.setItem("accessToken", accessToken);
  storage.setItem("refreshToken", refreshToken);
  storage.setItem("getTimes", 0);
  apiLogin
    .getMemberMsg()
    .then((res) => {
      if (res.success) {
        storage.setItem("userInfo", res.result);
        navigateAfterLogin();
      }
    })
    .finally(() => {
      Spin.hide();
      submitLoading.value = false;
    });
}

onBeforeUnmount(() => {
  clearInterval(interval.value);
});

onMounted(() => {
  const uuid = route.query.state;
  if (uuid) {
    storage.setItem("uuid", uuid);
    loginCallback(uuid).then((res) => {
      if (res.success) {
        loginSuccess(res.result.accessToken, res.result.refreshToken);
      }
    });
  }
});

watch(type, (v) => {
  if (v) {
    formInlineRef.value?.resetFields();
  } else {
    formSmsRef.value?.resetFields();
  }
  verifyStatus.value = false;
  codeSent.value = false;
  hideVerify();
  clearInterval(interval.value);
  codeMsg.value = "获取验证码";
  time.value = 60;
});

watch(
  () => formSms.mobile,
  () => {
    codeSent.value = false;
    verifyStatus.value = false;
    clearInterval(interval.value);
    codeMsg.value = "获取验证码";
    time.value = 60;
  }
);
</script>

<style scoped lang="scss">
.login-tabs {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 26px;
  border-bottom: 1px solid #eef0f3;

  button {
    position: relative;
    border: 0;
    background: transparent;
    padding: 0 0 14px;
    font-family: inherit;
    font-size: 18px;
    font-weight: 500;
    line-height: 24px;
    color: #5c6370;
    cursor: pointer;
    transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover {
      color: #14171f;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
      border-radius: 3px;
    }

    &.active {
      color: #14171f;
      font-weight: 600;

      &::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: -1px;
        height: 2px;
        background: $theme_color;
      }
    }
  }
}

.form-aux-row {
  display: flex;
  justify-content: flex-end;
  margin: -8px 0 18px;
}

.aux-link {
  font-size: 13px;
  line-height: 18px;
  color: #5c6370;
  text-decoration: none;
  text-underline-offset: 3px;
  transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    color: $theme_color;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.submit-item {
  margin-bottom: 14px !important;
}

.agreement-line {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: #5c6370;

  a {
    color: #14171f;
    text-decoration: none;
    text-underline-offset: 3px;
    transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

    &:hover {
      color: $theme_color;
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
      border-radius: 3px;
    }
  }
}

.card-footer {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid #eef0f3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  line-height: 20px;
}

.oauth-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #5c6370;
}

.oauth-label {
  color: #5c6370;
}

.oauth-text-btn {
  border: 0;
  padding: 2px 4px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  color: #14171f;
  cursor: pointer;
  border-radius: 4px;
  transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.oauth-dot {
  color: #9ca3af;
}

.signup-prompt {
  color: #5c6370;
}

.signup-link {
  color: $theme_color;
  font-weight: 500;
  text-decoration: none;
  text-underline-offset: 3px;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.verify-con {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
}
</style>
