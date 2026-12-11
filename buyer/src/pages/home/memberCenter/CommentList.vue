<template>
  <div class="comment-page">
    <header class="page-head">
      <div class="title-row">
        <h1 class="page-title">我的评价</h1>
        <span v-if="!loading && total > 0" class="comment-count">共 {{ total }} 条</span>
      </div>
      <p class="page-sub">查看已发表的商品评价与商家回复</p>
    </header>

    <el-skeleton v-if="loading" :rows="5" animated />
    <el-empty v-else-if="queryFailed" description="加载评价列表失败，请重试">
      <el-button type="primary" size="small" @click="getList">重新加载</el-button>
    </el-empty>
    <empty v-else-if="list.length === 0" _Title="暂无评价记录" />

    <div v-else class="comment-list">
      <div class="comment-cols">
        <span>评价商品</span>
        <span>评价等级</span>
        <span>评价内容</span>
        <span>操作</span>
      </div>

      <article
        v-for="(item, index) in list"
        :key="item.id || index"
        class="comment-card"
      >
        <div class="comment-head">
          <div class="order-meta">
            <span class="meta-time">{{ item.createTime }}</span>
            <button
              v-if="item.orderNo"
              type="button"
              class="meta-order"
              @click="goOrderDetail(item.orderNo)"
            >
              订单号 {{ item.orderNo }}
            </button>
          </div>
          <span v-if="item.reply" class="reply-hint">商家已回复</span>
        </div>

        <div class="comment-body">
          <div class="goods">
            <button
              type="button"
              class="goods-thumb"
              :aria-label="item.goodsName ? `查看 ${item.goodsName} 详情` : '查看商品详情'"
              @click="openGoodsDetail(item.skuId, item.goodsId)"
            >
              <img
                :src="item.goodsImage"
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
                alt=""
                @error="$event.target.style.visibility = 'hidden'"
              />
            </button>
            <button
              type="button"
              class="goods-name"
              @click="openGoodsDetail(item.skuId, item.goodsId)"
            >
              {{ item.goodsName }}
            </button>
          </div>

          <div class="comment-grade" :class="gradeToneClass(item.grade)">
            {{ gradeLabel(item.grade) }}
          </div>

          <div class="comment-content-col">
            <p class="comment-content">{{ decodeText(item.content) || "暂无文字评价" }}</p>
            <div v-if="parseImages(item.images).length" class="comment-thumbs">
              <el-image
                v-for="(img, imgIdx) in parseImages(item.images).slice(0, 4)"
                :key="img + imgIdx"
                :src="img"
                :preview-src-list="parseImages(item.images)"
                :initial-index="imgIdx"
                preview-teleported
                fit="cover"
                class="comment-thumb-img"
              />
            </div>
          </div>

          <div class="comment-ops">
            <button type="button" class="op-link" @click="evaluateDetail(item.id)">
              评价详情
            </button>
          </div>
        </div>
      </article>
    </div>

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
import { reactive, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { evolutionList } from "@/api/order.js";
import { decodeHtmlEntities } from "@/utils/htmlEntity.js";

defineOptions({ name: "CommentList" });

const router = useRouter();

const loading = ref(false);
const queryFailed = ref(false);
let listRequestVersion = 0;
const list = ref([]);
const total = ref(0);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
});

/**
 * 安全解码评价正文中的 HTML 字符实体（如 &#xff0c;），纯文本输出
 * @param {string} value 原始评价内容
 * @returns {string} 解码后的纯文本
 */
function decodeText(value) {
  return decodeHtmlEntities(value).trim();
}

/**
 * 将逗号分隔的图片链接解析为有效 URL 数组
 * @param {string} raw 原始图片字段
 * @returns {string[]} 图片地址数组
 */
