<template>
  <div class="goods-detail-extra">
    <div class="goods-detail-extra__main">
    <div class="detail-layout">
    <div class="detail-main">
    <nav class="detail-anchor" ref="tabNav" aria-label="商品详情导航" :class="{ 'is-stuck': anchorStuck }">
      <button
        v-for="tab in detailTabs"
        :key="tab.name"
        type="button"
        class="detail-anchor__item"
        :class="{ 'is-active': activeDetailTab === tab.name }"
        :aria-current="activeDetailTab === tab.name ? 'true' : undefined"
        @click="scrollToSection(tab.name)"
      >{{ tab.label }}</button>
    </nav>

    <div class="detail-panel">
      <section class="detail-section" ref="intro">
        <h2 class="detail-section__title">商品介绍</h2>
        <div class="item-intro-img" v-if="sanitizedIntro">
          <div class="item-intro" v-html="sanitizedIntro"></div>
        </div>
        <div class="detail-empty" v-else>暂无商品介绍</div>
      </section>

      <section class="detail-section" ref="comment">
        <h2 class="detail-section__title">商品评价</h2>
        <div class="remarks-container">
          <div class="remarks-summary">
            <div class="remarks-score">
              <template v-if="hasComments">
                <div class="remarks-score-value">{{ displayGrade }}<em>%</em></div>
                <div class="remarks-score-label">好评率</div>
              </template>
              <template v-else>
                <div class="remarks-score-value remarks-score-value--empty">暂无</div>
                <div class="remarks-score-label">暂无评价</div>
              </template>
            </div>
            <div class="remarks-bar" role="tablist" aria-label="评价筛选">
              <button type="button" role="tab" :aria-selected="commentParams.grade === ''" @click="viewByGrade('')" :class="{ selectedBar: commentParams.grade === '' }">全部({{ commentTypeNum.all || 0 }})</button>
              <button type="button" role="tab" :aria-selected="commentParams.grade === 'GOOD'" @click="viewByGrade('GOOD')" :class="{ selectedBar: commentParams.grade === 'GOOD' }">好评({{ commentTypeNum.good || 0 }})</button>
              <button type="button" role="tab" :aria-selected="commentParams.grade === 'MODERATE'" @click="viewByGrade('MODERATE')" :class="{ selectedBar: commentParams.grade === 'MODERATE' }">中评({{ commentTypeNum.moderate || 0 }})</button>
              <button type="button" role="tab" :aria-selected="commentParams.grade === 'WORSE'" @click="viewByGrade('WORSE')" :class="{ selectedBar: commentParams.grade === 'WORSE' }">差评({{ commentTypeNum.worse || 0 }})</button>
            </div>
          </div>

          <div class="detail-empty" v-if="commentList.length === 0">暂无评价数据</div>
          <template v-else>
          <div class="remarks-box" v-for="(item, index) in commentList" :key="index">
            <div class="remarks-user">
              <el-avatar :src="item.memberProfile" :size="40" />
              <span class="remarks-user-name">{{ $filters.secrecyMobile(item.memberName) }}</span>
            </div>
            <div class="remarks-content-box">
              <el-rate
                disabled
                :model-value="Number(item.descriptionScore) || 0"
                allow-half
                class="remarks-star"
                :colors="['var(--theme-color)', 'var(--theme-color)', 'var(--theme-color)']"
              ></el-rate>
              <p class="remarks-content">{{ decodeHtmlEntities(item.content) }}</p>
              <div class="comment-img" v-if="item.images">
                <button
                  type="button"
                  class="comment-img-btn"
                  aria-label="预览评价图片"
                  v-for="(img, imgIndex) in item.images.split(',')"
                  @click="previewImg(img, item)"
                  :class="{ borderColor: img === item.previewImg }"
                  :key="imgIndex"
                >
                  <img :src="img" width="64" height="64" loading="lazy" decoding="async" alt="">
                </button>
              </div>

              <div class="preview-img" v-if="item.previewImg" @click.prevent="hidePreviewImg(item)">
                <div class="preview-ctrl-bar">
                  <button type="button" class="preview-ctrl-btn preview-ctrl-left" @click.stop="rotatePreviewImg(0, item)"><el-icon aria-hidden="true"><Refresh /></el-icon>左转</button>
                  <button type="button" class="preview-ctrl-btn" @click.stop="rotatePreviewImg(1, item)"><el-icon aria-hidden="true"><Refresh /></el-icon>右转</button>
                  <button type="button" class="preview-ctrl-btn" @click.stop="hidePreviewImg(item)">关闭</button>
                </div>
                <img :src="item.previewImg" loading="lazy" decoding="async" :style="{ transform: `rotate(${item.deg || 0}deg)` }" width="198" alt="评价预览图">
              </div>
              <p class="remarks-sub">
                <span class="remarks-item">{{ item.goodsName }}</span>
                <span class="remarks-time">{{ item.createTime }}</span>
              </p>

              <div class="reply" v-if="item.reply">
                <p>商家回复</p>
                <p class="remarks-content">{{ decodeHtmlEntities(item.reply) }}</p>
                <div class="comment-img" v-if="item.replyImage">
                  <button
                    type="button"
                    class="comment-img-btn"
                    aria-label="预览商家回复图片"
                    v-for="(img, imgIndex) in item.replyImage.split(',')"
                    :key="imgIndex"
                    :class="{ borderColor: img === item.previewImg }"
                    @click="previewImg(img, item)"
                  >
                    <img :src="img" width="64" height="64" loading="lazy" decoding="async" alt="">
                  </button>
                </div>
              </div>
            </div>
          </div>
          </template>
          <div class="remarks-page" v-if="commentTotal > commentParams.pageSize">
            <el-pagination
              v-model:current-page="commentParams.pageNumber"
              v-model:page-size="commentParams.pageSize"
              :total="commentTotal"
              size="small"
              @current-change="changePageNum"
              @size-change="changePageSize"
              layout="prev, pager, next"
            ></el-pagination>
          </div>
        </div>
      </section>

      <section class="detail-section" ref="params">
        <h2 class="detail-section__title">商品参数</h2>
        <div class="item-param-grid" v-if="goodsParamsList.length">
          <div class="item-param-cell" v-for="param in goodsParamsList" :key="param.paramId || param.paramName">
            <span class="item-param-title">{{ param.paramName }}</span>
            <span class="item-param-content">{{ param.paramValue || '-' }}</span>
          </div>
        </div>
        <div class="detail-empty" v-else>暂无商品参数</div>
      </section>
    </div>
    </div>
    <StoreSide
      :store-id="skuDetail.storeId"
      :goods-id="skuDetail.goodsId"
      :sku-id="skuDetail.id"
      :category-path="skuDetail.categoryPath"
      :store-name-fallback="skuDetail.storeName"
    />
    </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, reactive, ref, watch } from 'vue';
