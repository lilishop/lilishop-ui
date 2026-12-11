<template>
  <div class="wrapper">
    <TopBar></TopBar>
    <SearchHeader @search="handleSearch"></SearchHeader>

    <main class="container">
      <!-- 工具栏：排序 + 筛选 -->
      <div class="store-tool">
        <div class="store-sort" role="group" aria-label="店铺排序">
          <button
            type="button"
            v-for="(item, index) in sortTools"
            :key="item.value"
            class="store-sort-item"
            :class="{ active: index === sortIndex }"
            :aria-pressed="index === sortIndex"
            @click="changeSort(index)"
          >
            {{ item.title }}
          </button>
        </div>
        <div class="store-tool-right">
          <span class="store-total-text" aria-live="polite">
            <template v-if="params.storeName">
              “<span class="keyword">{{ params.storeName }}</span>”
            </template>
            共找到 <span class="num">{{ formatCount(total) }}</span> 家店铺
          </span>
          <span class="tool-divider" aria-hidden="true"></span>
          <el-checkbox v-model="selfOnly" @change="changeSelfOnly">只看自营</el-checkbox>
        </div>
      </div>

      <!-- 首次加载骨架屏 -->
      <div v-if="loading && storeList.length === 0" class="store-skeleton-list" aria-busy="true">
        <div v-for="n in 2" :key="n" class="store-skeleton-card">
          <el-skeleton :rows="3" animated />
        </div>
      </div>

      <!-- 加载失败提示 -->
      <div v-else-if="loadError" class="store-state-box">
        <p class="state-title">店铺列表加载失败，请稍后重试</p>
        <button type="button" class="state-action-btn" @click="getStoreList">重新加载</button>
      </div>

      <!-- 空态 -->
      <div v-else-if="searched && !loading && storeList.length === 0" class="store-state-box">
        <empty :_Title="emptyTitle" />
        <button
          v-if="params.storeName || selfOnly"
          type="button"
          class="state-action-btn"
          @click="resetFilters"
        >
          查看全部店铺
        </button>
      </div>

      <!-- 店铺列表 -->
      <div v-else class="store-list" :class="{ 'is-refreshing': loading }">
        <article v-for="store in storeList" :key="store.id" class="store-item">
          <!-- 店铺信息 -->
          <div class="store-info">
            <button
              type="button"
              class="store-logo"
              :aria-label="'进入店铺 ' + (store.storeName || '')"
              @click="goShopPage(store.id)"
            >
              <img
                v-if="store.storeLogo"
                :src="store.storeLogo"
                :alt="store.storeName"
                width="72"
                height="72"
                loading="lazy"
                decoding="async"
                @error="handleLogoError"
              />
              <span v-else class="store-logo-text" aria-hidden="true">{{ (store.storeName || '店').slice(0, 1) }}</span>
            </button>

            <div class="store-meta">
              <div class="store-title-row">
                <button type="button" class="store-name" @click="goShopPage(store.id)">
                  <span class="store-name-text" :title="store.storeName">
                    <template v-for="(part, pIdx) in highlightParts(store.storeName)" :key="pIdx">
                      <em v-if="part.match" class="hl">{{ part.text }}</em>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </span>
                </button>
                <span v-if="store.selfOperated" class="store-self-text">自营</span>
              </div>

              <!-- 与排序维度对齐的核心决策指标 -->
              <div class="store-metrics">
                <span class="metric-item" :class="{ 'is-highlight': params.sort === 'serviceScore' }">
                  <span class="metric-label">评分</span>
                  <span class="metric-val">{{ formatScore(store.serviceScore) }}</span>
                </span>
                <span class="metric-dot" aria-hidden="true">·</span>
                <span class="metric-item" :class="{ 'is-highlight': params.sort === 'goodsNum' }">
                  <span class="metric-label">商品</span>
                  <span class="metric-val">{{ formatCount(store.goodsNum) }}</span>
                </span>
                <span class="metric-dot" aria-hidden="true">·</span>
                <span class="metric-item" :class="{ 'is-highlight': params.sort === 'collectionNum' }">
                  <span class="metric-label">收藏</span>
                  <span class="metric-val">{{ formatCount(store.collectionNum) }}</span>
                </span>
              </div>

              <!-- 辅助信息：地区 + 工商资质 -->
              <div class="store-sub-meta">
                <span class="store-region" :title="formatRegion(store.storeAddressPath, false)">
                  {{ formatRegion(store.storeAddressPath, true) }}
                </span>
                <span class="sub-dot" aria-hidden="true">·</span>
                <button type="button" class="licence-btn" @click.stop="openLicence(store)">工商资质</button>
              </div>

              <!-- 操作按钮 -->
              <div class="store-ops">
                <button type="button" class="btn-enter" @click="goShopPage(store.id)">进入店铺</button>
                <button
                  type="button"
                  class="btn-collect"
                  :class="{ 'is-collected': collectedMap[store.id] }"
                  :aria-pressed="!!collectedMap[store.id]"
                  :disabled="!!collectingMap[store.id]"
                  @click="toggleCollect(store)"
                >
                  {{ collectedMap[store.id] ? '已收藏' : '收藏店铺' }}
                </button>
              </div>
            </div>
          </div>

          <!-- 店铺热销商品 -->
          <div class="store-goods">
            <template v-if="goodsMap[store.id] && goodsMap[store.id].length">
              <button
                type="button"
                v-for="goods in goodsMap[store.id]"
                :key="goods.id"
                class="store-goods-item"
                @click="goGoodsDetail(goods.id, goods.goodsId)"
              >
                <div class="store-goods-img">
                  <GoodsThumb :src="goods.thumbnail || goods.small" :alt="goods.goodsName" />
                </div>
                <div class="store-goods-name" :title="goods.goodsName">{{ goods.goodsName }}</div>
                <div class="store-goods-price">{{ formatPrice(goods.price) }}</div>
              </button>
            </template>
            <div v-else-if="goodsMap[store.id]" class="store-goods-empty">
              店铺暂无在售商品，<button type="button" class="empty-shop-link" @click="goShopPage(store.id)">去店铺逛逛</button>
            </div>
            <template v-else>
              <div v-for="n in PREVIEW_GOODS_SIZE" :key="n" class="store-goods-item is-placeholder">
                <div class="store-goods-img"><GoodsThumb src="" /></div>
                <div class="placeholder-line"></div>
                <div class="placeholder-price"></div>
              </div>
            </template>
          </div>
        </article>
      </div>

      <div class="store-page" v-if="showPagination">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :page-sizes="[10, 20, 30]"
          :total="total"
          layout="total, prev, pager, next, sizes"
          @current-change="getStoreList"
          @size-change="changePageSize"
        ></el-pagination>
      </div>
    </main>

    <!-- 工商资质信息弹窗 -->
    <el-dialog
      v-model="licenceDialogVisible"
      title="工商资质信息公示"
      width="520px"
      align-center
      destroy-on-close
    >
      <div v-loading="licenceLoading" class="licence-modal">
        <template v-if="licenceData">
          <div class="licence-row">
            <span class="l-label">店铺名称</span>
            <span class="l-val">{{ currentStore?.storeName || '-' }}</span>
          </div>
          <div class="licence-row" v-if="licenceData.companyName">
            <span class="l-label">企业名称</span>
            <span class="l-val">{{ licenceData.companyName }}</span>
          </div>
          <div class="licence-row" v-if="licenceData.companyAddressPath || licenceData.companyAddress">
            <span class="l-label">企业住所</span>
            <span class="l-val">
              {{ formatRegion(licenceData.companyAddressPath, false) }} {{ licenceData.companyAddress || '' }}
            </span>
          </div>
          <div class="licence-row" v-if="licenceData.scope">
            <span class="l-label">经营范围</span>
            <span class="l-val">{{ licenceData.scope }}</span>
          </div>
          <div class="licence-photo-box">
            <div class="photo-title">营业执照电子版</div>
            <div v-if="licenceData.licencePhoto" class="photo-wrap">
              <el-image
                :src="licenceData.licencePhoto"
                :preview-src-list="[licenceData.licencePhoto]"
                preview-teleported
                fit="contain"
                class="licence-img"
              />
              <div class="photo-hint">点击图片可放大查看</div>
            </div>
            <div v-else class="photo-empty">暂未上传营业执照电子版</div>
          </div>
        </template>
        <div v-else-if="!licenceLoading" class="licence-none">
          暂未查询到该店铺的工商资质信息
        </div>
      </div>
    </el-dialog>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script>
