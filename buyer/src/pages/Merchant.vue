<template>
  <div class="merchant">
    <TopBar></TopBar>
    <!-- 全站搜索栏 -->
    <SearchHeader></SearchHeader>

    <main class="merchant-main">
      <!-- 店铺头部：身份信息 + 核心指标 + 分类导航 + 店内搜索 -->
      <section class="store-head">
        <div class="store-head-main">
          <div class="shop-identity">
            <div class="shop-logo">
              <img
                v-if="storeMsg.storeLogo"
                :src="storeMsg.storeLogo"
                :alt="storeMsg.storeName || '店铺'"
                width="64"
                height="64"
                decoding="async"
                @error="handleLogoError"
              />
              <span v-else class="shop-logo-text" aria-hidden="true">{{
                (storeMsg.storeName || "店").slice(0, 1)
              }}</span>
            </div>

            <div class="shop-info">
              <div class="shop-title-row">
                <h1 class="shop-name">{{ storeMsg.storeName || "店铺" }}</h1>
                <span v-if="isSelfOperated" class="shop-self-badge">自营</span>
              </div>

              <div class="shop-meta-row">
                <span class="meta-item">
                  <span class="meta-label">商品</span>
                  <span class="meta-val">{{ formatCount(storeMsg.goodsNum) }}</span>
                </span>
                <span class="meta-dot" aria-hidden="true">·</span>
                <span class="meta-item">
                  <span class="meta-label">收藏</span>
                  <span class="meta-val">{{ formatCount(storeMsg.collectionNum) }}</span>
                </span>
                <template v-if="formattedRegion">
                  <span class="meta-dot" aria-hidden="true">·</span>
                  <span class="meta-region" :title="fullRegion">{{ formattedRegion }}</span>
                </template>
                <span class="meta-dot" aria-hidden="true">·</span>
                <button type="button" class="licence-link" @click="openLicence">工商资质</button>
              </div>

              <p v-if="decodedStoreDesc" class="shop-desc" :title="decodedStoreDesc">
                {{ decodedStoreDesc }}
              </p>
            </div>
          </div>

          <div class="shop-actions">
            <button
              type="button"
              class="store-collect-btn"
              :class="{ 'is-collected': storeCollected }"
              :aria-pressed="storeCollected"
              :disabled="collecting"
              @click="collect"
            >
              {{ storeCollected ? "已收藏店铺" : "收藏店铺" }}
            </button>
            <button
              type="button"
              class="store-service-btn"
              @click="IMService(storeMsg.storeId, null, null)"
            >
              联系客服
            </button>
          </div>
        </div>

        <div class="store-nav-bar">
          <nav class="store-category" aria-label="店铺分类">
            <ul class="cate-list">
              <li
                class="cate-item"
                :class="{ active: !params.storeCatId && !params.keyword }"
              >
                <button
                  type="button"
                  class="cate-btn"
                  :aria-current="!params.storeCatId && !params.keyword ? 'page' : undefined"
                  @click="goStoreHome"
                >
                  首页
                </button>
              </li>
              <li
                v-for="cate in cateList"
                :key="cate.id || cate.labelName"
                class="cate-item"
                :class="{ active: isCateActive(cate) }"
              >
                <el-dropdown v-if="cate.children && cate.children.length" trigger="hover">
                  <button
                    type="button"
                    class="cate-btn cate-label"
                    :aria-current="isCateActive(cate) ? 'page' : undefined"
                    @click="searchByCate(cate)"
                  >
                    <span>{{ cate.labelName }}</span>
                    <el-icon aria-hidden="true"><ArrowDown /></el-icon>
                  </button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item
                        v-for="sec in cate.children"
                        :key="sec.id"
                        @click.stop="searchByCate(sec)"
                      >
                        {{ sec.labelName }}
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <button
                  v-else
                  type="button"
                  class="cate-btn"
                  :aria-current="isCateActive(cate) ? 'page' : undefined"
                  @click="searchByCate(cate)"
                >
                  {{ cate.labelName }}
                </button>
              </li>
            </ul>
          </nav>

          <!-- 店内搜索 -->
          <form class="store-search-form" role="search" @submit.prevent="handleInStoreSearch">
            <input
              v-model="inStoreKeyword"
              type="search"
              class="store-search-input"
              aria-label="搜索本店商品"
              placeholder="搜本店商品"
            />
            <button type="submit" class="store-search-btn">搜本店</button>
          </form>
        </div>
      </section>

      <!-- 楼层装修视图 -->
      <div v-if="showFloorView" class="store-floor-wrap">
        <model-form ref="modelFormRef" :data="modelForm"></model-form>
      </div>

      <!-- 店铺商品列表视图 -->
      <section v-else class="store-goods-section">
        <div class="store-goods-toolbar">
          <div class="toolbar-left">
            <h2 class="store-goods-hd">{{ sectionTitle }}</h2>
            <span class="store-goods-count" aria-live="polite">
              共 <strong>{{ formatCount(total) }}</strong> 件
            </span>
            <button
              v-if="params.keyword || params.storeCatId"
              type="button"
              class="clear-filter-btn"
              @click="resetStoreGoods"
            >
              查看全部商品
            </button>
          </div>

          <div class="toolbar-sort" role="group" aria-label="商品排序">
            <button
              type="button"
              v-for="item in sortOptions"
              :key="item.value"
              class="sort-btn"
              :class="{ active: currentSort === item.value }"
              :aria-pressed="currentSort === item.value"
              @click="changeSort(item.value)"
            >
              <span>{{ item.title }}</span>
              <span
                v-if="item.value === 'price' && currentSort === 'price'"
                class="price-dir"
                aria-hidden="true"
              >
                {{ priceOrder === "asc" ? "↑" : "↓" }}
              </span>
            </button>
          </div>
        </div>

        <!-- 首次加载骨架屏 -->
        <div v-if="goodsLoading && goodsList.length === 0" class="goods-skeleton-grid" aria-busy="true">
          <div v-for="n in 5" :key="n" class="goods-skeleton-card">
            <el-skeleton animated>
              <template #template>
                <el-skeleton-item variant="image" class="sk-img" />
                <el-skeleton-item variant="text" class="sk-price" />
                <el-skeleton-item variant="text" class="sk-title" />
                <el-skeleton-item variant="text" class="sk-meta" />
              </template>
            </el-skeleton>
          </div>
        </div>

        <!-- 加载失败状态 -->
        <div v-else-if="goodsError" class="goods-state-box">
          <p class="state-text">商品列表加载失败，请稍后重试</p>
          <button type="button" class="state-btn" @click="getGoodsList">重新加载</button>
        </div>

        <!-- 空态 -->
        <div v-else-if="goodsLoaded && !goodsLoading && goodsList.length === 0" class="goods-state-box">
          <empty :_Title="emptyGoodsTitle" />
          <button
            v-if="params.keyword || params.storeCatId"
            type="button"
            class="state-btn"
            @click="resetStoreGoods"
          >
            查看本店全部商品
          </button>
        </div>

        <!-- 商品网格 -->
        <div v-else class="store-goods-grid" :class="{ 'is-refreshing': goodsLoading }">
          <button
            type="button"
            v-for="item in goodsList"
            :key="item.id || item.goodsId"
            class="store-goods-card"
            @click="goGoodsDetail(item.id, item.goodsId)"
          >
            <div class="store-goods-img">
              <GoodsThumb :src="item.thumbnail || item.small" :alt="item.goodsName" />
            </div>
            <div class="store-goods-price">
              <span class="price-text">{{ formatPrice($filters.goodsDisplayPrice(item)) }}</span>
            </div>
            <div class="store-goods-title" :title="item.goodsName">
              {{ item.goodsName }}
            </div>
            <div class="store-goods-meta">
              <span>{{ formatReviewSummary(item) }}</span>
              <span class="store-goods-sales">销量 {{ formatCount(item.buyCount) }}</span>
            </div>
          </button>
        </div>

        <div class="goods-page" v-if="showPagination">
          <el-pagination
            v-model:current-page="params.pageNumber"
            v-model:page-size="params.pageSize"
            :page-sizes="[20, 40, 60]"
            :total="total"
            @current-change="changePageNum"
            @size-change="changePageSize"
            layout="total, prev, pager, next, sizes"
          ></el-pagination>
        </div>
      </section>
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
            <span class="l-val">{{ storeMsg.storeName || "-" }}</span>
          </div>
          <div class="licence-row" v-if="licenceData.companyName">
            <span class="l-label">企业名称</span>
            <span class="l-val">{{ licenceData.companyName }}</span>
          </div>
          <div class="licence-row" v-if="licenceData.companyAddressPath || licenceData.companyAddress">
            <span class="l-label">企业住所</span>
            <span class="l-val">
              {{ formatRegion(licenceData.companyAddressPath, false) }} {{ licenceData.companyAddress || "" }}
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

    <BaseFooter />
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { decodeHtmlEntities } from "@/utils/htmlEntity";
import { ArrowDown } from "@element-plus/icons-vue";
import { getCateById, getDetailById, getLicencePhoto } from "@/api/shopentry";
import {
  cancelStoreCollect,
  collectStore,
  isStoreCollection,
} from "@/api/member";
import { goodsList as goodsListApi } from "@/api/goods";
import GoodsThumb from "@/components/goods/GoodsThumb.vue";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import ModelForm from "@/components/indexDecorate/ModelForm";
import storage from "@/plugins/storage";
import { getFloorStoreData } from "@/api/index.js";
import { seckillByDay } from "@/api/promotion";
import { getIMDetail } from "@/api/common";
import { getMemberMsg } from "@/api/login";

