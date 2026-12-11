<template>
  <aside class="store-side" v-if="storeId">
    <div class="store-card">
      <button type="button" class="store-head" @click="goStore">
        <img
          v-if="store.storeLogo && !logoError"
          class="store-logo"
          :src="store.storeLogo"
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
          :alt="storeName"
          @error="logoError = true"
        />
        <span v-else class="store-logo store-logo-fallback" aria-hidden="true">{{ storeInitial }}</span>
        <div class="store-head-text">
          <p class="store-name">
            <span v-if="isSelfOperated" class="store-self">自营</span>
            <span class="store-name-text">{{ storeName }}</span>
          </p>
        </div>
      </button>

      <div class="store-scores">
        <div class="score-item">
          <span class="score-label">描述</span>
          <span class="score-value">{{ formatScore(store.descriptionScore) }}</span>
        </div>
        <div class="score-item">
          <span class="score-label">服务</span>
          <span class="score-value">{{ formatScore(store.serviceScore) }}</span>
        </div>
        <div class="score-item">
          <span class="score-label">物流</span>
          <span class="score-value">{{ formatScore(store.deliveryScore) }}</span>
        </div>
      </div>

      <div class="store-actions">
        <button type="button" class="store-btn" @click="contact">联系客服</button>
        <button
          type="button"
          class="store-btn"
          :class="{ 'is-on': collected }"
          :aria-pressed="collected"
          :disabled="collecting"
          @click="toggleCollect"
        >
          {{ collected ? "已收藏" : "收藏店铺" }}
        </button>
      </div>
      <button type="button" class="enter-store" @click="goStore">进店逛逛</button>
    </div>

    <div class="recommend-card" v-if="recommends.length">
      <h3 class="recommend-title">店铺推荐</h3>
      <button
        type="button"
        class="recommend-item"
        v-for="item in recommends"
        :key="item.id"
        @click="goGoods(item)"
      >
        <img class="recommend-img" :src="item.thumbnail || item.small" loading="lazy" decoding="async" alt="" />
        <div class="recommend-info">
          <p class="recommend-name">{{ item.goodsName }}</p>
          <div class="recommend-meta">
            <p class="recommend-price">{{ $filters.unitPrice(item.price, "¥") }}</p>
            <span class="recommend-sales">销量 {{ item.buyCount || 0 }}</span>
          </div>
        </div>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { goodsList } from "@/api/goods";
import { getStoreById } from "@/api/shopentry";
import { cancelStoreCollect, collectStore, isStoreCollection } from "@/api/member";
import { getIMDetail } from "@/api/common";
import { getMemberMsg } from "@/api/login";
import storage from "@/plugins/storage.js";

defineOptions({ name: "StoreSide" });

const props = defineProps({
  storeId: {
    type: [String, Number],
    default: "",
  },
  goodsId: {
    type: [String, Number],
    default: "",
  },
  skuId: {
    type: [String, Number],
    default: "",
  },
  categoryPath: {
    type: String,
    default: "",
  },
  storeNameFallback: {
    type: String,
    default: "",
  },
});

const route = useRoute();
const router = useRouter();

const store = ref({});
const logoError = ref(false);
const collected = ref(false);
const collecting = ref(false);
const recommends = ref([]);
// 原 talkIm mixin 的 IM 链接
const IMLink = ref("");

const storeName = computed(() => {
  return store.value.storeName || props.storeNameFallback || "店铺";
});
const storeInitial = computed(() => {
  return storeName.value.slice(0, 1);
});
// 自营标记后端可能是 true、1 或 "1"
const isSelfOperated = computed(() => {
  const flag = store.value.selfOperated;
  return flag === true || flag === 1 || flag === "1";
});

watch(
  () => props.storeId,
  (id) => {
    if (!id) return;
    logoError.value = false;
    loadStore(id);
    loadRecommend(id);
    loadCollected(id);
  },
  { immediate: true }
);

// 没有评分或小于等于 0 时按满分展示
function formatScore(value) {
  const score = Number(value);
  if (!Number.isFinite(score) || score <= 0) return "5.00";
  return score.toFixed(2);
}

function loadStore(id) {
  getStoreById(id).then((res) => {
    if (res.success && res.result) store.value = res.result;
  }).catch((err) => {
    console.warn('获取店铺信息失败', err);
  });
}

