<template>
  <div class="login" @click="hideVerify" @keydown.esc="hideVerify">
    <aside class="login-brand">
      <svg
        class="brand-rings"
        viewBox="0 0 700 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="760" r="360" stroke="var(--panel-ring-1)" stroke-width="1" />
        <circle
          cx="120"
          cy="760"
          r="520"
          stroke="var(--panel-ring-2)"
          stroke-width="1"
          stroke-dasharray="5 9"
        />
        <circle cx="620" cy="140" r="240" stroke="rgba(147, 197, 253, 0.16)" stroke-width="1" />
      </svg>

      <div class="brand-mid">
        <h1 class="brand-title">专注品牌成长的<br />现代化商家工作台</h1>
        <p class="brand-desc">
          为入驻商户提供稳定可靠的商品管理、全渠道履约、促销运营与清晰透明的周期账单结算。
        </p>
        <div class="brand-accent-bar" aria-hidden="true" />
      </div>
    </aside>

    <main class="login-main">
      <div class="login-panel" @keyup.enter="submitLogin">
        <div class="login-head">
          <h2 class="login-title">商家登录</h2>
          <p class="login-subtitle">选择账号密码或绑定手机号完成登录</p>
        </div>

        <div class="seg-tabs" role="tablist" aria-label="登录方式">
          <button
            type="button"
            role="tab"
            class="seg-btn"
            :class="{ active: loginType === 'passwordLogin' }"
            :aria-selected="loginType === 'passwordLogin'"
            @click="switchLoginType('passwordLogin')"
          >
            账号登录
          </button>
          <button
            type="button"
            role="tab"
            class="seg-btn"
            :class="{ active: loginType === 'mobileLogin' }"
            :aria-selected="loginType === 'mobileLogin'"
            @click="switchLoginType('mobileLogin')"
          >
            手机登录
          </button>
        </div>

        <el-form
          v-show="loginType === 'passwordLogin'"
          ref="usernameLoginFormRef"
          :model="form"
          :rules="rules"
          label-position="top"
          hide-required-asterisk
          class="login-form"
          @submit.prevent="submitLogin"
        >
          <el-form-item label="店铺账号" prop="username">
            <el-input
              v-model="form.username"
              name="username"
              aria-label="店铺账号"
              size="large"
              clearable
              placeholder="请输入用户名"
              autocomplete="username"
              :spellcheck="false"
            >
              <template #prefix>
                <el-icon aria-hidden="true"><User /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <el-form-item label="登录密码" prop="password">
            <el-input
              v-model="form.password"
              name="password"
              aria-label="登录密码"
              type="password"
              size="large"
              show-password
              placeholder="请输入密码"
              autocomplete="current-password"
            >
              <template #prefix>
                <el-icon aria-hidden="true"><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>
        </el-form>

        <el-form
          v-show="loginType === 'mobileLogin'"
          ref="formSmsRef"
          :model="formSms"
          :rules="ruleInline"
          label-position="top"
          hide-required-asterisk
          class="login-form"
          @submit.prevent="submitLogin"
        >
          <el-form-item label="手机号" prop="mobile">
            <el-input
              v-model="formSms.mobile"
              name="mobile"
              type="tel"
              inputmode="tel"
              aria-label="手机号"
              autocomplete="tel"
              :spellcheck="false"
              size="large"
              maxlength="11"
              clearable
              placeholder="请输入11位手机号"
            >
              <template #prefix>
                <el-icon aria-hidden="true"><Iphone /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <el-form-item label="短信验证码" prop="code">
            <div class="code-field">
              <el-input
                v-model="formSms.code"
                name="code"
                inputmode="numeric"
                aria-label="短信验证码"
                autocomplete="one-time-code"
                :spellcheck="false"
                size="large"
                maxlength="6"
                placeholder="请输入短信验证码"
                class="code-input"
              >
                <template #prefix>
                  <el-icon aria-hidden="true"><Message /></el-icon>
                </template>
              </el-input>
              <el-button
                class="send-code-btn"
                link
                :disabled="!isMobileValid || time !== 60 || sendCodeLoading"
                :loading="sendCodeLoading"
                @click.stop="sendCode"
              >
                {{ codeButtonText }}
              </el-button>
            </div>
          </el-form-item>
        </el-form>

        <el-button
          class="login-btn"
          type="primary"
          size="large"
          :loading="loading"
          @click.stop.prevent="submitLogin"
        >
          <span v-if="!loading">登 录</span>
          <span v-else>登录中…</span>
        </el-button>
      </div>

      <Footer class="login-footer" />
    </main>

    <div
      v-if="verifyRef?.show"
      class="verify-backdrop"
      aria-hidden="true"
      @click="hideVerify"
    />
    <verify
      ref="verifyRef"
      class="verify-con"
      verifyType="LOGIN"
      @change="verifyChange"
    />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { User, Lock, Iphone, Message } from "@element-plus/icons-vue";
