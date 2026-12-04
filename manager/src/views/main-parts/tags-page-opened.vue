<template>
  <div
    ref="scrollCon"
    @DOMMouseScroll="handlescroll"
    @mousewheel="handlescroll"
    class="tags-outer-scroll-con"
  >
    <ul
      v-show="visible"
      role="menu"
      aria-label="页面标签操作"
      :style="{ left: contextMenuLeft + 'px', top: contextMenuTop + 'px' }"
      class="contextmenu"
    >
      <li
        v-for="(item, key) of actionList"
        :key="key"
        role="none"
      >
        <button
          type="button"
          role="menuitem"
          class="contextmenu-btn"
          @click="handleTagsOption(key)"
        >
          {{ item }}
        </button>
      </li>
    </ul>
    <div
      ref="scrollBody"
      role="tablist"
      aria-label="已打开页面标签"
      class="tags-inner-scroll-body"
      :style="{ left: tagBodyLeft + 'px' }"
    >
      <el-tag
        v-for="item in pageTagsList"
        :key="item.name"
        :closable="item.name !== 'home_index'"
        :type="tagType(item)"
        :effect="isActive(item) ? 'dark' : 'plain'"
        role="tab"
        tabindex="0"
        :aria-selected="isActive(item)"
        class="page-tag"
        size="large"
        @close="closePage($event, item.name)"
        @click="linkTo(item)"
        @keydown.enter="linkTo(item)"
        @keydown.space.prevent="linkTo(item)"
        @contextmenu.prevent="contextMenu(item, $event)"
      >
        {{ itemTitle(item) }}
      </el-tag>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useAppStore } from "@/stores/app";
import util from "@/libs/util.js";

defineOptions({ name: "tagsPageOpened" });

const props = defineProps({
  pageTagsList: Array,
  beforePush: {
    type: Function,
    default: () => true,
  },
});

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const appStore = useAppStore();

const currentPageName = ref(route.name);
const tagBodyLeft = ref(0);
const visible = ref(false);
const contextMenuLeft = ref(0);
const contextMenuTop = ref(0);
const actionList = {
  others: "关闭其他",
  clearAll: "关闭所有",
};

const scrollCon = ref(null);
const scrollBody = ref(null);

const isActive = (item) => {
  const target = item.children ? item.children[0] : item;
  return util.isSameRoutePage(target, {
    name: currentPageName.value,
    path: route.path,
  });
};

const tagType = (item) => {
  return isActive(item) ? "primary" : "info";
};

const itemTitle = (item) => {
  if (typeof item.title === "object") {
    return t(item.title.i18n);
  }
  return item.title || item.meta?.title;
};

const closePage = (event, name) => {
  let pageOpenedList = appStore.pageOpenedList;
  let lastPageObj = pageOpenedList[0];
  if (currentPageName.value === name) {
    const len = pageOpenedList.length;
    for (let i = 1; i < len; i++) {
      if (pageOpenedList[i].name === name) {
        lastPageObj =
          i < len - 1 ? pageOpenedList[i + 1] : pageOpenedList[i - 1];
        break;
      }
    }
  } else if (event && event.target) {
    const tagWidth = event.target.parentNode?.offsetWidth || 0;
    tagBodyLeft.value = Math.min(tagBodyLeft.value + tagWidth, 0);
  }
  appStore.removeTag(name);
  appStore.closePage(name);
  pageOpenedList = appStore.pageOpenedList;
  localStorage.pageOpenedList = JSON.stringify(pageOpenedList);
  if (currentPageName.value === name) {
    linkTo(lastPageObj);
  }
};

const linkTo = (item) => {
  const target = item.children ? item.children[0] : item;
  if (util.isSameRoutePage(target, route)) return;
  if (!props.beforePush(item)) return;

  const routerObj = { name: item.name };
  if (item.argu) routerObj.params = item.argu;
  if (item.query) routerObj.query = item.query;

  if (item.name && router.hasRoute(item.name)) {
    router.push(routerObj);
    return;
  }

  const path = target.path || item.path;
  if (path) {
    router.push({
      path: path.startsWith("/") ? path : `/${path}`,
      query: item.query,
    });
  }
};