/** 从商品分类路径提取二级（兜底一级）分类 ID */
function resolveCategoryId(path) {
  if (typeof path !== "string" || !path.trim()) return "";
  const parts = path.split(",").map((p) => p.trim()).filter(Boolean);
  return parts.length >= 2 ? parts[1] : parts[0] || "";
}

/** 按商品 SPU 去重并排除当前正在浏览的商品，最多保留 limit 条 */
function mergeUniqueRecommends(existing, incoming, excludeGoodsId, limit = 4) {
  const exclude = excludeGoodsId != null ? String(excludeGoodsId) : "";
  const seen = new Set(existing.map((it) => String(it.goodsId || it.id || "")));
  const result = [...existing];
  for (const item of incoming || []) {
    if (!item) continue;
    const gid = String(item.goodsId || item.id || "");
    if ((exclude && gid === exclude) || (gid && seen.has(gid))) continue;
    if (gid) seen.add(gid);
    result.push(item);
    if (result.length >= limit) break;
  }
  return result;
}

/** 优先展示店铺精选推荐，不足 4 条时依次用店内同品类商品与热销商品补齐 */
async function loadRecommend(id) {
  try {
    const recRes = await goodsList({
      storeId: id,
      recommend: true,
      pageNumber: 1,
      pageSize: 12,
    });
    let picked = mergeUniqueRecommends(
      [],
      (recRes.success && recRes.result && recRes.result.records) || [],
      props.goodsId,
      4
    );

    if (picked.length < 4) {
      const categoryId = resolveCategoryId(props.categoryPath);
      if (categoryId) {
        const cateRes = await goodsList({
          storeId: id,
          categoryId,
          pageNumber: 1,
          pageSize: 12,
          sort: "buyCount",
          order: "desc",
        });
        picked = mergeUniqueRecommends(
          picked,
          (cateRes.success && cateRes.result && cateRes.result.records) || [],
          props.goodsId,
          4
        );
      }
    }

    if (picked.length < 4) {
      const hotRes = await goodsList({
        storeId: id,
        pageNumber: 1,
        pageSize: 12,
        sort: "buyCount",
        order: "desc",
      });
      picked = mergeUniqueRecommends(
        picked,
        (hotRes.success && hotRes.result && hotRes.result.records) || [],
        props.goodsId,
        4
      );
    }

    recommends.value = picked;
  } catch {
    // 推荐商品为可选数据，加载失败时静默
  }
}

// 同时有 token 和用户信息才查收藏，避免残留 userInfo 触发登录跳转
function loadCollected(id) {
  if (!storage.getItem("accessToken") || !storage.getItem("userInfo")) return;
  isStoreCollection("STORE", id).then((res) => {
    if (res.success && res.result) collected.value = true;
  }).catch(() => {
    // 收藏状态为可选数据，失败时静默
  });
}

function goStore() {
  router.push({ path: "/merchant", query: { id: props.storeId } });
}

// 推荐商品新开详情页，店铺页仍在当前页打开
function goGoods(item) {
  const href = router.resolve({
    path: "/goodsDetail",
    query: { skuId: item.id, goodsId: item.goodsId },
  }).href;
  window.open(href, "_blank", "noopener,noreferrer");
}

// 原 talkIm mixin 的登录提示
function promptLogin() {
  Modal.confirm({
    title: "温馨提示",
    content: "请登录后执行此操作",
    okText: "立即登录",
    cancelText: "取消",
    onOk: () => {
      router.push({
        path: "/login",
        query: {
          rePath: route.path,
          query: JSON.stringify(route.query || {}),
        },
      });
    },
  });
}

// 获取im信息（原 talkIm mixin）
async function getIMDetailMethods() {
  let res = await getIMDetail();
  if (res.success) {
    IMLink.value = res.result;
  }
}

