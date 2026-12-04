<template>
  <div class="wrapper">
    <UserCenterLayout>
      <template #extra>
        <el-button class="del-btn" @click="clearAll" type="primary">删除全部</el-button>
      </template>
    <!-- 订单列表 -->
    <el-skeleton v-if="spinShow" :rows="5" animated />
    <el-empty v-else-if="queryFailed" description="加载失败，请重试"><el-button type="primary" @click="getList">重新加载</el-button></el-empty>
    <empty v-else-if="list.length === 0" />
    <ul class="track-list" v-else>
      <li
        v-for="(item, index) in list"
        :key="item.id || index"
      >
        <button
          type="button"
          class="track-card-btn"
          @click="goodsDetail(item.id, item.goodsId)"
        >
          <div class="thumb">
            <img :src="item.thumbnail" loading="lazy" decoding="async" alt="" />
          </div>
          <p class="goods-name">{{ item.goodsName }}</p>
          <p class="goods-price">{{ $filters.unitPrice(item.price, "￥") }}</p>
        </button>
        <button
          type="button"
          class="del-icon"
          :aria-label="item.goodsName ? `删除足迹 ${item.goodsName}` : '删除足迹'"
          @click="clearById(item.goodsId)"
        >
          <el-icon aria-hidden="true"><Delete /></el-icon>
        </button>
      </li>
    </ul>
    <!-- 分页 -->
    <div class="page-size">
      <el-pagination
        v-model:current-page="params.pageNumber"
        v-model:page-size="params.pageSize"
        :total="total"
        :page-sizes="[20, 50, 100]"
        layout="sizes, prev, pager, next, jumper"
        @current-change="changePageNum"
        @size-change="changePageSize"
      />
    </div>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { catchHandledRequestError } from "@/utils/requestError";
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { Delete } from '@element-plus/icons-vue';
import { tracksList, clearTracks, clearTracksById } from "@/api/member";

defineOptions({ name: "MyTrack" });

const router = useRouter();

const list = ref([]); // 我的足迹，商品列表
const queryFailed = ref(false); // 区分加载失败与暂无记录，支持重新查询
let listRequestVersion = 0; // 仅允许最后一次查询更新列表与加载状态
const spinShow = ref(false); // 控制loading是否加载
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  order: "desc",
  sort: "updateTime",
});
const total = ref(0);

function goodsDetail(skuId, goodsId) {
  // 跳转商品详情
  let routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

// 跳转店铺首页
function shopPage(id) {
  router.push({
    path: "/merchant",
    query: { id: id },
  });
}

function clearAll() {
  // 清除全部足迹
  Modal.confirm({
    title: "删除",
    content: "<p>确定要删除全部足迹吗？</p>",
    onOk: () => {
      clearTracks().then((res) => {
        if (res.success) {
          Message.success("删除成功");
          getList();
        }
      });
    },
    onCancel: () => {},
  });
}

function clearById(id) {
  // 清除全部足迹
  clearTracksById(id).then((res) => {
    if (res.success) {
      Message.success("删除成功");
      getList();
    }
  });
}

function changePageNum(val) {
  // 修改页码
  params.pageNumber = val;
  getList();
}

function changePageSize(val) {
  // 修改页数
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

function getList() {
  // 获取足迹列表
  const version = ++listRequestVersion;
  queryFailed.value = false;
  spinShow.value = true;
  tracksList(params).then((res) => {
    if (version !== listRequestVersion) return;
    if (res.success && res.result.records.length) {
      list.value = res.result.records.filter(item =>{
        return item != null
      });
      total.value = res.result.total
    } else {
      list.value = [];
    }
  }).catch((error) => {
    if (version !== listRequestVersion) {
      catchHandledRequestError(error);
      return;
    }
    queryFailed.value = true;
    list.value = [];
    total.value = 0;
    catchHandledRequestError(error);
  }).finally(() => {
    if (version === listRequestVersion) spinShow.value = false;
  });
}

onMounted(() => {
  getList();
});
</script>
<style scoped lang="scss">
.wrapper {
  margin-bottom: 40px;
}
.del-btn {
  margin: 0;
}

.track-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    position: relative;
    box-sizing: border-box;

    &:hover,
    &:focus-within {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);

      .del-icon {
        display: flex;
      }
    }
  }

  .track-card-btn {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: -2px;
    }
  }

  .thumb {
    width: 100%;
    aspect-ratio: 1;
    background: #f5f5f5;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .goods-name {
    margin: 10px 12px 0;
    color: #333;
    font-size: 13px;
    line-height: 1.4;
    height: 36px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
  }

  .goods-price {
    margin: 8px 12px 12px;
    color: $theme_color;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }

  .del-icon {
    display: none;
    align-items: center;
    justify-content: center;
    position: absolute;
    right: 8px;
    top: 8px;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.55);
    color: #fff;
    font-size: 14px;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }
  }
}
.page-size {
  margin: 15px 0px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
</style>
