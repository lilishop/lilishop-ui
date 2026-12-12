<template>
  <div class="complain-list-page">
    <UserCenterLayout>
      <!-- 首次加载骨架屏 -->
      <div v-if="loading && !loaded" class="state-skeleton" aria-busy="true">
        <el-skeleton :rows="5" animated />
      </div>

      <!-- 加载失败提示 -->
      <div v-else-if="loadError" class="state-box">
        <p class="state-text">投诉列表加载失败，请稍后重试</p>
        <el-button type="primary" size="small" @click="getList">重新加载</el-button>
      </div>

      <!-- 空态 -->
      <empty v-else-if="list.length === 0" _Title="暂无投诉记录" />

      <!-- 投诉卡片列表 -->
      <div v-else class="complain-list">
        <div class="complain-cols">
          <span>商品信息</span>
          <span>投诉状态</span>
          <span>投诉主题</span>
          <span>投诉内容</span>
          <span>操作</span>
        </div>

        <article class="complain-card" v-for="(item, index) in list" :key="item.id || index">
          <div class="complain-head">
            <div class="order-sn">
              <span class="head-time">{{ item.createTime }}</span>
              <span class="head-meta">投诉单号：{{ item.id }}</span>
              <span class="head-meta">{{ item.afterSaleSn ? `售后单号：${item.afterSaleSn}` : "历史订单投诉" }}</span>
            </div>
          </div>

          <div class="complain-body">
            <div class="goods">
              <button
                type="button"
                class="goods-thumb"
                :aria-label="item.goodsName ? `查看 ${item.goodsName} 详情` : '查看商品详情'"
                @click="goGoodsDetail(item.skuId, item.goodsId)"
              >
                <img
                  :src="item.goodsImage"
                  width="60"
                  height="60"
                  loading="lazy"
                  decoding="async"
                  alt=""
                  @error="$event.target.style.visibility = 'hidden'"
                />
              </button>
              <button
                type="button"
                class="goods-name"
                @click="goGoodsDetail(item.skuId, item.goodsId)"
              >
                {{ item.goodsName }}
              </button>
            </div>

            <div class="complain-cell">
              <span class="status-text" :class="statusToneClass(item.complainStatus)">
                {{ statusLabel[item.complainStatus] || item.complainStatus }}
              </span>
            </div>

            <div class="complain-topic">{{ item.complainTopic }}</div>
            <div class="complain-content">{{ item.content }}</div>

            <div class="complain-ops">
              <button type="button" class="op-btn is-primary" @click="goDetail(item.id)">查看详情</button>
              <button
                v-if="item.complainStatus === 'APPLYING' || item.complainStatus === 'NEW'"
                type="button"
                class="op-btn is-danger"
                @click="cancel(item.id)"
              >
                取消投诉
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- 分页：多页时显示 -->
      <div v-if="total > params.pageSize" class="page-size">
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
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { complainList, clearComplain } from "@/api/member.js";

defineOptions({ name: "ComplainList" });

const router = useRouter();

const loading = ref(false);
const loaded = ref(false);
const loadError = ref(false);
const list = ref([]);
const total = ref(0);
let reqSeq = 0;

const statusLabel = {
  NO_APPLY: "未申请",
  APPLYING: "申请中",
  COMMUNICATION: "对话中",
  WAIT_ARBITRATION: "待仲裁",
  COMPLETE: "已完成",
  EXPIRED: "已失效",
  CANCEL: "已取消",
  NEW: "待审核",
};

const params = reactive({
  pageNumber: 1,
  pageSize: 20,
});

/**
 * 返回投诉状态语义色类名
 * @param {string} status 投诉状态码
 * @returns {string} 样式类名
 */
function statusToneClass(status) {
  if (status === "COMPLETE") return "is-done";
  if (status === "APPLYING" || status === "NEW" || status === "COMMUNICATION" || status === "WAIT_ARBITRATION") {
    return "is-active";
  }
  return "is-muted";
}