import * as RegExp from "@/utils/regular.js";
import { sendSms } from "@/api/common.js";
import { login, storeSmsLogin, userMsg } from "@/api/index";
import util from "@/libs/util.js";
import { setStore } from "@/libs/storage";
import { ElMessage } from "element-plus";
import { md5 } from "@/utils/md5.js";
import Footer from "@/views/main-components/footer";
import verify from "@/views/my-components/verify";
import Cookies from "js-cookie";
import { useAppStore } from "@/stores/app";
import { loadSiteSettings } from "@/composables/useSiteSettings";

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const saveLogin = ref(true);
const sendCodeLoading = ref(false);
const loading = ref(false);
const verifyStatus = ref(false);
const smsCodeSent = ref(false);
const time = ref(60);
const loginType = ref("passwordLogin");

const form = reactive({
  username: "",
  password: "",
  mobile: "",
  code: "",
});
const formSms = reactive({
  mobile: "",
  code: "",
});

const rules = {
  username: [{ required: true, message: "账号不能为空", trigger: "blur" }],
  password: [{ required: true, message: "密码不能为空", trigger: "blur" }],
};
const ruleInline = {
  mobile: [
    { required: true, message: "请输入手机号码", trigger: "blur" },
    {
      pattern: RegExp.mobile,
      message: "请输入正确的手机号",
      trigger: "blur",
    },
  ],
  code: [{ required: true, message: "请输入手机验证码", trigger: "blur" }],
};

const codeMsg = ref("获取验证码");
let interval = null;

const usernameLoginFormRef = ref(null);
const formSmsRef = ref(null);
const verifyRef = ref(null);

const isMobileValid = computed(() => RegExp.mobile.test(formSms.mobile));

const codeButtonText = computed(() => {
  if (time.value !== 60) {
    return `${time.value}s 后重发`;
  }
  return codeMsg.value;
});

watch(
  () => formSms.mobile,
  () => {
    smsCodeSent.value = false;
    verifyStatus.value = false;
    formSms.code = "";
  }
);

window.localStorage.setItem("menuData", "");

function applyFavicon(href) {
  if (!href || href === "undefined" || href === "null") return;
  const link =
    document.querySelector("link[rel*='icon']") ||
    document.createElement("link");
  link.type = "image/x-icon";
  link.href = href;
  link.rel = "shortcut icon";
  document.getElementsByTagName("head")[0].appendChild(link);
}

function initSiteMetadata() {
  loadSiteSettings()
    .then((data) => {
      if (!data) return;
      const logo = data.storeSideLogo || data.domainLogo || "";
      const icon = data.storeSideIcon || data.domainIcon || "";
      const expirationTime = new Date().setHours(new Date().getHours() + 1);
      localStorage.setItem("seller_expiration_time", expirationTime);
      localStorage.setItem("sellersiteName", data.siteName || "");
      if (logo) localStorage.setItem("sellerlogoImg", logo);
      if (icon) localStorage.setItem("sellerIconImg", icon);
      localStorage.setItem("sellerCompanyName", data.companyName || "");
      localStorage.setItem("sellerCompanyUrl", data.companyUrl || "");
      if (data.siteName) window.document.title = `${data.siteName} - 商家后台`;
      applyFavicon(icon);
    })
    .catch(() => {});
}

function switchLoginType(type) {
  loginType.value = type;
  hideVerify();
}

function hideVerify() {
  if (verifyRef.value) {
    verifyRef.value.show = false;
  }
}

function clearSmsTimer() {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
}

function afterLogin(res) {
  const accessToken = res.result.accessToken;
  setStore("accessToken", accessToken);
  setStore("refreshToken", res.result.refreshToken);

  userMsg()
    .then((infoRes) => {
      if (infoRes && infoRes.success && infoRes.result) {
        setStore("saveLogin", saveLogin.value);
        const profile = util.pickSellerProfile(infoRes.result);
        if (saveLogin.value) {
          Cookies.set("userInfoSeller", JSON.stringify(profile), {
            expires: 7,
          });
        } else {
          Cookies.set("userInfoSeller", JSON.stringify(profile));
        }

        util.initRouter();
        appStore.setAvatarPath(infoRes.result.storeLogo);

        const redirectRouter = route.query.redirect;
        router.push({
          path: redirectRouter || "/home",
        });
      } else {
        loading.value = false;
      }
    })
    .catch(() => {
      loading.value = false;
    });
}

