<template>
  <div class="error403">
    <div class="error403-body-con">
      <el-card>
        <h1 class="error403-body-con-title" aria-label="403 无访问权限">
          4<span class="error403-0-span" aria-hidden="true">🔒</span><span class="error403-key-span" aria-hidden="true">⚡</span>
        </h1>
        <p class="error403-body-con-message">You don't have permission</p>
        <div class="error403-btn-con">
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

defineOptions({ name: "Error403" });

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
@keyframes error403animation {
  0% {
    transform: rotateZ(0deg);
  }
  40% {
    transform: rotateZ(-20deg);
  }
  45% {
    transform: rotateZ(-15deg);
  }
  50% {
    transform: rotateZ(-20deg);
  }
  55% {
    transform: rotateZ(-15deg);
  }
  60% {
    transform: rotateZ(-20deg);
  }
  100% {
    transform: rotateZ(0deg);
  }
}
.error403 {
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
      .error403-0-span {
        display: inline-block;
        position: relative;
        width: 170px;
        height: 170px;
        border-radius: 50%;
        border: 20px solid #ed3f14;
        color: #ed3f14;
        margin-right: 10px;
        font-size: 80px;
        line-height: 130px;
      }
      .error403-key-span {
        display: inline-block;
        position: relative;
        width: 100px;
        height: 190px;
        border-radius: 50%;
        margin-right: 10px;
        font-size: 80px;
        animation: error403animation 2.8s ease 0s infinite;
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
  .error403-body-con-title .error403-key-span {
    animation: none;
  }
}
</style>