export default {
  name: "StoreList",
  beforeRouteEnter(to, from, next) {
    window.scrollTo(0, 0);
    next();
  },
};
</script>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import storage from "@/plugins/storage";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import { shopList, getLicencePhoto } from "@/api/shopentry";
import { goodsList as goodsListApi } from "@/api/goods";
import { cancelStoreCollect, collectStore, isStoreCollection } from "@/api/member";

const route = useRoute();
const router = useRouter();

// 每个店铺预览的商品数量
const PREVIEW_GOODS_SIZE = 5;

// 行政区划地址中无实际展示意义的占位层级词
const REGION_NOISE_TOKENS = new Set([
  "市辖区",
  "县",
  "北京城区",
  "上海城区",
  "天津城区",
  "重庆城区",
  "重庆郊县",
  "省直辖县级行政区划",
  "自治区直辖县级行政区划",
]);

// 排序项（字段由后端 camel2Underline 转为列名）
const sortTools = [
  { title: "综合", value: "" },
  { title: "商品数", value: "goodsNum" },
  { title: "收藏数", value: "collectionNum" },
  { title: "服务评分", value: "serviceScore" },
];
const sortIndex = ref(0);
const selfOnly = ref(false);

const params = reactive({
  pageNumber: 1,
  pageSize: 10,
  storeName: route.query.keyword || "",
  // 买家端只展示营业中的店铺
  storeDisable: "OPEN",
  sort: "",
  order: "",
});