function sendCode() {
  if (!isMobileValid.value) {
    ElMessage.warning("请输入正确的手机号");
    return;
  }
  if (!verifyStatus.value) {
    verifyRef.value?.init();
    return;
  }
  if (time.value === 60 && !sendCodeLoading.value) {
    sendCodeLoading.value = true;
    const params = {
      mobile: formSms.mobile,
      verificationEnums: "LOGIN",
    };
    sendSms(params)
      .then((res) => {
        sendCodeLoading.value = false;
        if (res && res.success) {
          smsCodeSent.value = true;
          ElMessage.success("验证码发送成功");
          clearSmsTimer();
          interval = setInterval(() => {
            time.value -= 1;
            if (time.value <= 0) {
              clearSmsTimer();
              time.value = 60;
              codeMsg.value = "重新发送";
              verifyStatus.value = false;
            }
          }, 1000);
        } else {
          verifyStatus.value = false;
          ElMessage.warning(res?.message || "验证码发送失败");
        }
      })
      .catch(() => {
        sendCodeLoading.value = false;
        verifyStatus.value = false;
      });
  }
}

function submitLogin() {
  if (loading.value) return;

  if (loginType.value === "passwordLogin") {
    usernameLoginFormRef.value?.validate((valid) => {
      if (valid) {
        verifyRef.value?.init();
      }
    });
  } else if (loginType.value === "mobileLogin") {
    formSmsRef.value?.validate((valid) => {
      if (!valid) return;
      if (!smsCodeSent.value) {
        ElMessage.warning("请先获取短信验证码");
        return;
      }
      loading.value = true;
      storeSmsLogin(formSms)
        .then((res) => {
          if (res && res.success) {
            afterLogin(res);
          } else {
            loading.value = false;
          }
        })
        .catch(() => {
          loading.value = false;
        });
    });
  }
}

function verifyChange(con) {
  if (!con || !con.status) return;

  if (loginType.value === "passwordLogin") {
    loading.value = true;
    const fd = new FormData();
    fd.append("username", form.username.trim());
    fd.append("password", md5(form.password));
    login(fd)
      .then((res) => {
        if (res && res.success) {
          afterLogin(res);
        } else {
          loading.value = false;
        }
      })
      .catch(() => {
        loading.value = false;
      });
  } else {
    verifyStatus.value = true;
    sendCode();
  }

  hideVerify();
}

onMounted(() => {
  initSiteMetadata();
});

onBeforeUnmount(() => {
  clearSmsTimer();
});
</script>

<style lang="scss" scoped>
.login {
  /* 深海靛蓝 · 企服信赖配色（独立于 C 端商城主题色，与运营后台晴空蓝形成家族呼应） */
  --seller-accent: #1d4ed8;
  --panel-bg-start: #0a1633;
  --panel-bg-mid: #112654;
  --panel-bg-end: #1a3a7a;
  --panel-glow-primary: rgba(56, 189, 248, 0.22);
  --panel-glow-secondary: rgba(99, 102, 241, 0.2);
  --panel-ring-1: rgba(147, 197, 253, 0.24);
  --panel-ring-2: rgba(147, 197, 253, 0.14);
  --btn-start: #1d4ed8;
  --btn-end: #2563eb;
  --focus-ring: rgba(29, 78, 216, 0.14);
  --btn-shadow: rgba(29, 78, 216, 0.34);

  position: relative;
  display: flex;
  min-height: 100vh;
  width: 100%;
  background: #ffffff;
  color: #0f172a;
}

.login-brand {
  position: relative;
  flex: 0 0 46%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 44px 52px;
  overflow: hidden;
  color: #f8fafc;
  background: linear-gradient(
    155deg,
    var(--panel-bg-start) 0%,
    var(--panel-bg-mid) 52%,
    var(--panel-bg-end) 100%
  );

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 20% 20%, var(--panel-glow-primary), transparent 46%),
      radial-gradient(circle at 82% 84%, var(--panel-glow-secondary), transparent 44%);
    pointer-events: none;
  }
}

.brand-rings {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.45;
}

.brand-mid {
  position: relative;
  z-index: 2;
  max-width: 420px;
}