defineOptions({ name: "Merchant" });

const route = useRoute();
const router = useRouter();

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

// 店内商品排序选项
const sortOptions = [
  { title: "综合", value: "" },
  { title: "销量", value: "buyCount" },
  { title: "新品", value: "releaseTime" },
  { title: "价格", value: "price" },
];

// 店铺装修内容与展示状态
const modelForm = ref({ list: [] });
const modelFormRef = ref(null);
const hasFloorData = ref(false);
const showFloorView = ref(false);

// 店铺信息与分类
const storeMsg = ref({});
const cateList = ref([]);
const storeCollected = ref(false);
const collecting = ref(false);

// 店内商品查询与列表状态
const goodsList = ref([]);
const total = ref(0);
const goodsLoading = ref(false);
const goodsError = ref(false);
const goodsLoaded = ref(false);
const inStoreKeyword = ref("");
const currentSort = ref("");
const priceOrder = ref("asc");
const cateName = ref("全部商品");

const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  keyword: "",
  storeId: route.query.id || "",
  storeCatId: "",
  sort: "",
  order: "",
});

// 工商资质弹窗状态
const licenceDialogVisible = ref(false);
const licenceLoading = ref(false);
const licenceData = ref(null);

// IM 链接
const IMLink = ref("");

// 请求序号，防止切换店铺或筛选时慢响应覆盖新数据
let storeReqSeq = 0;
let goodsReqSeq = 0;
let licenceReqSeq = 0;

