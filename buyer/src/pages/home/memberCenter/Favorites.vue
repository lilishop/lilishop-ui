<template>
  <div class="wrapper">
    <UserCenterLayout
      v-if="!homePage"
      :tabs="favoriteWay"
      :active-tab="activeTabIndex"
      @tab-change="change"
    >
      <template #extra>
        <span v-if="!spinShow && total > 0" class="fav-count">
          共 {{ total }} {{ params.type === "GOODS" ? "件商品" : "家店铺" }}
        </span>
      </template>

      <el-skeleton v-if="spinShow" :rows="4" animated class="fav-skeleton" />
      <el-empty v-else-if="queryFailed" description="加载收藏失败，请重试">
        <el-button type="primary" size="small" @click="loadFavorites">重新加载</el-button>
      </el-empty>
      <empty
        v-else-if="!list.length"
        :_Title="params.type === 'GOODS' ? '暂无收藏商品' : '暂无收藏店铺'"
      />

      <!-- 收藏商品：4 列清爽网格 -->
      <ul v-else-if="params.type === 'GOODS'" class="goods-grid">
        <li
          v-for="(item, index) in list"
          :key="item.skuId || item.id || index"
          class="goods-item"
        >
          <button
            type="button"
            class="goods-card-btn"
            @click="buynow(item.skuId, item.goodsId)"
          >
            <div class="goods-thumb">
              <img
                :src="item.image"
                :alt="item.goodsName || '商品图片'"
                loading="lazy"
                decoding="async"
                @error="$event.target.style.visibility = 'hidden'"
              />
            </div>
            <p class="goods-name">{{ item.goodsName }}</p>
            <p class="goods-price">¥{{ $filters.unitPrice(item.price) }}</p>
          </button>
          <button
            type="button"
            class="remove-btn"
            :aria-label="item.goodsName ? `取消收藏 ${item.goodsName}` : '取消收藏'"
            title="取消收藏"
            @click="cancel(item.skuId)"
          >
            ×
          </button>
        </li>
      </ul>

      <!-- 收藏店铺：2 列简洁店铺卡 -->
      <div v-else class="store-grid">
        <article
          v-for="(item, index) in list"
          :key="item.id || index"
          class="store-card"
        >
          <div class="store-top">
            <button
              type="button"
              class="store-logo-btn"
              :aria-label="item.storeName ? `进入 ${item.storeName}` : '进入店铺'"
              @click="goShop(item.id)"
            >
              <img
                :src="item.storeLogo"
                :alt="item.storeName || '店铺图标'"
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
                @error="$event.target.style.visibility = 'hidden'"
              />
            </button>
            <div class="store-info">
              <button type="button" class="store-name" @click="goShop(item.id)">
                {{ item.storeName }}
              </button>
              <div v-if="item.selfOperated" class="store-self">平台自营</div>
            </div>
          </div>

          <div class="store-footer">
            <button type="button" class="store-action is-primary" @click="goShop(item.id)">
              进入店铺 ›
            </button>
            <button type="button" class="store-action" @click="cancelStore(item.id)">
              取消收藏
            </button>
          </div>
        </article>
      </div>

      <div v-if="total > 0" class="fav-pagination">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 40, 80]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePageNum"
          @size-change="changePageSize"
        />
      </div>
    </UserCenterLayout>

    <!-- 嵌入模式（兼容旧引用） -->
    <template v-else>
      <card
        _Title="近期收藏"
        :_Size="16"
        :_Tabs="favoriteWay"
        :_ActiveTab="activeTabIndex"
        @_Change="change"
        _More="全部收藏"
        _Src="/home/Favorites"
      ></card>
      <el-skeleton v-if="spinShow" :rows="4" animated class="fav-skeleton" />
      <empty v-else-if="!list.length" />
      <ul v-else-if="params.type === 'GOODS'" class="goods-grid">
        <li
          v-for="(item, index) in list"
          :key="item.skuId || item.id || index"
          class="goods-item"
        >
          <button
            type="button"
            class="goods-card-btn"
            @click="buynow(item.skuId, item.goodsId)"
          >
            <div class="goods-thumb">
              <img
                :src="item.image"
                :alt="item.goodsName || '商品图片'"
                loading="lazy"
                decoding="async"
                @error="$event.target.style.visibility = 'hidden'"
              />
            </div>
            <p class="goods-name">{{ item.goodsName }}</p>
            <p class="goods-price">¥{{ $filters.unitPrice(item.price) }}</p>
          </button>
        </li>
      </ul>
      <div v-else class="store-grid">
        <article
          v-for="(item, index) in list"
          :key="item.id || index"
          class="store-card"
        >
          <div class="store-top">
            <button type="button" class="store-logo-btn" @click="goShop(item.id)">
              <img :src="item.storeLogo" width="56" height="56" loading="lazy" decoding="async" alt="" />
            </button>
            <div class="store-info">
              <button type="button" class="store-name" @click="goShop(item.id)">
                {{ item.storeName }}
              </button>
              <div v-if="item.selfOperated" class="store-self">平台自营</div>
            </div>
          </div>
          <div class="store-footer">
            <button type="button" class="store-action is-primary" @click="goShop(item.id)">
              进入店铺 ›
            </button>
            <button type="button" class="store-action" @click="cancelStore(item.id)">
              取消收藏
            </button>
          </div>
        </article>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { collectList, cancelCollect, storeCollectList, cancelStoreCollect } from "@/api/member.js";