.brand-title {
  margin: 0;
  font-size: 32px;
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.brand-desc {
  margin: 14px 0 0;
  font-size: 14px;
  line-height: 1.75;
  color: rgba(248, 250, 252, 0.72);
}

.brand-accent-bar {
  width: 40px;
  height: 3px;
  margin-top: 22px;
  border-radius: 999px;
  background: linear-gradient(90deg, #38bdf8, transparent);
}

.login-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 40px 44px 26px;
  background: #ffffff;
}

.login-panel {
  width: 100%;
  max-width: 384px;
  margin: auto 0;
}

.login-head {
  margin-bottom: 24px;
}

.login-title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.login-subtitle {
  margin: 7px 0 0;
  font-size: 13.5px;
  color: #64748b;
}

.seg-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border-radius: 11px;
  background: #f1f5f9;
  margin-bottom: 22px;
}

.seg-btn {
  appearance: none;
  border: none;
  background: transparent;
  height: 36px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;

  &.active {
    background: #ffffff;
    color: #0f172a;
    font-weight: 600;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
  }
}

.login-form {
  :deep(.el-form-item) {
    margin-bottom: 18px;
  }

  :deep(.el-form-item__label) {
    padding-bottom: 7px;
    font-size: 13px;
    font-weight: 500;
    color: #334155;
    line-height: 1.4;
  }

  :deep(.el-input__wrapper) {
    height: 46px;
    padding: 0 14px;
    background-color: #ffffff !important;
    border-radius: 12px;
    box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.14) inset !important;
    transition: box-shadow 0.18s ease;

    &:hover {
      box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.24) inset !important;
    }

    &.is-focus {
      box-shadow:
        0 0 0 1px var(--seller-accent) inset,
        0 0 0 4px var(--focus-ring) !important;
    }
  }

  :deep(.el-form-item.is-error .el-input__wrapper) {
    box-shadow:
      0 0 0 1px #dc2626 inset,
      0 0 0 3px rgba(220, 38, 38, 0.12) !important;
  }

  :deep(.el-input__prefix) {
    color: #94a3b8;
  }

  :deep(.el-input__inner) {
    font-size: 14px;
    color: #0f172a;
    background-color: transparent !important;

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;
      box-shadow: 0 0 0 1000px #ffffff inset !important;
      -webkit-text-fill-color: #0f172a !important;
      caret-color: var(--seller-accent);
      transition: background-color 99999s ease-out;
    }
  }
}

.code-field {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;

  .code-input {
    width: 100%;

    :deep(.el-input__wrapper) {
      padding-right: 112px;
    }
  }

  .send-code-btn {
    position: absolute;
    right: 12px;
    z-index: 2;
    padding: 0 0 0 10px;
    height: 22px;
    border-left: 1px solid #e2e8f0;
    border-radius: 0;
    font-size: 13px;
    font-weight: 500;
    color: var(--seller-accent) !important;

    &.is-disabled {
      color: #94a3b8 !important;
    }
  }
}

.login-btn {
  width: 100%;
  height: 46px;
  margin-top: 8px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
  background: linear-gradient(135deg, var(--btn-start) 0%, var(--btn-end) 100%) !important;
  box-shadow: 0 12px 26px var(--btn-shadow);
  transition: transform 0.12s ease, filter 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;

  &:hover:not(.is-disabled),
  &:focus-visible:not(.is-disabled) {
    filter: brightness(1.06);
  }

  &:active:not(.is-disabled) {
    transform: translateY(1px);
  }

  &.is-disabled,
  &.is-disabled:hover {
    opacity: 0.48;
    box-shadow: none;
    cursor: not-allowed;
  }
}

.login-footer {
  width: 100%;
  margin-top: 24px;

  :deep(.foot),
  :deep(.company-link),
  :deep(.copyright p),
  :deep(a) {
    color: #64748b !important;
  }

  :deep(.information) {
    margin-bottom: 4px;
    gap: 6px 20px;
  }

  :deep(.zhizhao) {
    width: 16px;
    height: 16px;
  }
}

.verify-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 99;
}

.verify-con {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 100;
  padding: 14px !important;
  border-radius: 14px !important;
  border: 1px solid rgba(255, 255, 255, 0.92) !important;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.24) !important;
}

@media (max-width: 960px) {
  .login {
    flex-direction: column;
  }

  .login-brand {
    display: none;
  }

  .login-main {
    min-height: 100vh;
    padding: 28px 20px 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .login-brand,
  .login-btn,
  .seg-btn,
  .login-form :deep(.el-input__wrapper) {
    transition: none;
  }
}
</style>
