<template>
  <div id="main" class="app-main">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import Cookies from "js-cookie";
import util from "@/libs/util";
import { getStore } from "@/libs/storage";
import { getCategoryTree } from "@/api/goods.js";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "App" });

const route = useRoute();
const appStore = useAppStore();

onMounted(() => {
  // 需同时具备有效登录态且不在登录页，避免残留旧 accessToken 在 /login 触发鉴权报错
  const loggedIn = Boolean(getStore("accessToken") && Cookies.get("userInfoSeller"));
  if (loggedIn && route.name !== "login") {
    util.bootstrapDynamicRoutesFromCache();
    util.initRouter();
    appStore.setOpenedList();
    if (!localStorage.getItem("category")) {
      getCategoryTree()
        .then((res) => {
          if (res.success && Array.isArray(res.result)) {
            localStorage.setItem("category", JSON.stringify(res.result));
          }
        })
        .catch(() => {});
    }
  }
});
</script>

<style>
html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: #f0f0f0;
  font-size: 14px;
}

.app-main {
  width: 100%;
  height: 100%;
}

.br button {
  margin-right: 5px;
}

.operation button {
  margin-right: 5px;
}

.tox-notifications-container {
  display: none !important;
}
</style>
