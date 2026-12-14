<template>
  <div class="login" @click="hideVerify" @keydown.esc="hideVerify">
    <div class="prism-bg" aria-hidden="true"></div>
    <div class="prism-band band-left" aria-hidden="true"></div>
    <div class="prism-band band-right" aria-hidden="true"></div>

    <header class="login-topbar">
      <div class="brand-lockup">
        <img
          v-if="domainLogo && !logoError"
          :src="domainLogo"
          :alt="`${siteName} Logo`"
          class="brand-logo-img"
          @error="logoError = true"
        />
        <template v-else>
          <span class="brand-emblem" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="9" fill="#1e1b4b" />
              <path
                d="M9 20.5C11.2 15.6 15.8 11.4 23 10.5C21.2 15.8 18.2 20.3 12.2 22.2L9 20.5Z"
                fill="#facc15"
              />
              <circle cx="19.5" cy="13.8" r="1.3" fill="#1e1b4b" />
            </svg>
          </span>
          <span class="brand-word">{{ siteName }}</span>
        </template>
      </div>
    </header>

    <main class="login-main">
      <div class="prism-frame" @keyup.enter="submitLogin">
        <div class="prism-card">
          <div class="login-intro">
            <h1 class="login-title">运营后台登录</h1>
            <p class="login-subtitle">输入管理员账号与密码</p>
          </div>

          <el-form
            ref="usernameLoginFormRef"
            :model="form"
            :rules="rules"
            label-position="top"
            hide-required-asterisk
            class="login-form"
            @submit.prevent="submitLogin"
          >
            <el-form-item label="管理员账号" prop="username">
              <el-input
                v-model="form.username"
                name="username"
                size="large"
                clearable
                aria-label="管理员账号"
                placeholder="请输入管理员账号"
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
                type="password"
                size="large"
                show-password
                aria-label="登录密码"
                placeholder="请输入登录密码"
                autocomplete="current-password"
              >
                <template #prefix>
                  <el-icon aria-hidden="true"><Lock /></el-icon>
                </template>
              </el-input>
            </el-form-item>

            <el-button
              class="login-btn"
              type="primary"
              size="large"
              native-type="submit"
              :loading="loading"
              @click.stop.prevent="submitLogin"
            >
              <span v-if="!loading">{{ $t("login") }}</span>
              <span v-else>{{ $t("logining") }}</span>
            </el-button>
          </el-form>
        </div>
      </div>
    </main>

    <footer class="login-footer">
      <span>Copyright © {{ year }} {{ copyrightOwner }}</span>
    </footer>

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
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { User, Lock } from "@element-plus/icons-vue";
import { login, userInfo } from "@/api/index";
import Cookies from "js-cookie";
import util from "@/libs/util.js";
import verify from "@/components/verify";
import { setStore } from "@/libs/storage";
import { md5 } from "@/utils/md5.js";
import { useAppStore } from "@/stores/app";
import { loadSiteSettings, useSiteSettings } from "@/composables/useSiteSettings";

const router = useRouter();
const appStore = useAppStore();

const year = ref(new Date().getFullYear());
const { siteName, copyrightOwner } = useSiteSettings();
const domainLogo = ref("");
const logoError = ref(false);
const loading = ref(false);

const form = reactive({
  username: "",
  password: "",
  mobile: "",
  code: "",
});
const rules = {
  username: [{ required: true, message: "账号不能为空", trigger: "blur" }],
  password: [{ required: true, message: "密码不能为空", trigger: "blur" }],
};

const usernameLoginFormRef = ref(null);
const verifyRef = ref(null);

function applyFavicon(href) {
  if (!href) return;
  let link =
    document.querySelector("link[rel*='icon']") ||
    document.createElement("link");
  link.type = "image/x-icon";
  link.href = href;
  link.rel = "shortcut icon";
  document.getElementsByTagName("head")[0].appendChild(link);
}

function initSiteMetadata() {
  loadSiteSettings().then((data) => {
    if (!data) return;
    const { domainLogo: logo, domainIcon, siteName: name, website } = data;
    domainLogo.value = logo || "";
    logoError.value = false;
    const expirationTime = new Date().setHours(new Date().getHours() + 1);
    localStorage.setItem("icontitle_expiration_time", expirationTime);
    localStorage.setItem("icon", logo || "");
    localStorage.setItem("domainIcon", domainIcon || "");
    localStorage.setItem("title", name || "");
    localStorage.setItem("website", website || "");
    applyFavicon(domainIcon || logo);
    if (name) {
      window.document.title = `${name} - 运营后台`;
    }
  });
}

function hideVerify() {
  if (verifyRef.value) {
    verifyRef.value.show = false;
  }
}