const storeList = ref([]);
const total = ref(0);
const loading = ref(false);
const loadError = ref(false);
const searched = ref(false);
// 店铺预览商品：storeId -> goods[]
const goodsMap = reactive({});
// 收藏状态：storeId -> boolean
const collectedMap = reactive({});
// 收藏提交锁：storeId -> boolean
const collectingMap = reactive({});
let requestSeq = 0;
let licenceSeq = 0;

// 工商资质弹窗状态
const licenceDialogVisible = ref(false);
const licenceLoading = ref(false);
const currentStore = ref(null);
const licenceData = ref(null);

const emptyTitle = computed(() =>
  params.storeName ? `没有找到与“${params.storeName}”相关的店铺` : "暂无符合条件的店铺"
);

// 多页或非首页时展示分页器，避免单页少量数据时底部冗余留白
const showPagination = computed(() => total.value > params.pageSize || params.pageNumber > 1);

watch(
  () => route.query.keyword,
  (keyword) => {
    if (route.path !== "/storeList") return;
    params.storeName = keyword || "";
    params.pageNumber = 1;
    getStoreList();
  }
);

/**
 * 格式化地区展示：去除“市辖区/北京城区”等行政占位词及相邻重复项
 * @param {string} path 逗号分隔的地区名称路径
 * @param {boolean} compact 是否在卡片内按简洁省市/市区层级展示
 * @returns {string} 清洗后的地区文案
 */