function parseImages(raw) {
  if (!raw) return [];
  return String(raw)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * 评价等级枚举转中文文案
 * @param {string} grade 等级编码
 * @returns {string} 中文等级
 */
function gradeLabel(grade) {
  if (grade === "GOOD") return "好评";
  if (grade === "WORSE") return "差评";
  return "中评";
}

/**
 * 返回评价等级对应的语义色调类名
 * @param {string} grade 等级编码
 * @returns {string} 样式类名
 */
function gradeToneClass(grade) {
  if (grade === "GOOD") return "is-good";
  if (grade === "WORSE") return "is-worse";
  return "is-moderate";
}

/**
 * 拉取当前会员已发表的评价分页列表
 */
function getList() {
  const version = ++listRequestVersion;
  loading.value = true;
  queryFailed.value = false;
  evolutionList({ ...params })
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success && res.result) {
        const records = (res.result.records || []).filter((item) => item != null);
        records.forEach((element) => {
          element.descriptionScore = Number(element.descriptionScore);
        });
        list.value = records;
        total.value = Number(res.result.total) || records.length;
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
      if (version === listRequestVersion) loading.value = false;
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
 * 新标签页打开商品详情
 * @param {string} skuId SKU 编号
 * @param {string} goodsId 商品编号
 */
function openGoodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/**
 * 跳转至关联订单详情
 * @param {string} sn 订单编号
 */
function goOrderDetail(sn) {
  if (!sn) return;
  router.push({ name: "OrderDetail", query: { sn } });
}

/**
 * 跳转至评价详情页
 * @param {string} id 评价 ID
 */
function evaluateDetail(id) {
  router.push({ path: "/home/evalDetail", query: { id } });
}

onMounted(() => {
  getList();
});
</script>

<style scoped lang="scss">
.comment-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-head {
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

.comment-count {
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

.comment-list {
  --comment-cols: minmax(220px, 1.25fr) 88px minmax(180px, 1.55fr) 92px;
  --comment-gap: 16px;
}

.comment-cols,
.comment-body {
  display: grid;
  grid-template-columns: var(--comment-cols);
  column-gap: var(--comment-gap);
  align-items: start;
}

.comment-cols {
  padding: 10px 18px;
  margin-bottom: 12px;
  border-radius: 8px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;

  span:nth-child(2),
  span:nth-child(4) {
    text-align: center;
  }
}

.comment-card {
  margin-bottom: 14px;
  border: 1px solid #ebedf0;
  border-radius: 10px;
  background: #fff;
  overflow: hidden;
  transition: border-color 0.18s ease;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    border-color: #d8dde6;
  }
}

.comment-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 18px;
  background: #fafbfc;
  border-bottom: 1px solid #eef0f3;
}

.order-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 18px;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.meta-time {
  color: #6b7280;
}

.meta-order {
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  color: #14171f;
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

.reply-hint {
  color: #15803d;
  font-size: 12px;
  font-weight: 500;
}

.comment-body {
  padding: 16px 18px;
}

.goods {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  column-gap: 12px;
  align-items: start;
  min-width: 0;
}

.goods-thumb {
  width: 64px;
  height: 64px;
  padding: 0;
  border: none;
  border-radius: 8px;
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
  font-family: inherit;
  text-align: left;
  color: #14171f;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  max-height: 42px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-word;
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

.comment-grade {
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  line-height: 22px;

  &.is-good {
    color: #15803d;
  }

  &.is-moderate {
    color: #c26a0a;
  }

  &.is-worse {
    color: $theme_color;
  }
}

.comment-content-col {
  min-width: 0;
}

.comment-content {
  margin: 0;
  color: #4b5563;
  font-size: 13px;
  line-height: 21px;
  white-space: pre-wrap;
  word-break: break-word;
}

.comment-thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.comment-thumb-img {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  background: #f5f6f8;
  cursor: pointer;
}

.comment-ops {
  display: flex;
  justify-content: center;
}

.op-link {
  border: none;
  background: transparent;
  padding: 2px 4px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: #14171f;
  cursor: pointer;
  border-radius: 4px;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.page-size {
  display: flex;
  justify-content: flex-end;
  margin-top: 4px;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .comment-card,
  .meta-order,
  .goods-name,
  .op-link {
    transition: none;
  }
}
</style>
