<template>
  <div class="tracks-page">
    <header class="page-head">
      <div class="page-head-copy">
        <div class="title-row">
          <h1 class="page-title">我的足迹</h1>
          <span v-if="!spinShow && total > 0" class="tracks-count">共 {{ total }} 件</span>
        </div>
        <p class="page-sub">按最近浏览时间记录你查看过的商品</p>
      </div>
      <el-button
        v-if="list.length > 0"
        size="small"
        @click="clearAll"
      >
        清空足迹
      </el-button>
    </header>

    <el-skeleton v-if="spinShow" :rows="5" animated />
    <el-empty v-else-if="queryFailed" description="加载失败，请重试">
      <el-button type="primary" size="small" @click="getList">重新加载</el-button>
    </el-empty>
    <empty v-else-if="list.length === 0" _Title="暂无浏览足迹" />

    <ul v-else class="track-grid">
      <li
        v-for="(item, index) in list"
        :key="item.id || item.goodsId || index"
        class="track-item"
      >
        <button
          type="button"
          class="track-card-btn"
          @click="goodsDetail(item.id, item.goodsId)"
        >
          <div class="thumb">
            <img :src="item.thumbnail" :alt="item.goodsName || '商品图片'" loading="lazy" decoding="async" />
          </div>
          <p class="goods-name">{{ item.goodsName }}</p>
          <p class="goods-price">¥{{ $filters.unitPrice(item.price) }}</p>
        </button>
        <button
          type="button"
          class="del-btn"
          :aria-label="item.goodsName ? `移除足迹 ${item.goodsName}` : '移除足迹'"
          title="移除此条足迹"
          @click="clearById(item.goodsId)"
        >
          ×
        </button>
      </li>
    </ul>

    <div v-if="total > 0" class="page-size">
      <el-pagination
        v-model:current-page="params.pageNumber"
        v-model:page-size="params.pageSize"
        :total="total"
        :page-sizes="[20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="changePageNum"
        @size-change="changePageSize"
      />
    </div>
  </div>
</template>

<script setup>
import { catchHandledRequestError } from "@/utils/requestError";
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { tracksList, clearTracks, clearTracksById } from "@/api/member";

defineOptions({ name: "MyTrack" });

const router = useRouter();

const list = ref([]);
const queryFailed = ref(false);
let listRequestVersion = 0;
const spinShow = ref(false);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  order: "desc",
  sort: "updateTime",
});
const total = ref(0);

/**
 * 在新标签页打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/**
 * 二次确认后清空全部浏览足迹
 */
function clearAll() {
  Modal.confirm({
    title: "清空足迹",
    content: "确定要清空全部浏览足迹吗？",
    onOk: () => {
      clearTracks().then((res) => {
        if (res.success) {
          Message.success("已清空全部足迹");
          params.pageNumber = 1;
          getList();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 删除单条商品浏览足迹，删空当前页时自动回退上一页
 * @param {string} id 商品 ID
 */
function clearById(id) {
  clearTracksById(id).then((res) => {
    if (res.success) {
      Message.success("已移除该条足迹");
      if (list.value.length <= 1 && params.pageNumber > 1) {
        params.pageNumber -= 1;
      }
      getList();
    }
  });
}

/**
 * 翻页回调
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  getList();
}

/**
 * 修改每页条数回调
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

/**
 * 拉取足迹分页数据，使用请求版本号避免旧响应覆盖最新状态
 */
function getList() {
  const version = ++listRequestVersion;
  queryFailed.value = false;
  spinShow.value = true;
  tracksList({ ...params })
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success && res.result && Array.isArray(res.result.records) && res.result.records.length) {
        list.value = res.result.records.filter((item) => item != null);
        total.value = Number(res.result.total) || list.value.length;
      } else {
        list.value = [];
        total.value = 0;
      }
    })
    .catch((error) => {
      if (version !== listRequestVersion) {
        catchHandledRequestError(error);
        return;
      }
      queryFailed.value = true;
      list.value = [];
      total.value = 0;
      catchHandledRequestError(error);
    })
    .finally(() => {
      if (version === listRequestVersion) spinShow.value = false;
    });
}

onMounted(() => {
  getList();
});
</script>

<style scoped lang="scss">
.tracks-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.page-title {
  margin: 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.tracks-count {
  color: #8c929f;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.track-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.track-item {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;

  &:hover,
  &:focus-within {
    .thumb img {
      transform: scale(1.03);
    }

    .goods-name {
      color: $theme_color;
    }

    .del-btn {
      opacity: 1;
    }
  }
}

.track-card-btn {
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

.thumb {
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

.del-btn {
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

.page-size {
  margin: 8px 0;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

@media (max-width: 1024px) {
  .track-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .track-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .del-btn {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .thumb img,
  .goods-name,
  .del-btn {
    transition: none;
  }

  .track-item:hover .thumb img,
  .track-item:focus-within .thumb img {
    transform: none;
  }
}
</style>
