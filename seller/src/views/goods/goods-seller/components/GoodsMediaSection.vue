<!--
  商家端商品发布页：图文信息分区组件。
  承接可拖拽商品主图相册、商品视频上传与预览、规格描述图片及 PC/移动端富文本编辑器，
  并通过 defineExpose 向父级暴露编辑器读写与尺寸重算方法。

  @author Bulbasaur
  @since 2026-12-05
-->
<template>
  <div class="goods-media-section">
    <div class="form-item-view">
      <el-form-item class="form-item-view-el required media-form-item" label="商品图片:" prop="goodsGalleryFiles">
        <div class="media-upload-wrapper">
          <div class="media-list-container">
            <vuedraggable
              v-if="(form.goodsGalleryFiles || []).length > 0"
              v-model="form.goodsGalleryFiles"
              :animation="200"
              :item-key="draggableItemKey"
              class="media-draggable-list"
            >
              <template #item="{ element, index }">
                <div class="media-card-item">
                  <img
                    alt="商品图片"
                    width="98"
                    height="98"
                    loading="lazy"
                    decoding="async"
                    data-no-fallback
                    :src="element"
                    @error="emit('goods-picture-error', $event, element)"
                  />
                  <span v-if="index === 0" class="media-card-badge">主图</span>
                  <div class="media-card-cover">
                    <button
                      type="button"
                      class="cover-icon-btn"
                      title="预览"
                      aria-label="预览商品图片"
                      @click.stop="emit('view-goods-picture', element)"
                    >
                      <el-icon class="cover-icon" aria-hidden="true"><ZoomIn /></el-icon>
                    </button>
                    <button
                      type="button"
                      class="cover-icon-btn is-danger"
                      title="删除"
                      aria-label="删除商品图片"
                      @click.stop="emit('remove-goods-picture', element)"
                    >
                      <el-icon class="cover-icon" aria-hidden="true"><Delete /></el-icon>
                    </button>
                  </div>
                </div>
              </template>
            </vuedraggable>
            <button
              v-if="(form.goodsGalleryFiles || []).length < 5"
              type="button"
              class="media-upload-card"
              title="上传图片"
              aria-label="上传商品图片"
              @click="emit('open-gallery-picker')"
            >
              <el-icon class="uploader-plus-icon" aria-hidden="true"><Plus /></el-icon>
            </button>
          </div>
          <div class="media-uploader-tip">
            <el-icon class="tip-icon" aria-hidden="true"><InfoFilled /></el-icon>
            <span>建议尺寸:800*800px,单张大小不超过2M,最多可上传5张</span>
          </div>
        </div>
        <el-dialog v-model="goodsPictureVisible" title="图片预览" width="600px" append-to-body destroy-on-close>
          <img
            v-if="goodsPictureVisible"
            alt="商品图片预览"
            :src="previewGoodsPicture"
            decoding="async"
            style="width: 100%; display: block;"
          />
        </el-dialog>
      </el-form-item>

      <el-form-item class="form-item-view-el media-form-item" label="商品视频:" prop="goodsVideo">
        <div class="media-upload-wrapper">
          <div class="media-list-container">
            <div v-if="form.goodsVideo" class="media-card-item video-card-item">
              <video :src="form.goodsVideo" class="card-video-thumb" preload="metadata" />
              <div class="media-card-cover">
                <button
                  type="button"
                  class="cover-icon-btn"
                  title="播放预览"
                  aria-label="播放预览商品视频"
                  @click.stop="videoPreviewVisible = true"
                >
                  <el-icon class="cover-icon" aria-hidden="true"><VideoPlay /></el-icon>
                </button>
                <button
                  type="button"
                  class="cover-icon-btn is-danger"
                  title="删除"
                  aria-label="删除商品视频"
                  @click.stop="emit('remove-goods-video')"
                >
                  <el-icon class="cover-icon" aria-hidden="true"><Delete /></el-icon>
                </button>
              </div>
            </div>
            <el-upload
              v-else
              :action="uploadFileUrl"
              :headers="{ ...accessToken }"
              accept=".mp4,.avi,.wmv,.mpeg,.mov"
              :show-file-list="false"
              :before-upload="beforeVideoUpload"
              :on-success="onVideoSuccess"
              :on-error="handleVideoUploadError"
              class="media-uploader-action"
            >
              <div class="media-upload-card" :class="{ 'is-loading': loadingVideo }" title="上传视频">
                <el-icon v-if="loadingVideo" class="is-loading uploader-plus-icon"><Loading /></el-icon>
                <el-icon v-else class="uploader-plus-icon"><Plus /></el-icon>
              </div>
            </el-upload>
          </div>
          <div class="media-uploader-tip">
            <el-icon class="tip-icon"><InfoFilled /></el-icon>
            <span>商品视频最大限制30M，支持文件类型：mp4，推荐时长小于等于90s，大于等于6s，推荐视频比例7:9</span>
          </div>
        </div>
        <el-dialog v-model="videoPreviewVisible" title="视频预览" width="640px" append-to-body destroy-on-close>
          <video
            v-if="videoPreviewVisible"
            :src="form.goodsVideo"
            controls
            autoplay
            style="width: 100%; max-height: 480px; display: block; margin: 0 auto;"
          />
        </el-dialog>
      </el-form-item>
    </div>

    <div v-if="showContent" class="goods-submodule">
      <div class="goods-submodule-hd">规格描述内容</div>
      <div class="form-item-view">
        <div>
          <el-form-item :label="contentImage" class="form-item-view-el">
            <div v-for="(item, index) in listImages.images" :key="index" style="width:100%;display:flex;">
              <img
                alt="图片"
                :src="item.url"
                style="width:100px;flex:1;margin-top:10px;cursor:pointer;"
                @click="emit('view-image', item.url)"
              />
            </div>
          </el-form-item>
        </div>
      </div>
    </div>

    <div class="goods-submodule">
      <div class="goods-submodule-hd">商品详情</div>
      <div class="form-item-view">
        <el-form-item class="form-item-view-el" label="PC商品描述" prop="intro" style="width: 100%">
          <div class="intro-editor-field">
            <editor ref="editorRef" v-model="form.intro" height="800px" openXss></editor>
            <div class="promise-intro-btn">
              <el-button type="primary" @click="emit('sync-mobile-intro')">
                将PC商品描述同步到移动端描述
              </el-button>
            </div>
          </div>
        </el-form-item>

        <el-form-item class="form-item-view-el" label="移动端描述" prop="skuList" style="width: 100%">
          <div class="intro-editor-field">
            <editor ref="introEditorRef" v-model="form.mobileIntro" height="800px" openXss></editor>
          </div>
        </el-form-item>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { Delete, InfoFilled, Loading, Plus, VideoPlay, ZoomIn } from "@element-plus/icons-vue";