/** 兼容后端自营字段可能返回布尔值或字符串 */
const isSelfOperated = computed(() => {
  const val = storeMsg.value?.selfOperated;
  return val === true || val === "true" || val === 1 || val === "1";
});

/** 纯文本解码店铺简介，避免直接使用 v-html */
const decodedStoreDesc = computed(() =>
  decodeHtmlEntities(storeMsg.value?.storeDesc || "").trim()
);

/** 店铺头展示用精简地区与完整提示地区 */
const formattedRegion = computed(() =>
  storeMsg.value?.companyAddressPath
    ? formatRegion(storeMsg.value.companyAddressPath, true)
    : ""
);
const fullRegion = computed(() =>
  storeMsg.value?.companyAddressPath
    ? formatRegion(storeMsg.value.companyAddressPath, false)
    : ""
);

/** 商品区块标题 */
const sectionTitle = computed(() => {
  if (params.keyword) {
    return `店内搜索：“${params.keyword}”`;
  }
  return cateName.value || "全部商品";
});

/** 商品空态文案 */
const emptyGoodsTitle = computed(() => {
  if (params.keyword) {
    return `本店未找到与“${params.keyword}”相关的商品`;
  }
  if (params.storeCatId) {
    return "当前分类下暂无在售商品";
  }
  return "店铺暂无在售商品";
});

/** 多页或非首页时再展示分页条 */
const showPagination = computed(
  () => total.value > params.pageSize || params.pageNumber > 1
);

/**
 * 格式化地区路径，清洗“市辖区/北京城区”等行政占位词及相邻重复项
 * @param {string} path 逗号分隔地区路径
 * @param {boolean} compact 是否按简洁层级显示
 * @returns {string} 清洗后的地区字符串
 */