function formatRegion(path, compact = false) {
  if (!path) return "暂未填写地区";
  const parts = String(path)
    .split(/[,，\s]+/)
    .map((p) => p.trim())
    .filter((p) => p && !REGION_NOISE_TOKENS.has(p));
  if (!parts.length) return "暂未填写地区";
  const deduped = [];
  parts.forEach((p) => {
    if (!deduped.length || deduped[deduped.length - 1] !== p) {
      deduped.push(p);
    }
  });
  if (compact && deduped.length > 2) {
    const three = deduped.slice(0, 3).join("");
    return three.length <= 10 ? three : deduped.slice(0, 2).join("");
  }
  return deduped.join("") || "暂未填写地区";
}

/**
 * 格式化店铺评分（保留 1 位小数，缺失时按默认 5.0 展示）
 * @param {number|string|null|undefined} score 评分数值
 * @returns {string} 格式化后的评分
 */
function formatScore(score) {
  const num = Number(score);
  if (score === null || score === undefined || score === "" || Number.isNaN(num)) {
    return "5.0";
  }
  return num.toFixed(1);
}

/**
 * 格式化数量为千分位数字
 * @param {number|string|null|undefined} count 数量
 * @returns {string} 千分位字符串
 */
function formatCount(count) {
  const num = Number(count);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/**
 * 格式化商品价格为统一的半角 ¥ 千分位金额
 * @param {number|string|null|undefined} price 商品单价（元）
 * @returns {string} 格式化金额字符串
 */
function formatPrice(price) {
  const num = Number(price);
  const safe = Number.isNaN(num) ? 0 : num;
  return `¥${safe.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * 将店铺名按当前搜索词拆分为普通文本与高亮片段（避免使用 v-html）
 * @param {string} name 店铺名称
 * @returns {Array<{text: string, match: boolean}>} 拆分后的片段列表
 */
function highlightParts(name) {
  const text = String(name || "");
  const keyword = (params.storeName || "").trim();
  if (!keyword || !text) {
    return [{ text, match: false }];
  }
  const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const reg = new RegExp(`(${escapedKeyword})`, "gi");
  return text
    .split(reg)
    .filter(Boolean)
    .map((segment) => ({
      text: segment,
      match: segment.toLowerCase() === keyword.toLowerCase(),
    }));
}

/**
 * Logo 图片加载失败时隐藏破图元素，保留柔和底色
 * @param {Event} event 图片错误事件
 */
function handleLogoError(event) {
  if (event?.target) {
    event.target.style.visibility = "hidden";
  }
}

/**
 * 打开店铺工商资质公示弹窗，使用请求序号防止快速切换店铺串数据
 * @param {Object} store 店铺对象
 */
function openLicence(store) {
  const seq = ++licenceSeq;
  currentStore.value = store;
  licenceData.value = null;
  licenceDialogVisible.value = true;
  licenceLoading.value = true;
  getLicencePhoto(store.id)
    .then((res) => {
      if (seq !== licenceSeq) return;
      if (res && res.success && res.result) {
        licenceData.value = res.result;
      } else {
        licenceData.value = null;
      }
    })
    .catch(() => {
      if (seq !== licenceSeq) return;
      licenceData.value = null;
    })
    .finally(() => {
      if (seq !== licenceSeq) return;
      licenceLoading.value = false;
    });
}

/**
 * 搜索框（店铺模式）回调：写入 URL 便于刷新和浏览器回退
 * @param {string} keyword 搜索关键词
 */
function handleSearch(keyword) {
  const value = keyword || "";
  if (value === (route.query.keyword || "")) {
    params.storeName = value;
    params.pageNumber = 1;
    getStoreList();
    return;
  }
  router.push({ path: "/storeList", query: value ? { keyword: value } : {} });
}

/**
 * 重置关键词与自营筛选条件
 */
function resetFilters() {
  selfOnly.value = false;
  sortIndex.value = 0;
  params.sort = "";
  params.order = "";
  params.pageNumber = 1;
  if (route.query.keyword) {
    router.push({ path: "/storeList" });
    return;
  }
  params.storeName = "";
  getStoreList();
}

/**
 * 切换店铺排序方式
 * @param {number} index 排序选项索引
 */
function changeSort(index) {
  if (sortIndex.value === index) return;
  sortIndex.value = index;
  const { value } = sortTools[index];
  params.sort = value;
  params.order = value ? "desc" : "";
  params.pageNumber = 1;
  getStoreList();
}

/**
 * 切换“只看自营”筛选
 */
function changeSelfOnly() {
  params.pageNumber = 1;
  getStoreList();
}

/**
 * 变更每页条数并回到第 1 页
 * @param {number} size 每页条数
 */
function changePageSize(size) {
  params.pageSize = size;
  params.pageNumber = 1;
  getStoreList();
}

/**
 * 分页查询营业中店铺列表，使用请求序号丢弃过期响应
 */
function getStoreList() {
  const seq = ++requestSeq;
  loading.value = true;
  loadError.value = false;
  const query = { ...params };
  if (!query.sort) {
    delete query.sort;
    delete query.order;
  }
  if (!query.storeName) delete query.storeName;
  if (selfOnly.value) query.selfOperated = true;
  shopList(query)
    .then((res) => {
      if (seq !== requestSeq) return;
      if (res && res.success) {
        storeList.value = res.result?.records || [];
        total.value = res.result?.total || 0;
        loadStoreExtras(storeList.value);
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      if (seq !== requestSeq) return;
      loadError.value = true;
    })
    .finally(() => {
      if (seq !== requestSeq) return;
      loading.value = false;
      searched.value = true;
      window.scrollTo(0, 0);
    });
}

/**
 * 异步加载各店铺的预览热销商品与收藏状态（单店失败不影响整体列表展示）
 * @param {Array<Object>} list 当前页店铺列表
 */
function loadStoreExtras(list) {
  const logged = !!storage.getItem("userInfo");
  list.forEach((store) => {
    const storeId = store.id;
    if (!storeId) return;
    if (!goodsMap[storeId]) {
      goodsListApi({
        storeId,
        pageNumber: 1,
        pageSize: PREVIEW_GOODS_SIZE,
        sort: "buyCount",
        order: "desc",
      })
        .then((res) => {
          goodsMap[storeId] = res && res.success ? res.result?.records || [] : [];
        })
        .catch(() => {
          goodsMap[storeId] = [];
        });
    }
    if (logged && collectedMap[storeId] === undefined) {
      isStoreCollection("STORE", storeId)
        .then((res) => {
          collectedMap[storeId] = !!(res && res.success && res.result);
        })
        .catch(() => {
          // 收藏状态查询失败静默处理
        });
    }
  });
}

/**
 * 切换店铺收藏状态，按店铺维度加锁防止连点重复请求
 * @param {Object} store 店铺对象
 */
async function toggleCollect(store) {
  const storeId = store.id;
  if (!storeId || collectingMap[storeId]) return;
  if (!storage.getItem("userInfo")) {
    Message.warning("请先登录");
    router.push("/login");
    return;
  }
  collectingMap[storeId] = true;
  try {
    if (collectedMap[storeId]) {
      const res = await cancelStoreCollect("STORE", storeId);
      if (res && res.success) {
        collectedMap[storeId] = false;
        store.collectionNum = Math.max((store.collectionNum || 1) - 1, 0);
        Message.success("已取消收藏");
      }
    } else {
      const res = await collectStore("STORE", storeId);
      if (res && (res.success || res.code === 200)) {
        collectedMap[storeId] = true;
        store.collectionNum = (store.collectionNum || 0) + 1;
        Message.success("收藏店铺成功，可前往我的收藏查看");
      }
    }
  } catch (err) {
    const msg = err?.message || err?.data?.message || "";
    if (msg.includes("重复收藏")) {
      collectedMap[storeId] = true;
    }
  } finally {
    collectingMap[storeId] = false;
  }
}

/**
 * 跳转店铺主页
 * @param {string} id 店铺 ID
 */
function goShopPage(id) {
  if (!id) {
    Message.warning("店铺信息不存在");
    return;
  }
  router.push({ path: "/merchant", query: { id } });
}

/**
 * 在新标签页安全打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goGoodsDetail(skuId, goodsId) {
  const location = { path: "/goodsDetail", query: { skuId, goodsId } };
  window.open(router.resolve(location).href, "_blank", "noopener,noreferrer");
}

getStoreList();
</script>

<style scoped lang="scss">
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.container {
  flex: 1;
  margin: 20px auto 36px;
  width: 1200px;
  min-width: 1000px;
  position: relative;
}

/* ---------------工具栏------------------- */
.store-tool {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding: 0 20px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
}

.store-sort {
  display: flex;
  align-items: stretch;
  gap: 28px;
  height: 100%;
}

.store-sort-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 2px;
  border: none;
  background: transparent;
  font-family: inherit;
  color: #4b5563;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.15s ease;
  user-select: none;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -4px;
    border-radius: 4px;
  }

  &.active {
    color: $theme_color;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: $theme_color;
      border-radius: 2px 2px 0 0;
    }
  }
}

.store-tool-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.tool-divider {
  width: 1px;
  height: 14px;
  background: #e5e7eb;
}

.store-total-text {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;

  .keyword,
  .num {
    color: #171a26;
    font-weight: 600;
  }
}

/* ---------------骨架屏 / 状态提示------------------- */
.store-skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 14px;
}

.store-skeleton-card {
  padding: 24px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
}

.store-state-box {
  margin-top: 14px;
  padding: 48px 24px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  .state-title {
    margin: 0;
    color: #4b5563;
    font-size: 14px;
  }

  .state-action-btn {
    height: 34px;
    padding: 0 18px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    color: #171a26;
    font-size: 13px;
    font-family: inherit;
    cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease;

    &:hover {
      border-color: $theme_color;
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

/* ---------------店铺列表------------------- */
.store-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 14px;
  transition: opacity 0.15s ease;

  &.is-refreshing {
    opacity: 0.65;
    pointer-events: none;
  }
}

.store-item {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 22px 24px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: #dce0e7;
  }
}

.store-info {
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  gap: 16px;
  width: 344px;
  padding-right: 26px;
  border-right: 1px solid #eef0f3;
  box-sizing: border-box;
}

.store-logo {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  padding: 0;
  border: 1px solid #eef0f3;
  border-radius: 12px;
  overflow: hidden;
  background: #f7f8fa;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.store-logo-text {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  background: $theme_color;
}

.store-meta {
  flex: 1;
  min-width: 0;
}

.store-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.store-name {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  max-width: 100%;
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  text-align: left;
  cursor: pointer;
  border-radius: 3px;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  .store-name-text {
    overflow: hidden;
    color: #171a26;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.35;
    white-space: nowrap;
    text-overflow: ellipsis;
    transition: color 0.15s ease;
  }

  &:hover .store-name-text {
    color: $theme_color;
  }

  .hl {
    color: $theme_color;
    font-style: normal;
  }
}

.store-self-text {
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 4px;
  background: $theme_tint;
  color: $theme_color;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
}

/* 核心决策指标：评分 / 商品 / 收藏 */
.store-metrics {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  font-size: 13px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.metric-item {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;

  .metric-label {
    color: #6b7280;
    font-size: 12px;
  }

  .metric-val {
    color: #171a26;
    font-weight: 600;
  }

  &.is-highlight .metric-val {
    color: $theme_color;
  }
}

.metric-dot,
.sub-dot {
  color: #d1d5db;
}

/* 辅助信息：地区 + 工商资质 */
.store-sub-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.4;
  color: #6b7280;
}

.store-region {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.licence-btn {
  flex-shrink: 0;
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  color: #6b7280;
  cursor: pointer;
  border-radius: 2px;
  transition: color 0.15s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.store-ops {
  display: flex;
  gap: 8px;
  margin-top: 14px;

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 30px;
    padding: 0 14px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    font-family: inherit;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .btn-enter {
    border: none;
    background: $theme_color;
    color: #fff;

    &:hover {
      background: $theme_hover;
    }
  }

  .btn-collect {
    border: 1px solid color-mix(in srgb, #{$theme_color} 55%, #fff);
    background: #fff;
    color: $theme_color;

    &:hover:not(:disabled) {
      background: $theme_tint;
      border-color: $theme_color;
    }

    &.is-collected {
      border-color: #dce0e7;
      background: #f7f8fa;
      color: #4b5563;

      &:hover:not(:disabled) {
        border-color: #c5cbd5;
        background: #f0f2f5;
        color: #171a26;
      }
    }
  }
}

/* ---------------热销商品------------------- */
.store-goods {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  min-width: 0;
}

.store-goods-item {
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  text-align: left;
  cursor: pointer;
  border-radius: 6px;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  .store-goods-img {
    border-radius: 6px;
    overflow: hidden;
    background: #f7f8fa;

    :deep(img) {
      transition: transform 0.25s ease;
    }
  }

  &:hover .store-goods-img :deep(img) {
    transform: scale(1.03);
  }

  &:hover .store-goods-name {
    color: $theme_color;
  }

  &.is-placeholder {
    cursor: default;

    .placeholder-line {
      height: 14px;
      margin-top: 8px;
      border-radius: 3px;
      background: #f2f4f7;
    }

    .placeholder-price {
      width: 56%;
      height: 16px;
      margin-top: 6px;
      border-radius: 3px;
      background: #f2f4f7;
    }
  }
}

.store-goods-name {
  margin-top: 8px;
  overflow: hidden;
  color: #30343f;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: color 0.15s ease;
}

.store-goods-price {
  margin-top: 3px;
  color: $theme_color;
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.store-goods-empty {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  border-radius: 6px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;

  .empty-shop-link {
    border: none;
    background: transparent;
    padding: 0;
    font: inherit;
    color: $theme_color;
    cursor: pointer;
    border-radius: 3px;

    &:hover {
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.store-page {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

/* ---------------工商资质弹窗------------------- */
.licence-modal {
  min-height: 160px;
  padding: 4px 8px 12px;

  .licence-row {
    display: flex;
    gap: 12px;
    margin-bottom: 12px;
    font-size: 14px;
    line-height: 20px;

    .l-label {
      flex-shrink: 0;
      width: 70px;
      color: #6b7280;
      font-weight: 500;
    }

    .l-val {
      flex: 1;
      color: #171a26;
      word-break: break-word;
    }
  }

  .licence-photo-box {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #eef0f3;

    .photo-title {
      font-size: 14px;
      font-weight: 500;
      color: #171a26;
      margin-bottom: 10px;
    }

    .photo-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;

      .licence-img {
        max-width: 100%;
        max-height: 260px;
        border: 1px solid #eef0f3;
        border-radius: 6px;
        background: #f7f8fa;
        cursor: zoom-in;
      }

      .photo-hint {
        margin-top: 6px;
        font-size: 12px;
        color: #6b7280;
      }
    }

    .photo-empty {
      padding: 20px 0;
      text-align: center;
      color: #6b7280;
      font-size: 13px;
    }
  }

  .licence-none {
    padding: 40px 0;
    text-align: center;
    color: #6b7280;
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .store-list,
  .store-item,
  .store-sort-item,
  .store-name .store-name-text,
  .licence-btn,
  .store-ops button,
  .store-goods-name,
  .store-goods-item .store-goods-img :deep(img),
  .store-state-box .state-action-btn {
    transition: none;
  }

  .store-goods-item:hover .store-goods-img :deep(img) {
    transform: none;
  }
}
</style>