import vuedraggable from "vuedraggable";
import editor from "@/views/lili-components/editor/index.vue";

defineOptions({ name: "GoodsMediaSection" });

const form = defineModel("form", { type: Object, required: true });
const goodsPictureVisible = defineModel("goodsPictureVisible", { type: Boolean, default: false });
const videoPreviewVisible = defineModel("videoPreviewVisible", { type: Boolean, default: false });
const loadingVideo = defineModel("loadingVideo", { type: Boolean, default: false });

defineProps({
  previewGoodsPicture: {
    type: String,
    default: "",
  },
  uploadFileUrl: {
    type: String,
    required: true,
  },
  accessToken: {
    type: [Object, String],
    default: () => ({}),
  },
  showContent: {
    type: Boolean,
    default: false,
  },
  contentImage: {
    type: String,
    default: "",
  },
  listImages: {
    type: [Array, Object],
    default: () => [],
  },
  beforeVideoUpload: {
    type: Function,
    required: true,
  },
  onVideoSuccess: {
    type: Function,
    required: true,
  },
});

const emit = defineEmits([
  "open-gallery-picker",
  "view-goods-picture",
  "remove-goods-picture",
  "goods-picture-error",
  "remove-goods-video",
  "view-image",
  "sync-mobile-intro",
]);

const editorRef = ref(null);
const introEditorRef = ref(null);

/** vuedraggable 列表项唯一键 */
function draggableItemKey(item) {
  return item;
}

/** 视频上传失败时复位上传中状态 */
function handleVideoUploadError() {
  loadingVideo.value = false;
}

/** 获取 PC 富文本编辑器最新 HTML；若编辑器未就绪则返回 undefined */
function getPcContent() {
  return editorRef.value?.getContent ? editorRef.value.getContent() : undefined;
}

