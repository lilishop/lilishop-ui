/**
 * 商家端商品发布页（goodsOperationSec）主图相册、商品视频与 OSS 图片选择器管理 Composable。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
import { nextTick, ref, watch } from "vue";
import { Message, Notice } from "@/utils/message";
import { parseOssSelectionUrl } from "../helpers/goodsFormHelper.mjs";

const GOODS_PICTURE_FALLBACK =
  "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22148%22%20height%3D%22148%22%20viewBox%3D%220%200%20148%20148%22%3E%3Crect%20width%3D%22148%22%20height%3D%22148%22%20fill%3D%22%23f5f7fa%22/%3E%3Ctext%20x%3D%2274%22%20y%3D%2274%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23999%22%3EImage%20unavailable%3C/text%3E%3C/svg%3E";

export function useGoodsMedia({ baseInfoForm, selectedSku, singleSku }) {
  const goodsVideo = ref("");
  const loadingVideo = ref(false);
  const showGoodsVideo = ref(false);
  const previewPicture = ref("");
  const previewGoodsPicture = ref("");
  const visible = ref(false);
  const goodsPictureVisible = ref(false);
  const videoPreviewVisible = ref(false);
  const invalidGoodsGalleryFiles = ref([]);
  const picModelFlag = ref(false);
  const selectedFormBtnName = ref("");
  const selectedImage = ref([]);
  const ossManageRef = ref(null);

  let currentSpecValue = null;

  /** 初始化商品视频播放器 */
  async function initVideo() {
    if (baseInfoForm.value.goodsVideo) {
      const { default: DPlayer } = await import("dplayer");
      goodsVideo.value = new DPlayer({
        container: document.getElementById("dplayer"),
        video: {
          url: baseInfoForm.value.goodsVideo,
          pic: "",
        },
      });
    }
  }

  watch(showGoodsVideo, (val) => {
    if (val) {
      initVideo();
    }
  });

  /** 打开 OSS 图片选择弹窗 */
  function handleCLickImg(val) {
    if (val === "goodsGalleryFiles" && (baseInfoForm.value.goodsGalleryFiles || []).length >= 5) {
      Message.warning("商品图片最多可上传5张");
      return;
    }
    selectedImage.value = [];
    picModelFlag.value = true;
    selectedFormBtnName.value = val;
    nextTick(() => {
      if (typeof ossManageRef.value?.markSelectImage === "function") {
        ossManageRef.value.markSelectImage();
      } else if (ossManageRef.value) {
        ossManageRef.value.selectImage = true;
      }
    });
  }

  /** 为指定规格值打开图片选择器 */
  function handleCLickSpecValueImg(val) {
    currentSpecValue = val;
    handleCLickImg("selectedSpecValueImage");
  }

  /** OSS 图片单选回调 */
  function callbackSelected(val) {
    picModelFlag.value = false;
    if (!val?.url) {
      return;
    }
    if (selectedFormBtnName.value === "selectedSkuImages") {
      if (!selectedSku.value.images) {
        selectedSku.value.images = [];
      }
      selectedSku.value.images.push(val.url);
    } else if (selectedFormBtnName.value === "selectedSingleSkuImage") {
      singleSku.value.images = [val.url];
    } else if (selectedFormBtnName.value === "selectedSpecValueImage") {
      if (currentSpecValue) {
        currentSpecValue.images = [val.url];
      }
    } else if (selectedFormBtnName.value === "goodsGalleryFiles") {
      if (!baseInfoForm.value.goodsGalleryFiles) {
        baseInfoForm.value.goodsGalleryFiles = [];
      }
      if (baseInfoForm.value.goodsGalleryFiles.length < 5) {
        baseInfoForm.value.goodsGalleryFiles.push(val.url);
      } else {
        Message.warning("商品图片最多可上传5张");
      }
    } else {
      baseInfoForm.value[selectedFormBtnName.value].push(val.url);
    }
  }

  /** OSS 图片多选确认回调 */
  function confirmUrls() {
    const urls = (selectedImage.value || [])
      .map((item) => parseOssSelectionUrl(item))
      .filter(Boolean);
    if (!urls.length) {
      Message.warning("请选择图片");
      return;
    }
    if (selectedFormBtnName.value === "selectedSkuImages") {
      if (!selectedSku.value.images) {
        selectedSku.value.images = [];
      }
      urls.forEach((url) => {
        if (selectedSku.value.images.length < 5) {
          selectedSku.value.images.push(url);
        }
      });
    } else if (selectedFormBtnName.value === "selectedSingleSkuImage") {
      if (urls.length > 0) {
        singleSku.value.images = [urls[0]];
      }
    } else if (selectedFormBtnName.value === "selectedSpecValueImage") {
      if (currentSpecValue && urls.length > 0) {
        currentSpecValue.images = [urls[0]];
      }
    } else if (selectedFormBtnName.value === "goodsGalleryFiles") {
      urls.forEach((url) => {
        if (baseInfoForm.value.goodsGalleryFiles.length < 5) {
          baseInfoForm.value.goodsGalleryFiles.push(url);
        }
      });
    } else if (selectedFormBtnName.value) {
      const target = baseInfoForm.value[selectedFormBtnName.value];
      if (Array.isArray(target)) {
        urls.forEach((url) => target.push(url));
      }
    }
    selectedImage.value = [];
    picModelFlag.value = false;
  }

  /** 预览规格图片 */
  function handleView(url) {
    previewPicture.value = url;
    visible.value = true;
  }

  /** 移除指定数组中的图片 */
  function handleRemove(item, index) {
    item.splice(index, 1);
    previewPicture.value = "";
  }

  /** 查看商品主图大图 */
  function handleViewGoodsPicture(url) {
    if (invalidGoodsGalleryFiles.value.includes(url)) {
      Message.warning("图片链接已失效，请重新上传主图");
      return;
    }
    previewGoodsPicture.value = url;
    goodsPictureVisible.value = true;
  }

  /** 记录失效主图并应用占位图 */
  function handleGoodsPictureError(event, url) {
    if (!invalidGoodsGalleryFiles.value.includes(url)) {
      invalidGoodsGalleryFiles.value.push(url);
    }
    const img = event && event.target;
    if (!img || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = GOODS_PICTURE_FALLBACK;
  }

  /** 移除商品主图 */
  function handleRemoveGoodsPicture(file) {
    baseInfoForm.value.goodsGalleryFiles = baseInfoForm.value.goodsGalleryFiles.filter((i) => i !== file);
    invalidGoodsGalleryFiles.value = invalidGoodsGalleryFiles.value.filter((i) => i !== file);
  }

  /** SKU 图片上传成功回调 */
  function handleSuccess(res, file, images) {
    if (file.response) {
      file.url = file.response.result;
      if (images) {
        images.push(file.url);
      }
      previewPicture.value = file.url;
    }
  }

  /** 视频上传前格式与大小校验 */
  function beforeVideoUpload(file) {
    const allowTypes = ["avi", "wmv", "mpeg", "mp4", "mov"];
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!allowTypes.includes(ext)) {
      Message.warning("视频格式仅支持 avi、wmv、mpeg、mp4、mov");
      return false;
    }
    const maxSize = 30 * 1024 * 1024;
    if (file.size > maxSize) {
      Message.warning("商品视频最大限制30M");
      return false;
    }
    loadingVideo.value = true;
  }

  /** 商品视频上传成功回调 */
  function handleSuccessGoodsVideo(res, file) {
    if (file.response) {
      file.url = file.response.result;
      baseInfoForm.value.goodsVideo = file.url;
    }
    loadingVideo.value = false;
  }

  /** 删除商品视频并销毁播放器实例 */
  function handleRemoveGoodsVideo() {
    baseInfoForm.value.goodsVideo = "";
    showGoodsVideo.value = false;
    if (goodsVideo.value && typeof goodsVideo.value.destroy === "function") {
      goodsVideo.value.destroy();
    }
    goodsVideo.value = "";
  }

  /** 图片大小超限提醒 */
  function handleMaxSize(size = 2) {
    Notice.warning({
      title: "超过文件大小限制",
      desc: `图片大小不能超过${size}MB`,
    });
  }

  /** SKU 图片数量上限校验 */
  function handleBeforeUpload() {
    const check = selectedSku.value.images !== undefined && selectedSku.value.images.length > 5;
    if (check) {
      Notice.warning({ title: "图片数量不能大于五张" });
      return false;
    }
  }

  return {
    goodsVideo,
    loadingVideo,
    showGoodsVideo,
    previewPicture,
    previewGoodsPicture,
    visible,
    goodsPictureVisible,
    videoPreviewVisible,
    invalidGoodsGalleryFiles,
    picModelFlag,
    selectedFormBtnName,
    selectedImage,
    ossManageRef,
    handleCLickImg,
    handleCLickSpecValueImg,
    callbackSelected,
    confirmUrls,
    initVideo,
    handleView,
    handleRemove,
    handleViewGoodsPicture,
    handleGoodsPictureError,
    handleRemoveGoodsPicture,
    handleSuccess,
    beforeVideoUpload,
    handleSuccessGoodsVideo,
    handleRemoveGoodsVideo,
    handleMaxSize,
    handleBeforeUpload,
  };
}
