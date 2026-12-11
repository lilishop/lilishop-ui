<template>
  <div class="goods-detail-page">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>

    <div class="shop-item-path" v-if="categoryBar.length || goodsMsg.data">
      <div class="shop-nav-container">
        <el-breadcrumb>
          <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
          <el-breadcrumb-item
            v-for="(item, index) in categoryBar"
            :to="goGoodsList(index)"
            :key="item.id || index"
          >
            {{ item.name }}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>

    <main class="goods-detail-body">
      <!-- 首次加载骨架屏 -->
      <div v-if="isLoading && !goodsMsg.data" class="detail-skeleton-card" aria-busy="true">
        <el-skeleton :rows="8" animated />
      </div>

      <!-- 下架空态 -->
      <div v-else-if="takeDownSale" class="detail-state-card">
        <empty _Title="当前商品已下架">
          <div class="sale-btn">
            <el-button size="small" class="mr_10" @click="target('/')">返回首页</el-button>
            <el-button size="small" @click="target('/goodsList')">返回商品列表</el-button>
          </div>
        </empty>
      </div>

      <!-- 加载失败重试态 -->
      <div v-else-if="loadError && !goodsMsg.data" class="detail-state-card">
        <p class="state-msg">商品详情加载失败，请稍后重试</p>
        <div class="sale-btn">
          <el-button size="small" type="danger" @click="getGoodsDetail()">重新加载</el-button>
          <el-button size="small" @click="target('/goodsList')">返回商品列表</el-button>
        </div>
      </div>

      <!-- 商品主信息与图文详情 -->
      <template v-else-if="goodsMsg.data">
        <ShowGoods @handleClickSku="targetClickSku" :detail="goodsMsg"></ShowGoods>
        <ShowGoodsDetail :detail="goodsMsg"></ShowGoodsDetail>
      </template>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script>
export default {
  name: "GoodsDetail",
  beforeRouteEnter(to, from, next) {
    window.scrollTo(0, 0);
    next();
  },
};
</script>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import storage from "@/plugins/storage.js";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";
import ShowGoods from "@/components/goodsDetail/ShowGoods";
import empty from "@/components/empty/Main";
import ShowGoodsDetail from "@/components/goodsDetail/ShowGoodsDetail";
import { goodsSkuDetail } from "@/api/goods";
import { getGoodsDistribution } from "@/api/member";

const route = useRoute();
const router = useRouter();

const goodsMsg = ref({});
const isLoading = ref(false);
const loadError = ref(false);
const categoryBar = ref([]);
const takeDownSale = ref(false);
let detailReqSeq = 0;

/**
 * 跳转至站内指定路径
 * @param {string} url 目标路径
 */
function target(url) {
  router.push({ path: url });
}

/**
 * 响应 SKU 规格切换并重新拉取对应 SKU 详情
 * @param {{skuId: string, goodsId: string}} val 选中的 SKU 参数
 */
function targetClickSku(val) {
  getGoodsDetail(val);
}

/**
 * 拉取商品 SKU 详情（带请求序号防连点 SKU 乱序覆盖，并兼容分销员绑定）
 * @param {Object} [val] 可选 SKU 查询参数，不传时取当前路由 query
 */
function getGoodsDetail(val) {
  const seq = ++detailReqSeq;
  isLoading.value = true;
  loadError.value = false;
  takeDownSale.value = false;
  const params = val || route.query;

  // 分销员 ID：优先取本次入参，其次读取缓存
  const distributionId =
    params && params.distributionId
      ? params.distributionId
      : storage.getItem("distributionId");
  if (distributionId) {
    storage.setItem("distributionId", distributionId);
    getGoodsDistribution(distributionId)
      .then((res) => {
        if (res && res.success) {
          storage.removeItem("distributionId");
        }
      })
      .catch(() => {
        // 分销绑定失败不阻塞商品详情浏览
      });
  }

  goodsSkuDetail(params)
    .then((res) => {
      if (seq !== detailReqSeq) return;
      if (res && res.success && res.result?.data) {
        const result = res.result;
        const cateName = Array.isArray(result.categoryName) ? result.categoryName : [];
        const cateId = String(result.data.categoryPath || "")
          .split(",")
          .filter(Boolean);
        categoryBar.value = cateId.map((id, index) => ({
          id,
          name: cateName[index] || "",
        }));
        goodsMsg.value = result;
        if (!goodsMsg.value.data.intro) {
          goodsMsg.value.data.intro = "";
        }

        const syncDocumentTitle = () => {
          if (result.data?.goodsName) {
            document.title = result.data.goodsName;
          }
        };
        const resolvedSkuId = result.data?.id != null ? String(result.data.id) : "";
        const resolvedGoodsId = result.data?.goodsId != null ? String(result.data.goodsId) : "";
        if (
          resolvedSkuId &&
          (String(route.query.skuId || "") !== resolvedSkuId ||
            (resolvedGoodsId && String(route.query.goodsId || "") !== resolvedGoodsId))
        ) {
          router
            .replace({
              path: route.path,
              query: {
                ...route.query,
                skuId: resolvedSkuId,
                ...(resolvedGoodsId ? { goodsId: resolvedGoodsId } : {}),
              },
            })
            .finally(syncDocumentTitle);
        } else {
          syncDocumentTitle();
        }
      } else {
        loadError.value = true;
        if (res?.message) {
          Message.error(res.message);
        }
      }
    })
    .catch((e) => {
      if (seq !== detailReqSeq) return;
      if (e && e.code === 11001) {
        takeDownSale.value = true;
      } else {
        loadError.value = true;
      }
    })
    .finally(() => {
      if (seq !== detailReqSeq) return;
      isLoading.value = false;
    });
}

/**
 * 生成面包屑对应分类的商品列表路由对象
 * @param {number} currIndex 当前点击的分类层级下标
 * @returns {{path: string, query: {categoryId: string}}} 路由跳转对象
 */
function goGoodsList(currIndex) {
  const arr = [];
  categoryBar.value.forEach((e, index) => {
    if (index <= currIndex && e.id) {
      arr.push(e.id);
    }
  });
  return {
    path: "/goodsList",
    query: { categoryId: arr.toString() },
  };
}

getGoodsDetail();
</script>

<style scoped lang="scss">
.goods-detail-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.goods-detail-body {
  flex: 1;
}

.shop-item-path {
  height: 44px;
  background: transparent;
  color: #6b7280;
}

.shop-nav-container {
  width: 1200px;
  height: 100%;
  margin: 0 auto;
  position: relative;
  display: flex;
  align-items: center;

  :deep(.el-breadcrumb) {
    line-height: 1;
    font-size: 13px;
  }

  :deep(.el-breadcrumb__inner) {
    color: #6b7280;
    font-weight: 400;
  }

  :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
    color: #171a26;
  }
}

.detail-skeleton-card,
.detail-state-card {
  width: 1200px;
  margin: 16px auto 32px;
  padding: 40px 28px;
  background: #fff;
  border: 1px solid #eef0f3;
  border-radius: 8px;
  box-sizing: border-box;
}

.detail-state-card {
  text-align: center;

  .state-msg {
    margin: 0 0 16px;
    color: #4b5563;
    font-size: 14px;
  }
}

.sale-btn {
  margin: 12px 0 0;
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>