function formatRegion(path, compact = false) {
  if (!path) return "";
  const parts = String(path)
    .split(/[,，\s]+/)
    .map((p) => p.trim())
    .filter((p) => p && !REGION_NOISE_TOKENS.has(p));
  if (!parts.length) return "";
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
  return deduped.join("");
}

/**
 * 格式化数量为千分位数字
 * @param {number|string|null|undefined} count 数量
 * @returns {string} 千分位文本
 */
function formatCount(count) {
  const num = Number(count);
  return Number.isNaN(num) ? "0" : num.toLocaleString("zh-CN");
}

/**
 * 格式化商品价格为半角 ¥ 千分位金额
 * @param {number|string|null|undefined} price 金额（元）
 * @returns {string} 格式化金额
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
 * 0 评价商品显示“暂无评价”，避免无评价却误导性展示 100% 好评
 * @param {Object} item 商品对象
 * @returns {string} 好评率或暂无评价文案
 */
function formatReviewSummary(item) {
  const commentCount = Number(item?.commentNum) || 0;
  if (commentCount <= 0) {
    return "暂无评价";
  }
  return `${formatGrade(item?.grade)}%好评`;
}

/**
 * 格式化好评率数值
 * @param {number|string|null|undefined} grade 原始好评率
 * @returns {string|number} 规范化后的好评率
 */
function formatGrade(grade) {
  if (grade === null || grade === undefined || grade === "") return 100;
  const num = Number(grade);
  if (Number.isNaN(num)) return 100;
  const fixed = Number(num.toFixed(1));
  return fixed % 1 === 0 ? fixed.toFixed(0) : String(fixed);
}

/**
 * Logo 加载失败时隐藏破图，保留容器柔和底色
 * @param {Event} event 图片错误事件
 */
function handleLogoError(event) {
  if (event?.target) {
    event.target.style.visibility = "hidden";
  }
}

/**
 * 判断店铺是否开启自定义楼层装修页
 * @returns {boolean} 是否启用楼层装修
 */
function isFloorEnabled() {
  const pageShow = storeMsg.value && storeMsg.value.pageShow;
  return (
    pageShow === "1" ||
    pageShow === 1 ||
    pageShow === "OPEN" ||
    pageShow === true ||
    pageShow === "true"
  );
}

/**
 * 切换到店铺商品列表视图并拉取商品
 */
function loadStoreGoodsView() {
  showFloorView.value = false;
  getGoodsList();
}

/**
 * 获取店铺楼层装修数据；失败或为空时回退到店铺商品列表
 * @param {string} storeId 店铺 ID
 * @param {number} seq 当前店铺加载序号
 */
function getIndexData(storeId, seq) {
  getFloorStoreData({
    clientType: "PC",
    num: storeId,
    pageType: "STORE",
  })
    .then(async (res) => {
      if (seq !== storeReqSeq) return;
      if (res && res.success && res.result?.pageData) {
        try {
          await parsePageData(res.result.pageData, seq);
          if (seq !== storeReqSeq) return;
          hasFloorData.value = true;
          showFloorView.value = true;
        } catch {
          hasFloorData.value = false;
          loadStoreGoodsView();
        }
      } else {
        hasFloorData.value = false;
        loadStoreGoodsView();
      }
    })
    .catch(() => {
      if (seq !== storeReqSeq) return;
      hasFloorData.value = false;
      loadStoreGoodsView();
    });
}

/**
 * 解析店铺楼层装修 JSON（兼容 v1 与 v2 版本）
 * @param {string|Object} pageData 装修数据
 * @param {number} seq 当前店铺加载序号
 */
async function parsePageData(pageData, seq) {
  const dataJson = typeof pageData === "string" ? JSON.parse(pageData) : pageData;
  if (dataJson.version === 2 || dataJson.version === "2.0") {
    modelForm.value = dataJson;
    return;
  }
  const list = Array.isArray(dataJson.list) ? dataJson.list : [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].type === "seckill" && list[i].options) {
      list[i].options.list = await getListByDay();
      if (seq !== storeReqSeq) return;
    }
  }
  modelForm.value = dataJson;
  if (list[1]) {
    storage.setItem("navList", list[1]);
  }
}

/**
 * 查询当日秒杀列表供旧版楼层装修组件使用
 * @returns {Promise<Array>} 秒杀商品列表
 */
async function getListByDay() {
  const res = await seckillByDay();
  if (res && res.success && res.result?.length) {
    return res.result;
  }
  return [];
}

