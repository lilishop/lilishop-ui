<template>
    <nav class="shadow-box" aria-label="快捷导航">
        <button type="button" class="shadow-item flex flex-a-c flex-j-c" v-for="(item,index) in iconList" @click="handleClickIcon(item)" :key="index">
          <img class="icon" :src="getIconUrl(item.icon)" width="20" height="20" alt="">
          <div class="shadow-label">{{item.label}}</div>
          <div class="line" aria-hidden="true" v-if="iconList.length-1 !=index"></div>
        </button>
    </nav>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getIconUrl } from "@/assets/iconfont/iconMap";
import storage from "@/plugins/storage.js";

defineOptions({ name: "fixed-index" });

const route = useRoute();
const router = useRouter();

const iconList = ref([
  {
    icon:"user",
    label:"会员中心",
    path:"/home",
    requireLogin: true,
  },
  {
    icon:"carts",
    label:"购物车",
    path:"/cart",
    requireLogin: true,
  },
  {
    icon:"notification",
    label:"消息",
    path:"/home/MsgList",
    requireLogin: true,
  },
  {
    icon:"collage",
    label:"收藏",
    path:"/home/Favorites",
    requireLogin: true,
  },
  {
    icon:"back",
    label:"顶部",
    path:"back"
  },
]);
let isScrolling = false;
let timeoutId = 0;

/** 用户主动滚轮滚动时中止平滑回顶动画 */
function handleWheel() {
  if (isScrolling) {
    window.cancelAnimationFrame(timeoutId);
    isScrolling = false;
  }
}

onMounted(() => {
  window.addEventListener('wheel', handleWheel, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('wheel', handleWheel);
  if (timeoutId) {
    window.cancelAnimationFrame(timeoutId);
    timeoutId = 0;
  }
  isScrolling = false;
});

function scrollToTop() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, 0);
    isScrolling = false;
    return;
  }
  const c = document.documentElement.scrollTop || document.body.scrollTop;
  if (c > 0) {
    timeoutId = window.requestAnimationFrame(scrollToTop);
    window.scrollTo(0, c - c / 4);
    isScrolling = true;
  } else {
    isScrolling = false;
  }
}
function isLoggedIn () {
  const rawUserInfo = storage.getItem('userInfo');
  if (rawUserInfo) {
    try {
      return !!JSON.parse(rawUserInfo).username;
    } catch {
      return false;
    }
  }
  return !!storage.getItem('accessToken');
}
function goLogin (rePath) {
  router.push({
    path: '/login',
    query: {
      rePath,
      query: JSON.stringify(route.query || {}),
    },
  });
}
function handleClickIcon (val) {
  if (val.path === 'back') {
    scrollToTop();
    return;
  }
  if (val.requireLogin && !isLoggedIn()) {
    goLogin(val.path);
    return;
  }
  router.push(val.path);
}
</script>

<style scoped lang="scss">
.shadow-box{
  width: 64px;
  height: 354px;
  border-radius: 10px;
  opacity: 1;

  background: #FFFFFF;

  box-shadow: 0px 1px 10px 0px rgba(154, 154, 154, 0.5);
}
.shadow-label{
  font-size: 13px;
  font-weight: normal;
  line-height: 16px;
  text-align: center;
  letter-spacing: 0px;
  color: #666666;
}
.icon{
  margin-top: 15px;
  width: 20px;
  height: 20px;
  margin-bottom: 5px;
}
.shadow-item{
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  cursor: pointer;
  flex-direction: column;
  height: 70px;
  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
    border-radius: 6px;
  }
  >.line{
    width: 34px;
    height: 1px;
    opacity: 1;
    margin-top: 17px;
    border: 0.7px solid #EAEAEA;
  }
}
</style>