defineOptions({ name: "Favorites" });

const props = defineProps({
  homePage: {
    type: Boolean,
    default: false,
  },
});

const route = useRoute();
const router = useRouter();

const favoriteWay = ref(["收藏商品", "收藏店铺"]);
const list = ref([]);
const total = ref(0);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  type: route.query.type === "STORE" ? "STORE" : "GOODS",
});
const spinShow = ref(false);
const queryFailed = ref(false);
let listRequestVersion = 0;

const activeTabIndex = computed(() => (params.type === "STORE" ? 1 : 0));

/**
 * 按当前选中页签拉取对应收藏分页数据
 */
function loadFavorites() {
  if (params.type === "STORE") {
    getStoreList();
  } else {
    getList();
  }
}

/**
 * 拉取商品收藏分页列表，通过请求序号避免切 tab 时旧响应串入
 */
function getList() {
  const version = ++listRequestVersion;
  spinShow.value = true;
  queryFailed.value = false;
  collectList({ ...params })
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success && res.result) {
        list.value = (res.result.records || []).filter((item) => item != null);
        total.value = Number(res.result.total) || list.value.length;
      } else {
        list.value = [];
        total.value = 0;
      }
    })
    .catch(() => {
      if (version !== listRequestVersion) return;
      queryFailed.value = true;
      list.value = [];
      total.value = 0;
    })
    .finally(() => {
      if (version === listRequestVersion) spinShow.value = false;
    });
}

/**
 * 拉取店铺收藏分页列表，通过请求序号避免切 tab 时旧响应串入
 */
function getStoreList() {
  const version = ++listRequestVersion;
  spinShow.value = true;
  queryFailed.value = false;
  storeCollectList({ ...params })
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success && res.result) {
        list.value = (res.result.records || []).filter((item) => item != null);
        total.value = Number(res.result.total) || list.value.length;
      } else {
        list.value = [];
        total.value = 0;
      }
    })
    .catch(() => {
      if (version !== listRequestVersion) return;
      queryFailed.value = true;
      list.value = [];
      total.value = 0;
    })
    .finally(() => {
      if (version === listRequestVersion) spinShow.value = false;
    });
}

/**
 * 切换收藏商品与收藏店铺页签
 * @param {number} index 页签下标
 */
function change(index) {
  params.type = index === 1 ? "STORE" : "GOODS";
  params.pageNumber = 1;
  loadFavorites();
}