const handlescroll = (e) => {
  const type = e.type;
  let delta = 0;
  if (type === "DOMMouseScroll" || type === "mousewheel") {
    delta = e.wheelDelta ? e.wheelDelta : -(e.detail || 0) * 40;
  }
  let left = 0;
  if (delta > 0) {
    left = Math.min(0, tagBodyLeft.value + delta);
  } else if (
    scrollCon.value.offsetWidth - 100 <
    scrollBody.value.offsetWidth
  ) {
    if (
      tagBodyLeft.value <
      -(scrollBody.value.offsetWidth - scrollCon.value.offsetWidth + 100)
    ) {
      left = tagBodyLeft.value;
    } else {
      left = Math.max(
        tagBodyLeft.value + delta,
        scrollCon.value.offsetWidth -
          scrollBody.value.offsetWidth -
          100
      );
    }
  } else {
    tagBodyLeft.value = 0;
  }
  tagBodyLeft.value = left;
};

const handleTagsOption = (type) => {
  if (type === "clearAll") {
    appStore.clearAllTags();
    router.push({ name: "home_index" });
  } else {
    appStore.clearOtherTags(route.name);
  }
  tagBodyLeft.value = 0;
};

const contextMenu = (item, e) => {
  visible.value = true;
  const offsetLeft = scrollCon.value.getBoundingClientRect().left;
  contextMenuLeft.value = e.clientX - offsetLeft + 10;
  contextMenuTop.value = e.clientY - 64;
};

const closeMenu = () => {
  visible.value = false;
};

/**
 * 右键菜单打开时支持按 Escape 键关闭。
 * @param {KeyboardEvent} e 键盘事件
 */
const handleMenuKeydown = (e) => {
  if (e.key === "Escape") {
    closeMenu();
  }
};

watch(
  () => route.name,
  (name) => {
    currentPageName.value = name;
  }
);

watch(visible, (value) => {
  if (value) {
    document.body.addEventListener("click", closeMenu);
    window.addEventListener("keydown", handleMenuKeydown);
  } else {
    document.body.removeEventListener("click", closeMenu);
    window.removeEventListener("keydown", handleMenuKeydown);
  }
});

onBeforeUnmount(() => {
  document.body.removeEventListener("click", closeMenu);
  window.removeEventListener("keydown", handleMenuKeydown);
});
</script>

<style lang="scss">
@import "@/views/main.scss";
.contextmenu {
  position: absolute;
  margin: 0;
  padding: 5px 0;
  background: #fff;
  z-index: 11000;
  list-style-type: none;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
  li {
    margin: 0;
    padding: 0;
  }
  .contextmenu-btn {
    display: block;
    width: 100%;
    padding: 5px 15px;
    border: 0;
    background: transparent;
    color: #303133;
    font: inherit;
    text-align: left;
    cursor: pointer;
    &:hover {
      background: rgba($color: $theme_color, $alpha: 0.1);
    }
    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: -2px;
    }
  }
}
.page-tag {
  margin-right: 8px;
  cursor: pointer;
  height: 28px;
  padding: 0 12px;
  border-radius: 4px;
  font-size: 13px;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;

  &.el-tag--info.el-tag--plain {
    color: #606266;
    border-color: #dcdfe6;
    background-color: #fff;
  }

  &.el-tag--info.el-tag--plain .el-tag__close {
    color: #606266;

    &:hover {
      color: #303133;
      background-color: transparent;
    }
  }

  & + .page-tag {
    margin-left: 0;
  }

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 2px;
  }

  .el-tag__close {
    margin-left: 6px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .page-tag {
    transition: none;
  }
}
</style>
