<!--
  商家端商品发布页：公共媒体弹窗集合组件。
  承接通用图片大图预览弹窗、DPlayer 视频播放弹窗与 OSS 图库选择弹窗，
  并通过 defineExpose 暴露 markSelectImage 供父级切换 OSS 选择态。

  @author Bulbasaur
  @since 2026-12-05
-->
<template>
  <el-dialog v-model="visible" title="预览图片">
    <img v-if="visible" alt="预览图片" :src="previewPicture" decoding="async" style="width: 100%">
  </el-dialog>

  <el-dialog v-model="showGoodsVideo" title="查看视频">
    <div id="dplayer"></div>
  </el-dialog>

  <el-dialog v-model="picModelFlag" width="1200px" title="选择图片" append-to-body destroy-on-close>
    <ossManage
      ref="ossManageRef"
      :isComponent="true"
      :initialize="picModelFlag"
      :max-select="maxSelect"
      :hide-select-footer="true"
      @callback="(val) => emit('callback-selected', val)"
      @selected="(list) => { selectedImage = list }"
    />
    <template #footer>
      <el-button @click="handleCancelOssDialog">取消</el-button>
      <el-button type="primary" @click="emit('confirm-urls')">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from "vue";
import ossManage from "@/views/sys/oss-manage/ossManage";

defineOptions({ name: "GoodsMediaDialogs" });

const visible = defineModel("visible", { type: Boolean, default: false });
const showGoodsVideo = defineModel("showGoodsVideo", { type: Boolean, default: false });
const picModelFlag = defineModel("picModelFlag", { type: Boolean, default: false });
const selectedImage = defineModel("selectedImage", { type: Array, default: () => [] });

defineProps({
  previewPicture: {
    type: String,
    default: "",
  },
  maxSelect: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(["callback-selected", "confirm-urls"]);

const ossManageRef = ref(null);

/** 关闭 OSS 选择弹窗并清空本次临时勾选 */
function handleCancelOssDialog() {
  picModelFlag.value = false;
  selectedImage.value = [];
}

/** 标记 OSS 图库组件进入图片选择态 */
function markSelectImage() {
  if (ossManageRef.value) {
    ossManageRef.value.selectImage = true;
  }
}

defineExpose({
  markSelectImage,
});
</script>