import { Refresh } from '@element-plus/icons-vue';
import { goodsComment, goodsCommentNum } from '@/api/member.js';
import { decodeHtmlEntities } from '@/utils/htmlEntity';
import { sanitizeHtml } from '@/utils/sanitizeHtml';
import storage from '@/plugins/storage.js';
import StoreSide from './StoreSide.vue';

defineOptions({ name: 'ShowGoodsDetail' });

const props = defineProps({
  detail: {
    type: Object,
    default: null
  }
});

const tabNav = ref(null);
const intro = ref(null);
const comment = ref(null);
const params = ref(null);
const sectionRefs = { intro, comment, params };

const detailTabs = ref([
  { name: 'intro', label: '商品介绍' },
  { name: 'comment', label: '商品评价' },
  { name: 'params', label: '商品参数' }
]);
const activeDetailTab = ref('intro');
const anchorStuck = ref(false);
const lockScrollSpy = ref(false);
let scrollTimer = null;
const commentList = ref([]);
const commentParams = reactive({
  pageNumber: 1,
  pageSize: 10,
  grade: '',
  goodsId: ''
});
const commentTypeNum = ref({});
const commentTotal = ref(0);

const skuDetail = computed(() => {
  return props.detail.data;
});
/** 清洗后的商品图文介绍 HTML，防范富文本 XSS */
const sanitizedIntro = computed(() => sanitizeHtml(skuDetail.value?.intro || ''));
/** 好评率展示值（避免直接修改 props 对象） */
const displayGrade = computed(() => {
  const g = skuDetail.value?.grade;
  return g === null || g === undefined || g === '' ? 100 : g;
});
/** 仅在存在至少一条评价时展示好评率百分比 */
const hasComments = computed(() => {
  return Number(commentTypeNum.value?.all || skuDetail.value?.commentNum || 0) > 0;
});
const goodsParamsList = computed(() => {
  const list = props.detail && Array.isArray(props.detail.goodsParamsDTOList) ? props.detail.goodsParamsDTOList : [];
  const flat = [];

  list.forEach((item) => {
    if (!item) return;
    if (Array.isArray(item.goodsParamsItemDTOList)) {
      flat.push(...item.goodsParamsItemDTOList);
    } else {
      flat.push(item);
    }
  });

  const cleaned = flat.filter((p) => p && (p.paramName || p.paramId));
  const hasSort = cleaned.some((p) => p && p.sort !== undefined && p.sort !== null);
  if (!hasSort) return cleaned;

  return cleaned.slice().sort((a, b) => {
    const sa = Number(a && a.sort) || 0;
    const sb = Number(b && b.sort) || 0;
    return sa - sb;
  });
});