/**
 * 查询当前用户是否已收藏该店铺
 * @param {string} storeId 店铺 ID
 * @param {number} seq 当前店铺加载序号
 */
function checkStoreCollectionStatus(storeId, seq) {
  if (!storeId || !storage.getItem("userInfo")) {
    storeCollected.value = false;
    return;
  }
  isStoreCollection("STORE", storeId)
    .then((res) => {
      if (seq !== storeReqSeq) return;
      storeCollected.value = !!(res && res.success && res.result);
    })
    .catch(() => {
      // 收藏状态查询失败不影响店铺页展示，静默处理
    });
}

/**
 * 加载店铺基础信息、分类与楼层/商品视图
 */
function getStoreMsg() {
  const storeId = route.query.id;
  const seq = ++storeReqSeq;
  hasFloorData.value = false;
  showFloorView.value = false;
  storeCollected.value = false;
  cateList.value = [];
  goodsList.value = [];
  total.value = 0;
  goodsLoaded.value = false;
  goodsError.value = false;
  inStoreKeyword.value = "";
  currentSort.value = "";
  priceOrder.value = "asc";
  cateName.value = "全部商品";
  params.storeId = storeId || "";
  params.storeCatId = "";
  params.keyword = "";
  params.sort = "";
  params.order = "";
  params.pageNumber = 1;

  if (!storeId) {
    Message.warning("店铺不存在");
    return;
  }

  // 无论是否启用楼层装修，都加载店铺分类以便导航切换
  getCateList(storeId, seq);

  getDetailById(storeId)
    .then((res) => {
      if (seq !== storeReqSeq) return;
      if (res && res.success && res.result) {
        storeMsg.value = res.result;
        document.title = storeMsg.value.storeName || "店铺";
        checkStoreCollectionStatus(storeMsg.value.storeId || storeId, seq);
        if (isFloorEnabled()) {
          getIndexData(storeId, seq);
        } else {
          loadStoreGoodsView();
        }
      } else {
        storeMsg.value = { storeId };
        loadStoreGoodsView();
      }
    })
    .catch(() => {
      if (seq !== storeReqSeq) return;
      storeMsg.value = { storeId };
      loadStoreGoodsView();
    });
}

/**
 * 查询店铺商品分类
 * @param {string} storeId 店铺 ID
 * @param {number} seq 当前店铺加载序号
 */
function getCateList(storeId, seq) {
  getCateById(storeId)
    .then((res) => {
      if (seq !== storeReqSeq) return;
      if (res && res.success) {
        cateList.value = Array.isArray(res.result) ? res.result : [];
      }
    })
    .catch(() => {
      if (seq !== storeReqSeq) return;
      cateList.value = [];
    });
}

/**
 * 查询本店商品列表，使用请求序号丢弃过期响应
 */
function getGoodsList() {
  if (!params.storeId) return;
  const seq = ++goodsReqSeq;
  goodsLoading.value = true;
  goodsError.value = false;
  const query = { ...params };
  if (!query.sort) {
    delete query.sort;
    delete query.order;
  }
  if (!query.keyword) delete query.keyword;
  if (!query.storeCatId) delete query.storeCatId;

  goodsListApi(query)
    .then((res) => {
      if (seq !== goodsReqSeq) return;
      if (res && res.success) {
        goodsList.value = res.result?.records || [];
        total.value = res.result?.total || 0;
      } else {
        goodsError.value = true;
      }
    })
    .catch(() => {
      if (seq !== goodsReqSeq) return;
      goodsError.value = true;
    })
    .finally(() => {
      if (seq !== goodsReqSeq) return;
      goodsLoading.value = false;
      goodsLoaded.value = true;
    });
}

/**
 * 点击店铺“首页”导航：已启用有效楼层装修时回到楼层视图，否则展示全部商品
 */
function goStoreHome() {
  params.storeCatId = "";
  params.keyword = "";
  params.pageNumber = 1;
  inStoreKeyword.value = "";
  cateName.value = "全部商品";
  if (hasFloorData.value) {
    showFloorView.value = true;
    return;
  }
  showFloorView.value = false;
  getGoodsList();
}

/**
 * 按店铺分类筛选商品，同时退出楼层装修视图
 * @param {Object} cate 分类节点
 */
