<template>
  <div class="foot">
    <el-row v-if="website" justify="space-around" class="help">
      <a class="item" :href="website" target="_blank" rel="noopener noreferrer">帮助</a>
      <a class="item" :href="website" target="_blank" rel="noopener noreferrer">隐私</a>
      <a class="item" :href="website" target="_blank" rel="noopener noreferrer">条款</a>
    </el-row>
    <el-row justify="center" class="copyright">
      Copyright © {{ year }}
      <a
        v-if="website"
        :href="website"
        class="href"
        target="_blank"
        rel="noopener noreferrer"
        style="margin: 0 5px"
      >{{ copyrightOwner }}</a>
      <span v-else style="margin: 0 5px">{{ copyrightOwner }}</span>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useSiteSettings } from "@/composables/useSiteSettings";

const year = ref(new Date().getFullYear());
const { website, copyrightOwner } = useSiteSettings();
</script>

<style lang="scss" scoped>
.foot {
  position: fixed;
  bottom: 4vh;
  width: 368px;
  color: #606266;
  font-size: 14px;
  .help {
    margin: 0 auto;
    margin-bottom: 1vh;
    width: 60%;
    .item {
      color: #606266;
      text-decoration: none;
      &:hover {
        color: #303133;
        text-decoration: underline;
      }
      &:focus-visible {
        outline: 2px solid #409eff;
        outline-offset: 2px;
        border-radius: 2px;
      }
    }
  }
  .href {
    color: #606266;
    text-decoration: none;
    &:hover {
      color: #303133;
      text-decoration: underline;
    }
    &:focus-visible {
      outline: 2px solid #409eff;
      outline-offset: 2px;
      border-radius: 2px;
    }
  }
}
</style>