function getNavOffset () {
  const nav = tabNav.value;
  return (nav ? nav.offsetHeight : 52) + 8;
}
function scrollToSection (name) {
  const el = sectionRefs[name] && sectionRefs[name].value;
  if (!el) return;
  activeDetailTab.value = name;
  lockScrollSpy.value = true;
  const top = el.getBoundingClientRect().top + window.pageYOffset - getNavOffset();
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
  const unlock = () => {
    lockScrollSpy.value = false;
    window.removeEventListener('scrollend', unlock);
  };
  window.addEventListener('scrollend', unlock);
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(unlock, 900);
}
function handleScroll () {
  const nav = tabNav.value;
  if (nav) {
    anchorStuck.value = nav.getBoundingClientRect().top <= 1;
  }
  if (lockScrollSpy.value) return;
  const offset = getNavOffset() + 16;
  let current = '';
  detailTabs.value.forEach((tab) => {
    const el = sectionRefs[tab.name] && sectionRefs[tab.name].value;
    if (el && el.getBoundingClientRect().top <= offset) {
      current = tab.name;
    }
  });
  if (current) {
    activeDetailTab.value = current;
  }
}
function changePageNum (val) {
  commentParams.pageNumber = val;
  getList();
}
function changePageSize (val) {
  commentParams.pageNumber = 1;
  commentParams.pageSize = val;
  getList();
}
function getList () {
  // 评价接口需要登录，未登录时不发起请求
  if (!storage.getItem('accessToken') || !storage.getItem('userInfo')) return;
  commentParams.goodsId = skuDetail.value.goodsId;
  goodsComment(commentParams).then(res => {
    if (res.success) {
      commentList.value = res.result.records;
      commentTotal.value = res.result.total;
    }
  }).catch(() => {
    // 评价为可选数据，加载失败时静默
  });
  goodsCommentNum(skuDetail.value.goodsId).then(res => {
    if (res.success) {
      commentTypeNum.value = res.result;
    }
  }).catch(() => {
    // 评价统计为可选数据，加载失败时静默
  });
}
function viewByGrade (grade) {
  commentParams.grade = grade;
  commentParams.pageNumber = 1;
  getList();
}
function previewImg (img, item) {
  item.previewImg = img;
  item.deg = item.deg || 0;
}
function hidePreviewImg (item) {
  item.previewImg = '';
}
function rotatePreviewImg (type, item) {
  const current = item.deg || 0;
  item.deg = type ? current + 90 : current - 90;
}

watch(
  () => skuDetail.value?.goodsId,
  (newGoodsId, oldGoodsId) => {
    if (!newGoodsId || newGoodsId === oldGoodsId) return;
    commentParams.pageNumber = 1;
    commentParams.grade = '';
    getList();
  }
);

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  getList();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
  window.clearTimeout(scrollTimer);
});
</script>

<style scoped lang="scss">
.goods-detail-extra {
  width: 100%;
  background: #fff;
}

.goods-detail-extra__main {
  width: 1200px;
  margin: 0 auto;
  padding-bottom: 16px;
}

.detail-layout {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.detail-main {
  flex: 1;
  min-width: 0;
}

.detail-anchor {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: stretch;
  height: 52px;
  padding: 0 8px;
  background: #fff;
  border-radius: 4px 4px 0 0;
  border-bottom: 1px solid #f0f0f0;

  &.is-stuck {
    border-radius: 0;
    box-shadow: 0 2px 8px rgba(23, 26, 38, 0.06);
  }
}

.detail-anchor__item {
  position: relative;
  margin: 0;
  padding: 0 24px;
  border: 0;
  background: transparent;
  font-family: inherit;
  color: #606266;
  font-size: 15px;
  line-height: 52px;
  cursor: pointer;

  &:hover {
    color: #171A26;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -3px;
  }

  &.is-active {
    color: #171A26;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 24px;
      right: 24px;
      bottom: 0;
      height: 2px;
      border-radius: 1px;
      background: $theme_color;
    }
  }
}