function searchByCate(cate) {
  params.storeCatId = cate?.id || "";
  params.keyword = "";
  params.pageNumber = 1;
  inStoreKeyword.value = "";
  cateName.value = cate?.labelName || "全部商品";
  showFloorView.value = false;
  getGoodsList();
}

/**
 * 店内商品搜索
 */
function handleInStoreSearch() {
  params.keyword = (inStoreKeyword.value || "").trim();
  params.storeCatId = "";
  params.pageNumber = 1;
  cateName.value = "全部商品";
  showFloorView.value = false;
  getGoodsList();
}

/**
 * 清除店内搜索与分类筛选，展示本店全部商品
 */
function resetStoreGoods() {
  inStoreKeyword.value = "";
  params.keyword = "";
  params.storeCatId = "";
  params.pageNumber = 1;
  cateName.value = "全部商品";
  showFloorView.value = false;
  getGoodsList();
}

/**
 * 切换店内商品排序
 * @param {string} sortKey 排序字段
 */
function changeSort(sortKey) {
  if (sortKey === "price") {
    if (currentSort.value === "price") {
      priceOrder.value = priceOrder.value === "asc" ? "desc" : "asc";
    } else {
      currentSort.value = "price";
      priceOrder.value = "asc";
    }
    params.sort = "price";
    params.order = priceOrder.value;
  } else {
    if (currentSort.value === sortKey) return;
    currentSort.value = sortKey;
    params.sort = sortKey;
    params.order = sortKey ? "desc" : "";
  }
  params.pageNumber = 1;
  getGoodsList();
}

/**
 * 判断一级分类及其子分类是否处于选中状态
 * @param {Object} cate 一级分类对象
 * @returns {boolean} 是否激活
 */
function isCateActive(cate) {
  if (!cate || !params.storeCatId) return false;
  if (params.storeCatId === cate.id) return true;
  return (
    Array.isArray(cate.children) &&
    cate.children.some((sec) => sec.id === params.storeCatId)
  );
}

/**
 * 切换商品列表页码
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  getGoodsList();
  window.scrollTo(0, 0);
}

/**
 * 切换每页条数并回到第 1 页
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getGoodsList();
  window.scrollTo(0, 0);
}

/**
 * 在新标签页安全打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goGoodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/**
 * 打开店铺工商资质公示弹窗（带请求序号防串数据）
 */
function openLicence() {
  const storeId = storeMsg.value?.storeId || route.query.id;
  if (!storeId) return;
  const seq = ++licenceReqSeq;
  licenceData.value = null;
  licenceDialogVisible.value = true;
  licenceLoading.value = true;
  getLicencePhoto(storeId)
    .then((res) => {
      if (seq !== licenceReqSeq) return;
      licenceData.value = res && res.success && res.result ? res.result : null;
    })
    .catch(() => {
      if (seq !== licenceReqSeq) return;
      licenceData.value = null;
    })
    .finally(() => {
      if (seq !== licenceReqSeq) return;
      licenceLoading.value = false;
    });
}

/**
 * 切换店铺收藏状态（带防连点锁并同步更新收藏计数）
 */
async function collect() {
  const storeId = storeMsg.value?.storeId || route.query.id;
  if (!storeId || collecting.value) {
    return;
  }
  if (!storage.getItem("userInfo")) {
    Message.warning("请先登录");
    router.push("/login");
    return;
  }
  collecting.value = true;
  try {
    if (storeCollected.value) {
      const cancel = await cancelStoreCollect("STORE", storeId);
      if (cancel && cancel.success) {
        storeCollected.value = false;
        storeMsg.value.collectionNum = Math.max(
          (Number(storeMsg.value.collectionNum) || 1) - 1,
          0
        );
        Message.success("已取消收藏");
      }
    } else {
      const res = await collectStore("STORE", storeId);
      if (res && (res.success || res.code === 200)) {
        storeCollected.value = true;
        storeMsg.value.collectionNum =
          (Number(storeMsg.value.collectionNum) || 0) + 1;
        Message.success("收藏店铺成功，可前往个人中心我的收藏查看");
      }
    }
  } catch (err) {
    const msg = err?.message || err?.data?.message || "";
    if (msg.includes("重复收藏")) {
      storeCollected.value = true;
    }
  } finally {
    collecting.value = false;
  }
}

/**
 * 提示未登录用户前往登录页
 */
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

