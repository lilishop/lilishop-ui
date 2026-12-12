<template>
  <div class="article-detail-page">
    <TopBar></TopBar>

    <main class="detail-main">
      <div class="detail-shell">
        <div class="detail-nav">
          <router-link to="/article" class="nav-link">‹ 返回帮助中心</router-link>
          <router-link to="/" class="nav-link">返回首页</router-link>
        </div>

        <el-skeleton v-if="loading" :rows="8" animated class="detail-skeleton" />

        <div v-else-if="loadError" class="state-box">
          <p class="state-text">文章详情加载失败或已不存在</p>
          <div class="state-actions">
            <el-button type="primary" size="small" @click="init">重新加载</el-button>
            <el-button size="small" @click="router.push('/article')">返回帮助中心</el-button>
          </div>
        </div>

        <article v-else class="article-card">
          <h1 class="title">{{ decodeHtmlEntities(detail.title) }}</h1>
          <div v-if="sanitizedContent" class="article-body" v-html="sanitizedContent"></div>
          <p v-else class="empty-body">暂无文章内容</p>
        </article>
      </div>
    </main>

    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import { articleDetail } from "@/api/common.js";
import { decodeHtmlEntities } from "@/utils/htmlEntity.js";
import { sanitizeHtml } from "@/utils/sanitizeHtml";

defineOptions({ name: "ArticleDetail" });

const route = useRoute();
const router = useRouter();

const detail = ref({});
const loading = ref(false);
const loadError = ref(false);
let reqSeq = 0;

/** 清洗后的文章正文 HTML */
const sanitizedContent = computed(() => sanitizeHtml(detail.value?.content || ""));

/** 拉取文章详情 */
function init() {
  const id = route.query.id;
  if (!id) {
    loadError.value = true;
    return;
  }
  const seq = ++reqSeq;
  loading.value = true;
  loadError.value = false;
  articleDetail(id)
    .then((res) => {
      if (seq !== reqSeq) return;
      if (res && res.success && res.result) {
        detail.value = res.result;
        if (res.result.title) {
          document.title = decodeHtmlEntities(res.result.title);
        }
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
    });
}

watch(
  () => route.query.id,
  () => {
    init();
  }
);

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.article-detail-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.detail-main {
  flex: 1;
  padding: 24px 16px 48px;
}

.detail-shell {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
}

.detail-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.nav-link {
  color: #5a606c;
  font-size: 13px;
  text-decoration: none;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.detail-skeleton,
.state-box,
.article-card {
  background: #fff;
  border: 1px solid #eceef2;
  border-radius: 10px;
  padding: 32px 36px;
  box-sizing: border-box;
}

.state-box {
  padding: 64px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.state-text {
  margin: 0;
  color: #5a606c;
  font-size: 14px;
}

.state-actions {
  display: flex;
  gap: 10px;
}

.title {
  margin: 0 0 24px;
  padding-bottom: 18px;
  border-bottom: 1px solid #f1f3f5;
  color: #14171f;
  font-size: 22px;
  font-weight: 600;
  line-height: 32px;
  text-align: center;
  word-break: break-word;
}

.article-body {
  color: #30343f;
  font-size: 15px;
  line-height: 1.85;
  word-break: break-word;

  :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: 6px;
  }
}

.empty-body {
  margin: 32px 0;
  text-align: center;
  color: #8c929f;
  font-size: 14px;
}

@media screen and (max-width: 767px) {
  .article-card {
    padding: 20px 18px;
  }
}
</style>
