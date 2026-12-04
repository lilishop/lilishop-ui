<template>
  <div class="error404">
    <div class="error404-body-con">
      <el-card>
        <h1 class="error404-body-con-title" aria-label="404 页面未找到">
          4<span aria-hidden="true">🧭</span>4
        </h1>
        <p class="error404-body-con-message">YOU&nbsp;&nbsp;LOOK&nbsp;&nbsp;LOST</p>
        <div class="error404-btn-con">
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

defineOptions({ name: "Error404" });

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
@keyframes error404animation {
  0% {
    transform: rotateZ(0deg);
  }
  20% {
    transform: rotateZ(-60deg);
  }
  40% {
    transform: rotateZ(-10deg);
  }
  60% {
    transform: rotateZ(50deg);
  }
  80% {
    transform: rotateZ(-20deg);
  }
  100% {
    transform: rotateZ(0deg);
  }
}
.error404 {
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
      span {
        display: inline-block;
        color: #19be6b;
        font-size: 120px;
        animation: error404animation 3s ease 0s infinite alternate;
      }
    }
    &-message {
      display: block;
      text-align: center;
      font-size: 30px;
      font-weight: 500;
      letter-spacing: 12px;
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
  .error404-body-con-title span {
    animation: none;
  }
}
</style>
