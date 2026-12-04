<template>
  <div class="content-goods-publish">
    <div class="success" style="text-align: left">
      <h1>恭喜您，商品发布成功!</h1>
      <div class="operation">
        <h2>您还可以：</h2>
        <div>
          1、继续
          <button type="button" class="action-link link-btn" @click="gotoBack">发布商品</button>
        </div>
        <div>
          2、进入卖家中心，管理
          <router-link class="action-link" :to="{ name: 'goods' }">商品列表</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

// 刷新页面
function gotoBack() {
  router.go();
}
</script>
<style lang="scss" scoped>
@import "./addGoods.scss";

.success {
  .operation h2 {
    font-size: 16px;
    font-weight: 600;
  }

  .action-link {
    color: #409eff;
    cursor: pointer;
    text-decoration: none;

    &:hover {
      color: #66b1ff;
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid #409eff;
      outline-offset: 2px;
      border-radius: 2px;
    }
  }

  .link-btn {
    padding: 0;
    border: 0;
    background: transparent;
    font: inherit;
    line-height: inherit;
  }
}
</style>