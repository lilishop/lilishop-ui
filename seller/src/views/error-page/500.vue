<template>
  <div class="error500">
    <div class="error500-body-con">
      <el-card>
        <h1 class="error500-body-con-title" aria-label="500 服务器错误">
          5<span class="error500-0-span" aria-hidden="true">😈</span><span class="error500-0-span" aria-hidden="true">😈</span>
        </h1>
        <p class="error500-body-con-message">Oops! the server is wrong</p>
        <div class="error500-btn-con">
          <el-button size="large" style="width: 200px" @click="goHome">返回首页</el-button>
          <el-button size="large" type="primary" style="width: 200px; margin-left: 40px" @click="backPage">
            返回上一页
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

defineOptions({ name: "Error500" });

const router = useRouter();

function backPage() {
  router.go(-1);
}

function goHome() {
  router.push({
    name: "home_index",
  });
}
</script>

<style lang="scss" scoped>
@keyframes error500animation {
  0% {
    transform: rotateZ(0deg);
  }
  20% {
    transform: rotateZ(-10deg);
  }
  40% {
    transform: rotateZ(5deg);
  }
  60% {
    transform: rotateZ(-5deg);
  }
  80% {
    transform: rotateZ(10deg);
  }
  100% {
    transform: rotateZ(0deg);
  }
}
.error500 {
  &-body-con {
    width: 700px;
    height: 500px;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    &-title {
      text-align: center;
      font-size: 240px;
      font-weight: 700;
      color: #2d8cf0;
      height: 260px;
      line-height: 260px;
      margin-top: 40px;
      .error500-0-span {
        display: inline-block;
        position: relative;
        width: 120px;
        height: 120px;
        border-radius: 50%;
        border: 20px solid #ed3f14;
        color: #ed3f14;
        margin-right: 10px;
        font-size: 60px;
        line-height: 80px;
        animation: error500animation 3s ease 0s infinite alternate;
      }
    }
    &-message {
      display: block;
      text-align: center;
      font-size: 30px;
      font-weight: 500;
      letter-spacing: 4px;
      color: #606266;
    }
  }
  &-btn-con {
    text-align: center;
    padding: 20px 0;
    margin-bottom: 40px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .error500-body-con-title .error500-0-span {
    animation: none;
  }
}
</style>
