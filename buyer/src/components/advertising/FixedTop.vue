<template>
  <!-- 头部广告 -->
  <div class="advertising" v-if="show && data" :style="{'background-color': data.bgColor}">
    <button type="button" class="ad-link-btn hover-pointer" aria-label="查看顶部活动广告" @click="linkTo(data.url)">
      <img :src="data.img" alt="" />
    </button>
    <button type="button" class="ad-close-btn" aria-label="关闭顶部广告" @click="show = false">
      <el-icon :size="20" aria-hidden="true"><CircleClose /></el-icon>
    </button>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { CircleClose } from '@element-plus/icons-vue';

defineProps({
  data: { // 传入的广告信息
    type: Object,
    default: null
  }
});

const show = ref(true); // 是否显示头部广告
</script>
<style scoped lang="scss">
.advertising {
  height: 80px;
  width: 100%;

  text-align: center;
  overflow: hidden;
  position: relative;
  .ad-link-btn {
    width: 1200px;
    height: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    display: inline-block;
    vertical-align: top;

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: -2px;
    }

    > img {
      display: block;
      width: 100%;
      height: 100%;
    }
  }
  .ad-close-btn {
    position: relative;
    right: 36px;
    top: -57px;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 2px;
      border-radius: 50%;
    }
  }
}
</style>