/** 获取移动端富文本编辑器最新 HTML；若编辑器未就绪则返回 undefined */
function getMobileContent() {
  return introEditorRef.value?.getContent ? introEditorRef.value.getContent() : undefined;
}

/** 回填 PC 富文本编辑器 HTML */
function setPcContent(html) {
  editorRef.value?.setContent?.(html);
}

/** 回填移动端富文本编辑器 HTML */
function setMobileContent(html) {
  introEditorRef.value?.setContent?.(html);
}

/** 通知 PC 与移动端富文本编辑器重算尺寸 */
function resizeEditors() {
  editorRef.value?.getEditor?.()?.dispatch?.("ResizeEditor");
  introEditorRef.value?.getEditor?.()?.dispatch?.("ResizeEditor");
}

defineExpose({
  getPcContent,
  getMobileContent,
  setPcContent,
  setMobileContent,
  resizeEditors,
});
</script>

<style lang="scss" scoped>
.intro-editor-field {
  width: calc(100% - 400px);
}

.promise-intro-btn {
  margin-top: 12px;
  text-align: left;
}

.required {
  :deep(.el-form-item__label::before) {
    content: "*";
    display: inline-block;
    margin-right: 4px;
    line-height: 1;
    font-family: SimSun;
    font-size: 14px;
    color: #ed4014;
  }
}

/* 图文信息 - 卡片式上传样式 */
.media-form-item {
  margin-bottom: 22px;

  :deep(.el-form-item__label) {
    font-size: 14px;
    color: #303133;
    padding-top: 6px;
    font-weight: 500;
  }

  :deep(.el-form-item__content) {
    line-height: normal;
  }
}

.media-upload-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.media-list-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 0;
}

.media-draggable-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 0;

  &:empty {
    display: none !important;
  }
}

/* 虚线加号卡片 */
.media-upload-card {
  width: 98px;
  height: 98px;
  padding: 0;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background-color: #fafafa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 0.25s ease, background-color 0.25s ease, color 0.25s ease;

  &:hover {
    border-color: var(--el-color-primary, #409eff);
    background-color: #f5f9ff;

    .uploader-plus-icon {
      color: var(--el-color-primary, #409eff);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
  }

  .uploader-plus-icon {
    font-size: 32px;
    color: #606266;
    transition: color 0.25s ease;
  }

  &.is-loading {
    cursor: not-allowed;
    background-color: #f5f7fa;
  }
}

.media-uploader-action {
  display: inline-block;
  line-height: 0;
  margin: 0;
  padding: 0;

  :deep(.el-upload) {
    display: block;
    line-height: 0;
    margin: 0;
    padding: 0;
  }
}

/* 已上传卡片（图片 / 视频） */
.media-card-item {
  position: relative;
  width: 98px;
  height: 98px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fff;
  overflow: hidden;
  box-sizing: border-box;
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }

  img,
  .card-video-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .media-card-badge {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 2;
    padding: 0 6px;
    height: 18px;
    line-height: 18px;
    background: rgba(64, 158, 255, 0.9);
    color: #fff;
    font-size: 11px;
    border-bottom-right-radius: 4px;
    pointer-events: none;
  }

  .media-card-cover {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: rgba(0, 0, 0, 0.6);
    opacity: 0;
    transition: opacity 0.2s ease;

    .cover-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
      border: 0;
      background: transparent;
      color: #fff;
      cursor: pointer;
      border-radius: 3px;
      transition: transform 0.2s ease, color 0.2s ease;

      &:hover {
        transform: scale(1.2);
        color: var(--el-color-primary, #409eff);
      }

      &.is-danger:hover {
        color: #f56c6c;
      }

      &:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
    }

    .cover-icon {
      color: inherit;
      font-size: 18px;
    }
  }

  &:hover .media-card-cover,
  &:focus-within .media-card-cover {
    opacity: 1;
  }

  &.video-card-item {
    cursor: default;
  }
}

/* 下方提示文字 */
.media-uploader-tip {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 8px;
  font-size: 12px;
  color: #606266;
  line-height: 18px;

  .tip-icon {
    font-size: 13px;
    color: #606266;
    flex-shrink: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .media-upload-card,
  .media-upload-card .uploader-plus-icon,
  .media-card-item .media-card-cover,
  .media-card-item .media-card-cover .cover-icon-btn {
    transition: none;
  }
}
</style>
