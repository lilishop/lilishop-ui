<template>
  <el-breadcrumb separator=">" class="page-breadcrumb">
    <el-breadcrumb-item
      v-for="(item, idx) in items"
      :key="idx"
    >
      <router-link
        v-if="idx < items.length - 1 && item.target"
        v-slot="{ href }"
        :to="item.target"
        custom
      >
        <a :href="href" class="bc-link" @click="handleBreadcrumbClick($event, item.target)">
          {{ item.title }}
        </a>
      </router-link>
      <span
        v-else
        :class="{ 'is-current': idx === items.length - 1 }"
        :aria-current="idx === items.length - 1 ? 'page' : undefined"
      >
        {{ item.title }}
      </span>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { otherRouter } from "@/router/router";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "pageBreadcrumb" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const stripLayout = (name) => (name || "").replace(/__layout$/, "");

// 详情/二级页面归属的「列表/父页面」name 映射
const PARENT_MAP = {
  "member-detail": "memberList",
  "order-detail": "orderList",
  "after-order-detail": "afterSale",
  "order-complaint-detail": "orderComplaint",
  "shop-detail": "shopList",
  "shop-operation": "shopList",
  "bill-detail": "bill",
  "goods-detail": "manager-goods",
  "goods-parameter-edit": "goods-parameter",
  "add-points-goods": "manager-points-goods",
  "edit-points-goods": "manager-points-goods",
  "coupon-receive": "manager-coupon",
  "add-platform-coupon": "manager-coupon",
  "edit-platform-coupon": "manager-coupon",
  "add-coupon-activity": "manager-coupon-activity",
  "edit-coupon-activity": "manager-coupon-activity",
  "coupon-activity-info": "manager-coupon-activity",
  "pintuan-goods": "manager-pintuan",
  "full-discount-detail": "manager-full-discount",
  "manager-seckill-add": "manager-seckill",
  "add-kanJia-activity-goods": "manager-kanjia",
  "edit-kanJia-activity-goods": "manager-kanjia",
  "add-gift-card-cash-activity": "manager-gift-card-cash",
  "edit-gift-card-cash-activity": "manager-gift-card-cash",
  "gift-card-cash-records": "manager-gift-card-cash",
  "gift-card-cash-batch-credentials": "manager-gift-card-cash",
};

const findFirstLeaf = (group) => {
  if (!group || !Array.isArray(group.children) || !group.children.length) {
    return null;
  }
  const first = group.children.find((c) => c && c.name) || group.children[0];
  return stripLayout(first?.name) || null;
};

const items = computed(() => {
  if (!route || !route.name || route.name === "home_index") {
    return [{ title: "首页" }];
  }
  return buildChain(stripLayout(route.name));
});

function go(target) {
  if (!target || !target.name) return;
  if (route.name === target.name) return;
  router.push(target);
}

/**
 * 保留修饰键/中键新标签打开行为，普通左键点击时执行站内路由跳转。
 * @param {MouseEvent} event 点击事件
 * @param {object} target 路由目标
 */
function handleBreadcrumbClick(event, target) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  go(target);
}

function findInMenu(name) {
  const menuList = appStore.menuList || [];
  for (const grp of menuList) {
    for (const child of grp.children || []) {
      if (stripLayout(child.name) === name) {
        return { group: grp, child };
      }
    }
  }
  return null;
}

function routerEntry(name) {
  if (Array.isArray(otherRouter.children)) {
    return otherRouter.children.find((c) => c.name === name);
  }
  return null;
}

function topItem() {
  const navList = appStore.navList || [];
  const menuList = appStore.menuList || [];
  const currNavTitle = appStore.currNavTitle;
  const firstName = route.meta && route.meta.firstRouterName;

  let topTitle = currNavTitle;
  if (firstName) {
    const top = navList.find((n) => n.name === firstName);
    if (top) topTitle = top.title;
  }
  if (!topTitle) return null;

  let target = null;
  if (menuList && menuList.length) {
    const leafName = findFirstLeaf(menuList[0]);
    if (leafName) target = { name: leafName };
  }
  return { title: topTitle, target };
}

function buildChain(name, depth = 0) {
  if (depth > 6) return [];

  const inMenu = findInMenu(name);
  if (inMenu) {
    const list = [];
    const top = topItem();
    if (top) list.push(top);
    const groupLeaf = findFirstLeaf(inMenu.group);
    list.push({
      title: inMenu.group.title,
      target: groupLeaf ? { name: groupLeaf } : null,
    });
    list.push({ title: inMenu.child.title });
    return list;
  }

  const parentName = PARENT_MAP[name];
  const entry = routerEntry(name);
  const selfTitle = entry?.title
    ? entry.title
    : (route.meta && route.meta.title
        ? String(route.meta.title).replace(/\s*-\s*.+$/, "")
        : "");

  if (parentName) {
    const parentChain = buildChain(parentName, depth + 1).map(
      (it, idx, arr) =>
        idx === arr.length - 1
          ? { title: it.title, target: { name: parentName } }
          : it
    );
    if (selfTitle) parentChain.push({ title: selfTitle });
    return parentChain;
  }

  const list = [];
  const top = topItem();
  if (top) list.push(top);
  if (selfTitle) list.push({ title: selfTitle });
  return list;
}
</script>

<style lang="scss" scoped>
.page-breadcrumb {
  padding: 0 !important;
  margin: 0 !important;
  line-height: 44px;
  font-size: 14px;
  display: flex;
  align-items: center;

  :deep(.el-breadcrumb__item) {
    .el-breadcrumb__inner {
      color: #606266;
      font-weight: 400;
    }

    &:first-child {
      margin-left: 0 !important;
      padding-left: 0 !important;
    }
  }

  .bc-link {
    color: #606266;
    cursor: pointer;
    text-decoration: none;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid var(--el-color-primary);
      outline-offset: 2px;
      border-radius: 2px;
    }
  }

  .is-current {
    color: $theme_color;
    font-weight: 500;
  }
}
</style>
