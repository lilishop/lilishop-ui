<template>
  <div class="not-found-page">
    <TopBar></TopBar>
    <SearchHeader :options="{ showHotWords: false }"></SearchHeader>
    <main class="not-found-main">
      <div class="not-found">
        <div class="code">404</div>
        <h1>页面不存在</h1>
        <p>你访问的地址可能已变更或暂未开放，请返回商城首页继续浏览</p>
        <div class="actions">
          <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
          <el-button @click="$router.back()">返回上一页</el-button>
        </div>
      </div>
    </main>
    <BaseFooter></BaseFooter>
  </div>
</template>

<script setup>
import TopBar from "@/components/indexDecorate/components/TopBar.vue";
import SearchHeader from "@/components/indexDecorate/components/SearchHeader.vue";

defineOptions({ name: "NotFound" });
</script>

<style scoped lang="scss">
.not-found-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f6f8;
}

.not-found-main {
  flex: 1;
  padding: 24px 0 48px;
}

.not-found {
  width: 1200px;
  max-width: calc(100% - 32px);
  min-height: 400px;
  margin: 0 auto;
  padding: 48px 24px;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid #eceef2;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.code {
  color: $theme_color;
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;
  margin-bottom: 14px;
}

.not-found h1 {
  margin: 0;
  color: #14171f;
  font-size: 22px;
  font-weight: 600;
}

.not-found p {
  margin: 10px 0 24px;
  color: #6b7280;
  font-size: 14px;
  line-height: 22px;
}

.actions {
  display: flex;
  gap: 10px;
}
</style>
