<template>
  <div class="topic-page">
    <Index v-if="pageData" :page-data="pageData" />
    <template v-else>
      <TopBar></TopBar>
      <main class="topic-fallback">
        <div class="topic-card">
          <el-skeleton v-if="loading" :rows="6" animated />
          <div v-else class="state-box">
            <p class="state-text">{{ errorText }}</p>
            <div class="state-actions">
              <el-button v-if="route.query.id" type="primary" size="small" @click="init(route.query.id)">
                重新加载
              </el-button>
              <el-button size="small" @click="router.push('/')">返回首页</el-button>
            </div>
          </div>
        </div>
      </main>
      <BaseFooter></BaseFooter>
    </template>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import Index from "./Index.vue";
import { getTopicData } from "@/api/index";

defineOptions({ name: "Topic" });

const route = useRoute();
const router = useRouter();

const pageData = ref(null);
const loading = ref(false);
const errorText = ref("专题页暂不可用或已下线");
let reqSeq = 0;

/**
 * 加载专题装修数据，安全解析 JSON 避免配置异常导致白屏
 * @param {string} id 专题主键 ID
 */
async function init(id) {
  const seq = ++reqSeq;
  pageData.value = null;
  if (!id) {
    errorText.value = "缺少专题参数，请返回首页重新进入";
    return;
  }
  loading.value = true;
  try {
    const res = await getTopicData(id);
    if (seq !== reqSeq) return;
    if (res && res.success && res.result?.pageData) {
      pageData.value = JSON.parse(res.result.pageData);
    } else {
      errorText.value = "专题页暂不可用或已下线";
    }
  } catch {
    if (seq !== reqSeq) return;
    errorText.value = "专题页加载失败，请稍后重试";
  } finally {
    if (seq === reqSeq) {
      loading.value = false;
    }
  }
}

watch(
  () => route.query.id,
  (id) => {
    init(id);
  }
);

onMounted(() => {
  init(route.query.id);
});
</script>

<style lang="scss" scoped>
.topic-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.topic-fallback {
  flex: 1;
  padding: 28px 16px 48px;
}

.topic-card {
  width: 1200px;
  max-width: 100%;
  margin: 0 auto;
  padding: 48px 24px;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid #eceef2;
  border-radius: 10px;
}

.state-box {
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
</style>