/**
 * 拉取在线客服入口配置
 */
async function getIMDetailMethods() {
  const res = await getIMDetail();
  if (res && res.success) {
    IMLink.value = res.result || "";
  }
}

/**
 * 打开在线客服窗口，校验 IM 入口是否已配置，避免拼出无效 URL
 * @param {string|null} id 店铺 ID
 * @param {string|null} goodsId 商品 ID
 * @param {string|null} skuId SKU ID
 */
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
    const storeId = id || storeMsg.value?.storeId;
    const baseUrl = `${IMLink.value}?token=${encodeURIComponent(accessToken)}&id=${encodeURIComponent(storeId || "")}`;
    const targetUrl =
      goodsId && skuId
        ? `${baseUrl}&goodsId=${encodeURIComponent(goodsId)}&skuId=${encodeURIComponent(skuId)}`
        : baseUrl;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  } catch {
    if (!storage.getItem("accessToken")) {
      promptLogin();
    }
  }
}

watch(
  () => route.query.id,
  (newId, oldId) => {
    if (route.path !== "/merchant" || newId === oldId) return;
    window.scrollTo(0, 0);
    getStoreMsg();
  }
);

getStoreMsg();
</script>

<style lang="scss" scoped>
$theme_tint: color-mix(in srgb, #{$theme_color} 8%, #fff);
$theme_hover: color-mix(in srgb, #{$theme_color} 88%, #000);

.merchant {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.merchant-main {
  flex: 1;
  padding: 16px 0 36px;
}

/* ---------------店铺头部------------------- */
.store-head {
  width: 1200px;
  margin: 0 auto;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  overflow: hidden;
}

.store-head-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 24px;
}

.shop-identity {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
  flex: 1;
}

.shop-logo {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  border: 1px solid #eef0f3;
  border-radius: 10px;
  overflow: hidden;
  background: #f7f8fa;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.shop-logo-text {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: $theme_color;
  color: #fff;
  font-size: 24px;
  font-weight: 600;
}

.shop-info {
  min-width: 0;
  flex: 1;
}

.shop-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.shop-name {
  margin: 0;
  color: #171a26;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.shop-self-badge {
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 4px;
  background: $theme_tint;
  color: $theme_color;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
}

.shop-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.4;
  color: #6b7280;
  font-variant-numeric: tabular-nums;
}

.meta-item {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;

  .meta-val {
    color: #171a26;
    font-weight: 600;
  }
}

.meta-dot {
  color: #d1d5db;
}

.meta-region {
  max-width: 240px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.licence-link {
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

.shop-desc {
  margin: 6px 0 0;
  max-width: 720px;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.shop-actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 10px;
}

.store-collect-btn,
.store-service-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  padding: 0 16px;
  border-radius: 6px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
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

.store-collect-btn {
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

.store-service-btn {
  border: 1px solid #dce0e7;
  background: #fff;
  color: #374151;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }
}

/* ---------------分类导航与店内搜索------------------- */
.store-nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 20px 0 8px;
  border-top: 1px solid #eef0f3;
  min-height: 48px;
}

.store-category {
  flex: 1;
  min-width: 0;
  overflow-x: auto;
}

.cate-list {
  display: flex;
  align-items: stretch;
  height: 48px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cate-item {
  position: relative;
  flex-shrink: 0;
  height: 48px;
  color: #4b5563;
  font-size: 14px;
  line-height: 48px;

  &:hover {
    color: #171a26;
  }

  &.active {
    color: $theme_color;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 0;
      height: 2px;
      border-radius: 2px 2px 0 0;
      background: $theme_color;
    }
  }

  :deep(.el-dropdown) {
    color: inherit;
    font-size: inherit;
    line-height: inherit;
    vertical-align: top;
  }

  :deep(.el-tooltip__trigger:focus-visible) {
    outline: 2px solid $theme_color;
    outline-offset: -3px;
  }
}

.cate-btn {
  display: inline-flex;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: none;
  background: transparent;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: color 0.15s ease;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -3px;
  }
}

.cate-label {
  gap: 3px;

  .el-icon {
    font-size: 12px;
  }
}

.store-search-form {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  height: 32px;
  border: 1px solid #dce0e7;
  border-radius: 6px;
  overflow: hidden;
  background: #f7f8fa;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:focus-within {
    border-color: $theme_color;
    background: #fff;
  }
}

.store-search-input {
  width: 176px;
  height: 100%;
  border: none;
  background: transparent;
  padding: 0 10px;
  font-family: inherit;
  font-size: 12px;
  color: #171a26;

  &:focus {
    outline: none;
  }

  &::placeholder {
    color: #8c929f;
  }
}

.store-search-btn {
  height: 100%;
  padding: 0 12px;
  border: none;
  border-left: 1px solid #eef0f3;
  background: transparent;
  color: #374151;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background: $theme_tint;
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
}

.store-floor-wrap {
  margin-top: 16px;
}

/* ---------------店铺商品区------------------- */
.store-goods-section {
  width: 1200px;
  margin: 16px auto 0;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  box-sizing: border-box;
  overflow: hidden;
}

.store-goods-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 24px;
  height: 52px;
  border-bottom: 1px solid #eef0f3;
}