/**
 * 翻页回调
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  loadFavorites();
}

/**
 * 修改每页条数回调
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  loadFavorites();
}

/**
 * 取消商品收藏，删空当前页时自动回退上一页
 * @param {string} id SKU ID
 */
function cancel(id) {
  Modal.confirm({
    title: "取消收藏",
    content: "确定取消收藏该商品吗？",
    onOk: () => {
      cancelCollect("GOODS", id).then((res) => {
        if (res.success) {
          Message.success("已取消收藏");
          if (list.value.length <= 1 && params.pageNumber > 1) {
            params.pageNumber -= 1;
          }
          getList();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 取消店铺收藏，删空当前页时自动回退上一页
 * @param {string} id 店铺 ID
 */
function cancelStore(id) {
  Modal.confirm({
    title: "取消收藏",
    content: "确定取消收藏该店铺吗？",
    onOk: () => {
      cancelStoreCollect("STORE", id).then((res) => {
        if (res.success) {
          Message.success("已取消收藏");
          if (list.value.length <= 1 && params.pageNumber > 1) {
            params.pageNumber -= 1;
          }
          getStoreList();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 在新标签页打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function buynow(skuId, goodsId) {
  const url = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(url.href, "_blank", "noopener,noreferrer");
}

/**
 * 跳转至店铺首页
 * @param {string} id 店铺 ID
 */
function goShop(id) {
  router.push({
    path: "/merchant",
    query: { id },
  });
}

onMounted(() => {
  if (props.homePage) params.pageSize = 5;
  loadFavorites();
});
</script>

<style scoped lang="scss">
.wrapper {
  margin-bottom: 32px;
}

.fav-count {
  color: #8c929f;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.fav-skeleton {
  padding-top: 16px;
}

.goods-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px 16px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}

.goods-item {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;

  &:hover,
  &:focus-within {
    .goods-thumb img {
      transform: scale(1.03);
    }

    .goods-name {
      color: $theme_color;
    }

    .remove-btn {
      opacity: 1;
    }
  }
}

.goods-card-btn {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-family: inherit;
  text-align: left;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 3px;
  }
}

.goods-thumb {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  background: #f5f6f8;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.24s ease;
  }
}

.goods-name {
  margin: 10px 0 0;
  color: #1f2430;
  font-size: 13px;
  line-height: 1.45;
  height: 38px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-word;
  transition: color 0.18s ease;
}

.goods-price {
  margin: 6px 0 0;
  color: $theme_color;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.remove-btn {
  position: absolute;
  right: 8px;
  top: 8px;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(20, 23, 31, 0.56);
  color: #fff;
  font-size: 16px;
  line-height: 26px;
  text-align: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.16s ease, background-color 0.16s ease;

  &:hover {
    background: rgba(20, 23, 31, 0.8);
  }

  &:focus-visible {
    opacity: 1;
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
}

.store-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.store-card {
  display: flex;
  flex-direction: column;
  padding: 18px 20px 14px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: #f7f8fa;
  transition: background-color 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: #fff;
    border-color: #dce1e8;
  }
}

.store-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.store-logo-btn {
  flex: 0 0 56px;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.store-info {
  flex: 1;
  min-width: 0;
}

.store-name {
  border: none;
  background: transparent;
  padding: 0;
  max-width: 100%;
  font-family: inherit;
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.store-self {
  margin-top: 3px;
  color: $theme_color;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
}

.store-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid #eceff3;
}

.store-action {
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  color: #6b7280;
  cursor: pointer;
  border-radius: 3px;
  transition: color 0.18s ease;

  &.is-primary {
    color: #14171f;
    font-weight: 500;
  }

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.fav-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (max-width: 1024px) {
  .goods-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .store-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .goods-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .remove-btn {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .goods-thumb img,
  .goods-name,
  .remove-btn,
  .store-card,
  .store-name,
  .store-action {
    transition: none;
  }

  .goods-item:hover .goods-thumb img,
  .goods-item:focus-within .goods-thumb img {
    transform: none;
  }
}
</style>