function afterLogin(res) {
  const accessToken = res.result.accessToken;
  const refreshToken = res.result.refreshToken;
  setStore("accessToken", accessToken);
  setStore("refreshToken", refreshToken);
  userInfo()
    .then((infoRes) => {
      if (infoRes && infoRes.success && infoRes.result) {
        Cookies.set("userInfoManager", JSON.stringify(infoRes.result));
        appStore.setAvatarPath(infoRes.result.avatar);
        util.initRouter();
        appStore.setOpenedList();
        appStore.initCachePage();
        router.push({ name: "home_index" });
      } else {
        loading.value = false;
      }
    })
    .catch(() => {
      loading.value = false;
    });
}

function submitLogin() {
  if (loading.value) return;
  usernameLoginFormRef.value?.validate((valid) => {
    if (valid) {
      verifyRef.value?.init();
    }
  });
}

function verifyChange(con) {
  if (!con || !con.status) return;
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
  hideVerify();
}

onMounted(() => {
  initSiteMetadata();
});
</script>

<style lang="scss" scoped>
.login {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  min-height: 100vh;
  width: 100%;
  padding: 36px 24px 28px;
  overflow: hidden;
  background: #f4f5fc;
  color: #0f172a;
}

.prism-bg {
  position: absolute;
  inset: -14%;
  pointer-events: none;
  background:
    radial-gradient(circle at 22% 22%, rgba(129, 140, 248, 0.34) 0%, transparent 45%),
    radial-gradient(circle at 80% 20%, rgba(192, 132, 252, 0.26) 0%, transparent 42%),
    radial-gradient(circle at 76% 80%, rgba(56, 189, 248, 0.3) 0%, transparent 46%),
    radial-gradient(circle at 20% 84%, rgba(244, 114, 182, 0.2) 0%, transparent 42%);
  filter: blur(46px);
  animation: prismDrift 17s ease-in-out infinite alternate;
}

@keyframes prismDrift {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    transform: translate3d(-2%, 2%, 0) scale(1.04);
  }
}

.prism-band {
  position: absolute;
  width: 520px;
  height: 1200px;
  top: -160px;
  transform: rotate(24deg);
  pointer-events: none;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.34) 48%,
    rgba(255, 255, 255, 0.08) 100%
  );
  border-left: 1px solid rgba(255, 255, 255, 0.55);

  &.band-left {
    left: 10%;
  }

  &.band-right {
    right: 8%;
    width: 380px;
    opacity: 0.72;
  }
}

.login-topbar {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1180px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: 36px;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  user-select: none;
}

.brand-logo-img {
  max-height: 36px;
  max-width: 180px;
  width: auto;
  object-fit: contain;
  display: block;
}

.brand-emblem {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.brand-word {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #0f172a;
}

.login-main {
  position: relative;
  z-index: 3;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto 0;
  padding: 20px 0;
}

.prism-frame {
  width: 100%;
  max-width: 446px;
  padding: 8px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.42);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.82);
  box-shadow: 0 32px 72px rgba(49, 46, 129, 0.12);
}

.prism-card {
  padding: 38px 36px 34px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.96);
}

.login-intro {
  margin-bottom: 26px;

  .login-title {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #0f172a;
    line-height: 1.3;
  }

  .login-subtitle {
    margin: 7px 0 0;
    font-size: 13.5px;
    color: #64748b;
    line-height: 1.5;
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
    background-color: rgba(255, 255, 255, 0.92) !important;
    border-radius: 12px;
    box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.12) inset !important;
    transition: box-shadow 0.18s ease, background-color 0.18s ease;

    &:hover {
      box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.22) inset !important;
    }

    &.is-focus {
      background-color: #ffffff !important;
      box-shadow:
        0 0 0 1px #4f46e5 inset,
        0 0 0 4px rgba(79, 70, 229, 0.14) !important;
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
      caret-color: #4f46e5;
      transition: background-color 99999s ease-out;
    }
  }
}

.login-btn {
  width: 100%;
  height: 46px;
  margin-top: 6px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
  background: linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #3b82f6 100%);
  box-shadow: 0 12px 28px rgba(67, 56, 202, 0.28);
  transition: transform 0.12s ease, box-shadow 0.18s ease, filter 0.18s ease;

  &:hover,
  &:focus-visible {
    background: linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #3b82f6 100%);
    filter: brightness(1.06);
    box-shadow: 0 14px 32px rgba(67, 56, 202, 0.34);
  }

  &:active {
    transform: translateY(1px);
  }
}

.login-footer {
  position: relative;
  z-index: 3;
  font-size: 12px;
  color: #64748b;
  text-align: center;
}

.verify-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.36);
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

@media (max-width: 640px) {
  .login {
    padding: 24px 16px 20px;
  }

  .prism-frame {
    padding: 6px;
    border-radius: 24px;
  }

  .prism-card {
    padding: 28px 22px 26px;
    border-radius: 18px;
  }

  .prism-band.band-right {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .prism-bg {
    animation: none;
  }

  .login-btn,
  .login-form :deep(.el-input__wrapper) {
    transition: none;
  }
}
</style>