.toolbar-left {
  display: flex;
  align-items: baseline;
  gap: 12px;
  min-width: 0;
}

.store-goods-hd {
  margin: 0;
  color: #171a26;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.store-goods-count {
  flex-shrink: 0;
  color: #6b7280;
  font-size: 12px;
  font-variant-numeric: tabular-nums;

  strong {
    color: #171a26;
    font-weight: 600;
  }
}

.clear-filter-btn {
  flex-shrink: 0;
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 12px;
  color: $theme_color;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 2px;
  }
}

.toolbar-sort {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
}

.sort-btn {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  border: none;
  background: transparent;
  padding: 4px 2px;
  font-family: inherit;
  font-size: 13px;
  color: #4b5563;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: $theme_color;
  }

  &.active {
    color: $theme_color;
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.price-dir {
  font-size: 12px;
  line-height: 1;
}

/* ---------------骨架屏与状态------------------- */
.goods-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  padding: 20px 24px 24px;
}

.goods-skeleton-card {
  .sk-img {
    width: 100%;
    height: 196px;
    border-radius: 6px;
  }

  .sk-price {
    width: 45%;
    height: 18px;
    margin-top: 10px;
  }

  .sk-title {
    width: 100%;
    height: 14px;
    margin-top: 8px;
  }

  .sk-meta {
    width: 70%;
    height: 12px;
    margin-top: 6px;
  }
}

.goods-state-box {
  padding: 56px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  .state-text {
    margin: 0;
    color: #4b5563;
    font-size: 14px;
  }

  .state-btn {
    height: 34px;
    padding: 0 18px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: #fff;
    color: #171a26;
    font-family: inherit;
    font-size: 13px;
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

/* ---------------商品网格------------------- */
.store-goods-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  margin: 0;
  padding: 20px 24px 24px;
  box-sizing: border-box;
  transition: opacity 0.15s ease;

  &.is-refreshing {
    opacity: 0.65;
    pointer-events: none;
  }
}

.store-goods-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 10px;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  font: inherit;
  text-align: left;
  box-sizing: border-box;
  cursor: pointer;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: color-mix(in srgb, #{$theme_color} 40%, #eef0f3);
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.store-goods-img {
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  background: #f7f8fa;

  :deep(img) {
    transition: transform 0.25s ease;
  }
}

.store-goods-card:hover .store-goods-img :deep(img) {
  transform: scale(1.03);
}

.store-goods-price {
  margin-top: 10px;
}

.price-text {
  color: $theme_color;
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
}

.store-goods-title {
  height: 40px;
  margin: 6px 0 8px;
  overflow: hidden;
  color: #171a26;
  font-size: 13px;
  line-height: 20px;
  word-break: break-word;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  transition: color 0.15s ease;
}

.store-goods-card:hover .store-goods-title {
  color: $theme_color;
}

.store-goods-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  color: #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.store-goods-sales {
  flex-shrink: 0;
}

.goods-page {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  margin: 0;
  padding: 4px 24px 20px;
  box-sizing: border-box;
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
  .licence-link,
  .store-collect-btn,
  .store-service-btn,
  .cate-btn,
  .store-search-form,
  .store-search-btn,
  .sort-btn,
  .store-goods-grid,
  .store-goods-card,
  .store-goods-img :deep(img),
  .store-goods-title,
  .goods-state-box .state-btn {
    transition: none;
  }

  .store-goods-card:hover .store-goods-img :deep(img) {
    transform: none;
  }
}
</style>