.detail-panel {
  background: #fff;
  border-radius: 0 0 4px 4px;
  padding-bottom: 32px;
}

.detail-section + .detail-section {
  border-top: 1px solid #f0f0f0;
}

.detail-section__title {
  margin: 0;
  padding: 20px 24px 0;
  color: #171A26;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.detail-empty {
  padding: 36px 24px 40px;
  color: #606266;
  font-size: 14px;
  line-height: 22px;
  text-align: center;
}

.item-intro-img {
  box-sizing: border-box;
  padding: 16px 24px 28px;
  color: #171A26;
  font-size: 14px;
  line-height: 22px;
}

.item-intro {
  :deep(img) {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
  }

  :deep(p) {
    margin: 0 0 12px;
  }
}

.item-param-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 16px 24px 0;
  border-top: 1px solid #f0f0f0;
  border-left: 1px solid #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.item-param-cell {
  display: grid;
  grid-template-columns: 140px 1fr;
  min-height: 44px;
  border-right: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}

.item-param-title,
.item-param-content {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  font-size: 14px;
  line-height: 22px;
  word-break: break-all;
}

.item-param-title {
  color: #666;
  background: #fafafa;
}

.item-param-content {
  color: #171A26;
}

.remarks-container {
  box-sizing: border-box;
  padding: 8px 24px 8px;
}

.remarks-summary {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 12px 0 16px;
}

.remarks-score {
  flex-shrink: 0;
  min-width: 88px;
}

.remarks-score-value {
  color: $theme_color;
  font-size: 28px;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;

  em {
    margin-left: 2px;
    font-style: normal;
    font-size: 14px;
    font-weight: 500;
  }

  &--empty {
    font-size: 20px;
    color: #909399;
    line-height: 28px;
  }
}

.remarks-score-label {
  margin-top: 6px;
  color: #606266;
  font-size: 13px;
  line-height: 18px;
}

.remarks-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  color: #606266;

  .selectedBar {
    color: $theme_color;
    background: #fff5f4;
    border-color: $theme_color;
  }

  button {
    height: 32px;
    padding: 0 14px;
    border: 1px solid #e5e5e5;
    border-radius: 4px;
    background: #fff;
    font-family: inherit;
    color: inherit;
    line-height: 30px;
    font-size: 14px;
    font-variant-numeric: tabular-nums;
    cursor: pointer;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.remarks-box {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid #f0f0f0;
}

.remarks-user {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 168px;
  flex-shrink: 0;
  padding-top: 2px;
}

.remarks-user-name {
  color: #171A26;
  font-size: 14px;
  line-height: 22px;
  word-break: break-all;
}

.remarks-content-box {
  flex: 1;
  min-width: 0;

  .comment-img {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;

    .borderColor {
      border-color: $theme_color;
    }

    .comment-img-btn {
      width: 64px;
      height: 64px;
      padding: 0;
      overflow: hidden;
      border: 1px solid #eee;
      border-radius: 4px;
      background: #fff;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }

      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }

  .preview-img {
    position: relative;
    width: 200px;
    margin: 10px 0;
    border: 1px solid #eee;
    border-radius: 4px;

    .preview-ctrl-bar {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 6px;

      .preview-ctrl-btn {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        border: none;
        padding: 3px 6px;
        font-family: inherit;
        font-size: 12px;
        color: #fff;
        background-color: rgba(0, 0, 0, 0.65);
        border-radius: 4px;
        cursor: pointer;

        &:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 1px;
        }
      }

      .preview-ctrl-left .el-icon {
        transform: rotateY(180deg);
      }
    }
  }
}

.remarks-content {
  margin: 6px 0 0;
  color: #171A26;
  font-size: 14px;
  line-height: 22px;
}

.remarks-sub {
  margin: 8px 0 0;
  color: #606266;
  font-size: 13px;
  line-height: 20px;
}

.remarks-time {
  margin-left: 12px;
  font-variant-numeric: tabular-nums;
}

.remarks-page {
  display: flex;
  justify-content: flex-end;
  padding: 8px 0 16px;
}

.reply {
  margin-top: 12px;
  padding: 12px 16px;
  background: #fafafa;
  border-radius: 4px;

  > p:first-child {
    margin: 0;
    color: #666;
    font-size: 13px;
    line-height: 20px;
  }
}

:deep(.remarks-star.el-rate) {
  height: 20px;
  --el-rate-fill-color: #{$theme_color};
  --el-rate-disabled-fill-color: #{$theme_color};
}

:deep(.remarks-star .el-rate__icon.is-active) {
  color: $theme_color !important;
}
</style>