/**
 * 拉取投诉列表（带请求序号防翻页串数据）
 */
function getList() {
  const seq = ++reqSeq;
  loading.value = true;
  loadError.value = false;
  complainList(params)
    .then((res) => {
      if (seq !== reqSeq) return;
      if (res && res.success) {
        list.value = res.result?.records || [];
        total.value = Number(res.result?.total) || 0;
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      if (seq !== reqSeq) return;
      loadError.value = true;
    })
    .finally(() => {
      if (seq !== reqSeq) return;
      loading.value = false;
      loaded.value = true;
    });
}

/** 页码切换 */
function changePageNum(val) {
  params.pageNumber = val;
  getList();
}

/** 每页条数切换 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

/**
 * 取消投诉申请
 * @param {string} id 投诉单 ID
 */
function cancel(id) {
  Modal.confirm({
    title: "取消投诉",
    content: "确定取消投诉吗？",
    onOk: () => {
      clearComplain(id).then((res) => {
        if (res.success) {
          Message.success("取消投诉成功");
          getList();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 跳转至投诉详情页
 * @param {string} id 投诉单 ID
 */
function goDetail(id) {
  router.push({ path: "/home/complainDetail", query: { id } });
}

/**
 * 在新标签页打开对应商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function goGoodsDetail(skuId, goodsId) {
  if (!goodsId && !skuId) return;
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { goodsId, skuId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

onMounted(() => {
  getList();
});
</script>

<style scoped lang="scss">
.state-skeleton {
  padding: 12px 0;
}

.state-box {
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.state-text {
  margin: 0;
  color: #5a606c;
  font-size: 14px;
}

.page-size {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.complain-list {
  --complain-cols: minmax(220px, 1.3fr) 92px minmax(110px, 0.8fr) minmax(160px, 1.4fr) 96px;
  --complain-gap: 12px;
}

.complain-cols,
.complain-body {
  display: grid;
  grid-template-columns: var(--complain-cols);
  column-gap: var(--complain-gap);
  align-items: start;
}

.complain-cols {
  padding: 8px 16px;
  margin-bottom: 12px;
  border-radius: 6px;
  background: #f8f9fb;
  color: #6b7280;
  font-size: 13px;

  span:first-child {
    padding-left: 72px;
  }

  span:nth-child(n + 2) {
    text-align: center;
  }
}

.complain-card {
  margin-bottom: 12px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}

.complain-head {
  padding: 10px 16px;
  background: #fafbfc;
  border-bottom: 1px solid #f1f3f5;
}

.order-sn {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 18px;
  color: #5a606c;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;

  .head-time {
    color: #14171f;
    font-weight: 500;
  }
}

.complain-body {
  padding: 14px 16px;
}

.goods {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr);
  column-gap: 12px;
  align-items: start;
  min-width: 0;
}

.goods-thumb {
  width: 60px;
  height: 60px;
  padding: 0;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  overflow: hidden;
  background: #f5f6f8;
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

.goods-name {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  color: #14171f;
  font-size: 14px;
  line-height: 20px;
  max-height: 40px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-word;
  cursor: pointer;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.complain-cell,
.complain-topic,
.complain-content {
  color: #14171f;
  font-size: 13px;
  line-height: 20px;
}

.complain-cell {
  text-align: center;
}

.status-text {
  font-weight: 500;

  &.is-active {
    color: #c26a0a;
  }

  &.is-done {
    color: #15803d;
  }

  &.is-muted {
    color: #8c929f;
  }
}

.complain-topic,
.complain-content {
  min-width: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.complain-ops {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.op-btn {
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  border-radius: 3px;

  &.is-primary {
    color: #14171f;

    &:hover {
      color: $theme_color;
    }
  }

  &.is-danger {
    color: #6b7280;

    &:hover {
      color: $theme_color;
    }
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}
</style>