// 跳转im客服（原 talkIm mixin；本组件无 storeMsg，mixin 的 storeMsg?.storeId 兜底恒为 undefined，等价于直接用传入的 id）
async function IMService(id, goodsId, skuId) {
  if (!storage.getItem("accessToken")) {
    promptLogin();
    return;
  }

  try {
    await getIMDetailMethods();
    if (!IMLink.value) {
      Message.warning("当前暂未配置在线客服");
      return;
    }
    const userInfo = await getMemberMsg();
    if (!userInfo || !userInfo.success) {
      promptLogin();
      return;
    }

    const accessToken = storage.getItem("accessToken");
    const storeId = id;
    const baseUrl = `${IMLink.value}?token=${encodeURIComponent(accessToken)}&id=${encodeURIComponent(storeId || "")}`;

    if (goodsId && skuId) {
      window.open(
        `${baseUrl}&goodsId=${encodeURIComponent(goodsId)}&skuId=${encodeURIComponent(skuId)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.open(baseUrl, "_blank", "noopener,noreferrer");
    }
  } catch {
    // token 过期等场景由 request 拦截器处理；未登录时避免未捕获异常
    if (!storage.getItem("accessToken")) {
      promptLogin();
    }
  }
}

function contact() {
  IMService(props.storeId, props.goodsId, props.skuId);
}

// 未登录先去登录，并带回当前商品页；加防连点锁避免重复提交
async function toggleCollect() {
  if (collecting.value || !props.storeId) return;
  if (!storage.getItem("accessToken") || !storage.getItem("userInfo")) {
    router.push({
      path: "/login",
      query: {
        rePath: route.path,
        query: JSON.stringify(route.query || {}),
      },
    });
    return;
  }
  collecting.value = true;
  try {
    if (collected.value) {
      const cancel = await cancelStoreCollect("STORE", props.storeId);
      if (cancel && cancel.success) {
        collected.value = false;
        Message.success("已取消收藏");
      }
      return;
    }
    const res = await collectStore("STORE", props.storeId);
    if (res && (res.success || res.code === 200)) {
      collected.value = true;
      Message.success("收藏店铺成功，可以前往个人中心我的收藏查看");
    }
  } catch (err) {
    const msg = err?.message || err?.data?.message || "";
    if (msg.includes("重复收藏")) {
      collected.value = true;
    }
  } finally {
    collecting.value = false;
  }
}
</script>

<style scoped lang="scss">
.store-side {
  width: 260px;
  flex-shrink: 0;
  position: sticky;
  top: 16px;
}

.store-card,
.recommend-card {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
}

.store-card {
  padding: 16px;
}

.store-head {
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 4px;
  }
}

.store-logo {
  width: 64px;
  height: 64px;
  border-radius: 4px;
  object-fit: cover;
  border: 1px solid #f0f0f0;
  flex-shrink: 0;
  background: #fafafa;
}

.store-logo-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: $theme_color;
  font-size: 18px;
  font-weight: 600;
}

.store-head-text {
  width: 100%;
  text-align: center;
}

.store-name {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 0;
  color: #171A26;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.store-name-text {
  min-width: 0;
}

.store-self {
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, #{$theme_color} 10%, #fff);
  color: $theme_color;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
}

.store-scores {
  display: flex;
  margin-top: 14px;
  padding: 10px 0;
  border-top: 1px solid #f5f5f5;
  border-bottom: 1px solid #f5f5f5;
}

.score-item {
  flex: 1;
  text-align: center;
}

.score-label {
  display: block;
  color: #606266;
  font-size: 12px;
  line-height: 18px;
}

.score-value {
  display: block;
  margin-top: 2px;
  color: $theme_color;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.store-actions {
  display: flex;
  gap: 8px;
  margin-top: 14px;
}

.store-btn,
.enter-store {
  border: 1px solid #eee;
  background: #fff;
  color: #171A26;
  font-size: 13px;
  line-height: 32px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    color: $theme_color;
    border-color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.store-btn {
  flex: 1;
}

.store-btn.is-on {
  color: $theme_color;
  border-color: $theme_color;
  background: #fff5f4;
}

.enter-store {
  width: 100%;
  margin-top: 8px;
}

.recommend-card {
  margin-top: 12px;
  padding: 14px 14px 6px;
}

.recommend-title {
  margin: 0 0 8px;
  color: #171a26;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.recommend-item {
  width: 100%;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 0 12px;
  cursor: pointer;

  & + & {
    border-top: 1px solid #f2f4f7;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 4px;
  }

  &:hover .recommend-name {
    color: $theme_color;
  }
}

.recommend-img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 6px;
  background: #f7f8fa;
}

.recommend-info {
  min-width: 0;
}

.recommend-name {
  margin: 0;
  color: #171a26;
  font-size: 13px;
  line-height: 19px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.recommend-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}

.recommend-price {
  margin: 0;
  color: $theme_color;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}

.recommend-sales {
  flex-shrink: 0;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

@media (prefers-reduced-motion: reduce) {
  .recommend-name {
    transition: none;
  }
}
</style>
