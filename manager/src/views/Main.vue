<style lang="scss">
@import "./main.scss";
</style>
<template>
  <div class="main" :class="{ 'home-only': !menuList.length }">
    <a class="skip-to-main" href="#main-content">跳至主内容</a>
    <aside class="sidebar-menu-con menu-bar" aria-label="主导航">
      <shrinkable-menu />
    </aside>
    <header
      class="main-header-con"
      :class="{ 'has-tabs': setting.isUseTabsRouter }"
      :style="{ height: setting.isUseTabsRouter ? '106px' : '60px' }"
    >
      <div class="main-header">
        <div class="header-logo-con">
          <img alt="平台 Logo" :src="domainLogo" decoding="async" key="max-logo" @error="onLogoError" />
        </div>
        <div class="header-avator-con">
          <div class="flex flex-a-c user-module" style="height: 100%">
            <message-tip v-if="tipsMessage" :res="tipsMessage" />
            <div class="user-dropdown-menu-con" style="margin-left: 24px; display: flex; align-items: center; height: 100%">
              <el-row
                type="flex"
                justify="end"
                align="middle"
                class="user-dropdown-innercon"
              >
                <el-dropdown trigger="hover" @command="handleClickUserDropdown">
                  <button type="button" class="dropList" aria-label="管理员账号菜单">
                    <span class="main-user-name">{{ userInfo.nickName }}</span>
                    <el-avatar
                      :size="32"
                      :src="avatarLoadFailed ? '' : avatarPath"
                      class="header-user-avatar"
                      @error="onAvatarError"
                    >
                      <span v-if="avatarInitial" class="header-avatar-initial">{{ avatarInitial }}</span>
                      <el-icon v-else aria-hidden="true"><UserFilled /></el-icon>
                    </el-avatar>
                  </button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="personalCenter">
                        {{ $t("userCenter") }}
                      </el-dropdown-item>
                      <el-dropdown-item command="changePass">
                        {{ $t("changePass") }}
                      </el-dropdown-item>
                      <el-dropdown-item divided command="loginOut">
                        {{ $t("logout") }}
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </el-row>
            </div>
          </div>
        </div>
      </div>
      <div class="tags-con" v-if="setting.isUseTabsRouter">
        <tags-page-opened :pageTagsList="pageTagsList" />
      </div>
    </header>
    <main
      id="main-content"
      ref="singlePageConRef"
      class="single-page-con"
      tabindex="-1"
      :style="{
        top: setting.isUseTabsRouter ? '106px' : '60px',
        height: setting.isUseTabsRouter ? 'calc(100% - 116px)' : 'calc(100% - 70px)',
      }"
    >
      <div class="single-page">
        <router-view v-slot="{ Component }">
          <!-- 商品页签通过 query 同步；保持列表实例，避免切换页签时丢失搜索条件。 -->
          <component :is="Component" v-if="Component" :key="['managerGoods', 'manager-goods'].includes($route.name) ? $route.name : $route.fullPath" />
        </router-view>
      </div>
    </main>
    <circleLoading class="loading-position" v-show="loading" />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { UserFilled } from "@element-plus/icons-vue";
import shrinkableMenu from "./main-parts/shrinkable-menu/shrinkable-menu.vue";
import tagsPageOpened from "./main-parts/tags-page-opened.vue";
import messageTip from "./main-parts/message-tip.vue";
import circleLoading from "@/components/lili/circle-loading.vue";
import Cookies from "js-cookie";
import util from "@/libs/util.js";
import { getNoticePage, logout } from "@/api/index";
import config from "@/config/index.js";
import defaultLogo from "@/assets/logo.png";
import { setStore } from "@/libs/storage";
import { useAppStore } from "@/stores/app";
import { useUserStore } from "@/stores/user";
import { useSettingStore } from "@/stores/setting";

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();
const userStore = useUserStore();
const settingStore = useSettingStore();

const sliceNum = ref(5);
const userInfo = ref("");
const tipsMessage = ref("");
const domainLogo = ref("");
const singlePageConRef = ref(null);
const avatarLoadFailed = ref(false);

const setting = computed(() => settingStore.setting);
const loading = computed(() => appStore.loading);
const menuList = computed(() => appStore.menuList || []);
const pageTagsList = computed(() => appStore.pageOpenedList);
const avatarPath = computed(() => localStorage.avatorImgPath || "");
const avatarInitial = computed(() => {
  const name = String(userInfo.value?.nickName || userInfo.value?.username || "").trim();
  return name ? name.slice(0, 1) : "";
});

/** 头像外链加载失败时回退到首字/图标占位，避免白底空白 */
function onAvatarError() {
  avatarLoadFailed.value = true;
  return false;
}

function init() {
  const userInfoData = JSON.parse(Cookies.get("userInfoManager"));
  userInfo.value = userInfoData;
  checkTag(route.name);
  domainLogo.value = localStorage.getItem("icon") || defaultLogo;
  const link =
    document.querySelector("link[rel*='icon']") ||
    document.createElement("link");
  link.type = "image/x-icon";
  link.href = localStorage.getItem("domainIcon");
  link.rel = "shortcut icon";
  document.getElementsByTagName("head")[0].appendChild(link);
  window.document.title = localStorage.getItem("title") + " - 运营后台";
  getNoticePage({}).then((res) => {
    if (res.success) {
      tipsMessage.value = res.result;
      appStore.notices = res.result;
    }
  });
}

function handleClickUserDropdown(name) {
  if (name === "personalCenter") {
    util.openNewPage("personal-center");
    router.push({ name: "personal-center" });
  } else if (name === "changePass") {
    util.openNewPage("change-password");
    router.push({ name: "change_password" });
  } else if (name === "loginOut") {
    logout().then(() => {
      userStore.logout();
      appStore.setAdded(false);
      setStore("accessToken", "");
      setStore("refreshToken", "");
      router.push({ path: "/login" });
    });
  }
}

function checkTag(name) {
  const openpageHasTag = util.findOpenedPageIndex(
    pageTagsList.value,
    name,
    route.path
  ) >= 0;
  if (!openpageHasTag) {
    util.openNewPage(name, route.params || {}, route.query || {});
  }
}

function resize() {
  const currWidth = document.body.clientWidth;
  const count = currWidth / 300;
  sliceNum.value = count > 6 ? 6 : count;
}

function onLogoError(e) {
  if (e?.target && e.target.src !== defaultLogo) {
    e.target.src = defaultLogo;
  }
}

watch(
  () => route.name,
  (name) => {
    checkTag(name);
    localStorage.currentPageName = name;
  }
);

watch(
  () => route.fullPath,
  () => {
    if (singlePageConRef.value) {
      singlePageConRef.value.scrollTop = 0;
    }
  }
);

appStore.setOpenedList();

onMounted(() => {
  init();
  resize();
  window.addEventListener("resize", resize);
  appStore.setOpenedList();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", resize);
});
</script>
