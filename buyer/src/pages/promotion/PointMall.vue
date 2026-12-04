<template>
  <div class="point-mall">
    <TopBar></TopBar>
    <SearchHeader></SearchHeader>
    <div class="mall-container">
      <div class="mall-header">
        <el-tabs v-model="mallTab" class="mall-tabs">
          <el-tab-pane label="积分商品" name="goods" />
          <el-tab-pane label="积分兑券" name="coupons" />
        </el-tabs>
        <el-select
          v-if="mallTab === 'goods'"
          v-model="cateId"
          size="small"
          class="cate-select-con"
          aria-label="选择积分商品分类"
          placeholder="全部分类"
          @change="selectCate"
        >
          <el-option v-for="cate in cateList" :key="cate.id" :label="cate.name" :value="cate.id" />
        </el-select>
      </div>
      <PointsCouponMall v-if="mallTab === 'coupons'" />
      <div v-show="mallTab === 'goods'">
        <!-- 列表 -->
        <div class="goods-list">
          <empty v-if="goodsList.length === 0" />
          <button
            v-else
            type="button"
            class="goods-show-info"
            v-for="(item, index) in goodsList"
            :key="item.id || index"
            @click="goGoodsDetail(item.id)"
          >
            <div class="goods-show-img">
              <img :src="itemThumbnail(item)" loading="lazy" decoding="async" alt="" />
            </div>
            <div class="goods-show-price">
              <span>
                <span class="seckill-price text-danger">{{item.points}}积分</span>
              </span>
            </div>
            <div class="goods-show-detail">
              <span>{{ itemGoodsName(item) }}</span>
            </div>
            <div class="goods-show-num">
              已有<span>{{ item.commentNum || 0 }}</span>人评价
            </div>
            <div class="goods-show-seller">
              <span>{{ item.storeName }}</span>
            </div>
          </button>
        </div>
        <div v-if="total > 0" class="page-size">
          <el-pagination v-model:current-page="params.pageNumber" v-model:page-size="params.pageSize"
            :total="total" @current-change="changePageNum"
            @size-change="changePageSize" layout="total, sizes, prev, pager, next"></el-pagination>
        </div>
      </div>
    </div>
    <BaseFooter></BaseFooter>
  </div>
</template>
<script setup>
import { onMounted, reactive, ref } from "vue";
import TopBar from '@/components/indexDecorate/components/TopBar.vue';
import SearchHeader from '@/components/indexDecorate/components/SearchHeader.vue';
import { useRoute, useRouter } from "vue-router";
import { pointGoods, pointGoodsCategory } from "@/api/promotion.js";
import PointsCouponMall from './PointsCouponMall.vue';
const mallTab = ref('goods');

const route = useRoute();
const router = useRouter();

const goodsList = ref([]); // 积分商品列表
const cateList = ref([{ // 商品分类
  name: "全部分类",
  id: 0,
}]); // 积分分类列表
// 商品列表请求参数
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  pointsGoodsCategoryId: "",
});
const total = ref(0); // 商品总数
const cateId = ref(""); // 店铺分类id

onMounted(() => {
  params.pointsGoodsCategoryId = route.query.categoryId || "";
  cateId.value = route.query.categoryId || 0;
  getList();
  getCate();
});

/** 列表 API 返回 PointsGoods（thumbnail/goodsName 在顶层）；详情 API 才有 goodsSku */
function itemThumbnail(item) {
  return item?.goodsSku?.thumbnail || item?.thumbnail || "";
}

function itemGoodsName(item) {
  return item?.goodsSku?.goodsName || item?.goodsName || "";
}

// 获取列表
function getList() {
  pointGoods(params).then((res) => {
    if (res.success) {
      goodsList.value = res.result.records;
      total.value = res.result.total;
    }
  });
}

// 获取分类
function getCate() {
  pointGoodsCategory(params).then((res) => {
    if (res.success) {
      cateList.value.push(...res.result.records);
    }
  });
}

// 选择商品分类
function selectCate(val) {
  const nextCateId = val === 0 || val === undefined || val === null ? "" : val;
  params.pageNumber = 1;
  params.pointsGoodsCategoryId = nextCateId;
  getList();
  router.push({ query: nextCateId ? { categoryId: nextCateId } : {} });
}

// 跳转商品详情
function goGoodsDetail(id) {
  router.push({ path: "/pointGoodsDetail", query: { id } });
  // let routerUrl = router.resolve({
  //   path: '/pointGoodsDetail',
  //   query: {id}
  // })
  // window.open(routerUrl.href, '_blank')
}

// 修改页码
function changePageNum(val) {
  params.pageNumber = val;
  getList();
}

// 修改页数
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}
</script>
<style lang="scss" scoped>
.mall-container {
  max-width: 1200px;
  margin: 16px auto 24px;
  background: #fff;
  border-radius: 10px;
  padding: 12px 24px 24px;
  box-sizing: border-box;
}
.mall-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid #e4e7ed;
  margin-bottom: 16px;
}
.mall-tabs {
  flex: 1;
}
.mall-tabs :deep(.el-tabs__header) {
  margin-bottom: 0;
}
.mall-tabs :deep(.el-tabs__nav-wrap::after) {
  display: none;
}
@import '../../assets/styles/goodsList.scss';
.goods-list,
.page-size {
  width: 100%;
}
.goods-show-info {
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}
.seckill-price {
  font-size: 18px;
  font-variant-numeric: tabular-nums;
}
.goods-show-num {
  font-variant-numeric: tabular-nums;
}
.point-mall{
  position: relative;
}
.category {
  width: 1200px;
  margin: 0 auto;
  display: flex;
  height: 30px;
  line-height: 30px;
  background-color:#005aa0;
  color: #fff;
  li{
    margin: 0 10px;
    &:hover{
      cursor: pointer;
      color: $theme_color;
    }
  }

  .selected-cate{
    color: $theme_color;
  }
}
.page-size {
  width: 1200px;
  margin: 10px auto;
  display: flex;
  justify-content: flex-end;
}
.promotion-decorate::before,.promotion-decorate::after{
  background-image: url('/src/assets/images/sprite@2x.png');
}
.cate-select-con{
  width: 150px;
  flex-shrink: 0;
}
</style>
