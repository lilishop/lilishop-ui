<template>
  <div ref="rootEl">
    <div class="goods-publish-page">
      <nav ref="sectionNav" class="goods-section-nav" aria-label="商品发布分区导航">
        <button
          v-for="(tab, index) in sectionTabs"
          :key="tab.name"
          type="button"
          class="goods-section-nav-item"
          :class="{ active: activeTab === tab.name }"
          :aria-current="activeTab === tab.name ? 'step' : undefined"
          @click="jumpToTab(tab.name)"
        >
          <span class="goods-section-nav-index" aria-hidden="true">{{ index + 1 }}</span>
          {{ tab.label }}
        </button>
      </nav>

      <el-form ref="baseInfoFormRef" label-width="120px" :model="baseInfoForm" :rules="baseInfoFormRule">
        <div class="base-info-item">
          <div id="goods-section-basic" class="goods-section" data-section="basic">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("basic") }}</span>
              <div class="goods-section-hd-text">
                <h3>基础信息</h3>
                <p>类目、标题、品牌与计量单位</p>
              </div>
            </div>
            <div class="goods-section-bd">
              <GoodsBasicInfoSection
                v-model:form="baseInfoForm"
                :is-edit-mode="isEditMode"
                :brand-list="brandList"
                :goods-unit-list="goodsUnitList"
                :goods-params="goodsParams"
                @refresh="refresh"
                @select-params="selectParams"
              />
            </div>
          </div>

          <div id="goods-section-specs" class="goods-section" data-section="specs">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("specs") }}</span>
              <div class="goods-section-hd-text">
                <h3>图文信息</h3>
                <p>主图、视频与商品详情描述</p>
              </div>
            </div>
            <div class="goods-section-bd">
              <GoodsMediaSection
                ref="mediaSectionRef"
                v-model:form="baseInfoForm"
                v-model:goods-picture-visible="goodsPictureVisible"
                v-model:video-preview-visible="videoPreviewVisible"
                v-model:loading-video="loadingVideo"
                :preview-goods-picture="previewGoodsPicture"
                :upload-file-url="uploadFileUrl"
                :access-token="accessToken"
                :show-content="showContent"
                :content-image="contentImage"
                :list-images="listImages"
                :before-video-upload="beforeVideoUpload"
                :on-video-success="handleSuccessGoodsVideo"
                @open-gallery-picker="handleCLickImg('goodsGalleryFiles')"
                @view-goods-picture="handleViewGoodsPicture"
                @remove-goods-picture="handleRemoveGoodsPicture"
                @goods-picture-error="handleGoodsPictureError"
                @remove-goods-video="handleRemoveGoodsVideo"
                @view-image="handleView"
                @sync-mobile-intro="promiseIntroEditor"
              />
            </div>
          </div>

          <div
            v-if="isAppointmentGoods"
            id="goods-section-appointment"
            class="goods-section"
            data-section="appointment"
          >
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("appointment") }}</span>
              <div class="goods-section-hd-text">
                <h3>预约规则</h3>
                <p>服务模式、可约日期、时段与预约政策</p>
              </div>
            </div>
            <div class="goods-section-bd">
              <AppointmentPublishPanel
                ref="appointmentPanel"
                v-model:settings="appointmentSettings"
                v-model:division="appointmentDivision"
                v-model:skuCapacities="skuSlotCapacities"
                :sku-info="skuInfo"
                division-target="#appointment-slot-mount"
              />
              <div class="goods-submodule">
                <div class="goods-submodule-hd">时段划分</div>
                <div id="appointment-slot-mount"></div>
              </div>
            </div>
          </div>

          <div id="goods-section-price" class="goods-section" data-section="price">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("price") }}</span>
              <div class="goods-section-hd-text">
                <h3>{{ priceSectionTitle }}</h3>
                <p>{{ priceSectionDesc }}</p>
              </div>
            </div>
            <div class="goods-section-bd">
              <GoodsSkuSection
                v-model:is-multi-spec="isMultiSpec"
                v-model:open-image="openImage"
                v-model:single-sku="singleSku"
                v-model:sku-info="skuInfo"
                v-model:new-sku-values="newSkuValues"
                v-model:sku-table-data="skuTableData"
                v-model:batch-fill-price="batchFillPrice"
                v-model:batch-fill-weight="batchFillWeight"
                v-model:batch-fill-quantity="batchFillQuantity"
                :sku-table-column="skuTableColumn"
                :goods-unit="baseInfoForm.goodsUnit || ''"
                :needs-logistics="needsLogistics"
                :is-e-coupon-goods="isECouponGoods"
                :is-appointment-goods="isAppointmentGoods"
                @multi-spec-change="handleMultiSpecChange"
                @open-single-sku-image="handleCLickImg('selectedSingleSkuImage')"
                @open-spec-value-image="handleCLickSpecValueImg"
                @open-appointment-capacity="openAppointmentCapacity"
                @spec-name-change="handleSpecNameChange"
                @remove-spec-item="handleRemoveSpecItem"
                @remove-spec-value="handleRemoveSpecValue"
                @add-spec-value="handleAddSpecValue"
                @open-image-change="changeSkuOpenImage"
                @add-sku-item="addSkuItem"
                @batch-apply="handleBatchApply"
                @update-sku-table="updateSkuTable"
              />
            </div>
          </div>

          <div id="goods-section-other" class="goods-section" data-section="other">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("other") }}</span>
              <div class="goods-section-hd-text">
                <h3>其他信息</h3>
                <p>{{ otherSectionDesc }}</p>
              </div>
            </div>
            <div class="goods-section-bd">
              <GoodsPublishSection
                ref="publishSectionRef"
                v-model:form="baseInfoForm"
                :needs-logistics="needsLogistics"
                :logistics-template="logisticsTemplate"
                :shop-category="shopCategory"
                :disabled-past-date="disabledPastDate"
                @refresh-template="refresh('template')"
                @select-tree="selectTree"
                @change-select="changeSelect"
              />
            </div>
          </div>
        </div>
      </el-form>
    </div>

    <!-- 底部按钮 -->
    <div class="footer">
      <div class="footer-btns">
        <el-button type="primary" @click="pre">上一步</el-button>
        <el-button :loading="submitLoading" type="primary" @click="save">
          {{ $route.query.id ? "保存" : "保存商品" }}
        </el-button>
      </div>
    </div>

    <GoodsMediaDialogs
      ref="ossManageRef"
      v-model:visible="visible"
      v-model:show-goods-video="showGoodsVideo"
      v-model:pic-model-flag="picModelFlag"
      v-model:selected-image="selectedImage"
      :preview-picture="previewPicture"
      :max-select="ossMaxSelect"
      @callback-selected="callbackSelected"
      @confirm-urls="confirmUrls"
    />
  </div>
</template>

<script setup>
import {
  computed,
  getCurrentInstance,
  nextTick,
  onMounted,
  ref,
} from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_GOODS from "@/api/goods";
import { uploadFile } from "@/libs/axios";
import { regular } from "@/utils";
import AppointmentPublishPanel from "./components/AppointmentPublishPanel.vue";
import GoodsBasicInfoSection from "./components/GoodsBasicInfoSection.vue";
import GoodsMediaSection from "./components/GoodsMediaSection.vue";
import GoodsSkuSection from "./components/GoodsSkuSection.vue";
import GoodsPublishSection from "./components/GoodsPublishSection.vue";
import GoodsMediaDialogs from "./components/GoodsMediaDialogs.vue";
import {
  defaultAppointmentSettings,
  defaultSlotDivision,
} from "@/constants/appointment";
import { getStore } from "@/libs/storage";
import { Message } from "@/utils/message";
import {
  generateSkuCode,
  generateSpuCode,
} from "./helpers/goodsSkuHelper.mjs";
import {
  buildMultiSkuPayload,
  buildSingleSkuPayload,
  findMissingRequiredParams,
  normalizeBrandId,
  resolveGoodsMinPrice,
  tabForInvalidFields,
  validateScheduledUpperTime,
} from "./helpers/goodsFormHelper.mjs";
import { useGoodsScrollNav } from "./composables/useGoodsScrollNav";
import { useGoodsDicts } from "./composables/useGoodsDicts";
import { useGoodsSku } from "./composables/useGoodsSku";
import { useGoodsMedia } from "./composables/useGoodsMedia";

defineOptions({ name: "goodsOperationSec" });

const props = defineProps({
  firstData: {
    default: () => ({}),
    type: Object,
  },
});

const route = useRoute();
const router = useRouter();
const { proxy } = getCurrentInstance();

const baseInfoFormRule = {
  goodsName: [regular.REQUIRED, regular.WHITE_SPACE, regular.VARCHAR60],
  sellingPoint: [regular.REQUIRED, regular.VARCHAR60],
  goodsUnit: [{ required: true, message: "请选择计量单位" }],
  name: [regular.REQUIRED, regular.VARCHAR5],
  value: [regular.REQUIRED, regular.VARCHAR60],
  templateId: [regular.REQUIRED],
  weight: [regular.REQUIRED],
};

const showContent = ref(false);
const listImages = ref([]);
const contentImage = ref("");
const accessToken = ref("");
const categoryId = ref("");
const submitLoading = ref(false);
const uploadFileUrl = uploadFile;

/** 发布商品基本参数 */
const baseInfoForm = ref({
  salesModel: "RETAIL",
  spuSn: "",
  goodsGalleryFiles: [],
  /** 是否立即发布 1 立即上架 0 立即下架 2 定时上架 */
  release: 1,
  scheduledUpperTime: "",
  recommend: 1,
  storeCategoryPath: "",
  brandId: "",
  goodsUnit: "",
  goodsType: "",
  categoryPath: "",
  sellingPoint: "",
  intro: "",
  mobileIntro: "",
  updateSku: true,
  regeneratorSkuFlag: false,
  templateId: "",
  goodsParamsDTOList: [],
  categoryName: [],
  goodsVideo: "",
  goodsParams: [],
});

let goodsId;
let createdGoodsId;

const appointmentSettings = ref(defaultAppointmentSettings());
const appointmentDivision = ref(defaultSlotDivision());
const skuSlotCapacities = ref({});

const baseInfoFormRef = ref(null);
const mediaSectionRef = ref(null);
const appointmentPanel = ref(null);
const publishSectionRef = ref(null);

const isEditMode = computed(() => Boolean(route.query.id && !route.query.copyId));
/** 卡密商品：库存只读展示 quantity，提交时 quantity 传 0 */
const isECouponGoods = computed(() => baseInfoForm.value.goodsType === "E_COUPON");
/** 预约商品：规则区 + 时段库存，SKU 数量列隐藏 */
const isAppointmentGoods = computed(() => baseInfoForm.value.goodsType === "APPOINTMENT_GOODS");
const hideSkuQuantity = computed(() => isECouponGoods.value || isAppointmentGoods.value);
/** 仅实物需要运费模板；E_COUPON 强制 templateId=0 */
const needsLogistics = computed(() => baseInfoForm.value.goodsType === "PHYSICAL_GOODS");

const priceSectionTitle = computed(() => {
  if (isAppointmentGoods.value) return "规格与可约数量";
  if (isECouponGoods.value) return "规格价格";
  return "价格库存";
});
const priceSectionDesc = computed(() => {
  if (isAppointmentGoods.value) return "规格、售价与各时段可预约数量";
  if (isECouponGoods.value) return "规格与售价，库存由卡池管理";
  return "商品规格、售价与库存";
});
const otherSectionDesc = computed(() =>
  needsLogistics.value ? "上架状态、运费模板与店内分类" : "上架状态与店内分类",
);
const sectionTabs = computed(() => {
  const tabs = [
    { name: "basic", label: "基础信息" },
    { name: "specs", label: "图文信息" },
  ];
  if (isAppointmentGoods.value) {
    tabs.push({ name: "appointment", label: "预约规则" });
  }
  tabs.push(
    { name: "price", label: "价格库存" },
    { name: "other", label: "其他信息" },
  );
  return tabs;
});

const {
  activeTab,
  rootEl,
  sectionNav,
  sectionNo,
  handleTabChange,
  jumpToTab,
  bindPublishScroll,
} = useGoodsScrollNav({
  sectionTabs,
  onResizeEditors: () => mediaSectionRef.value?.resizeEditors?.(),
});

const {
  goodsParams,
  brandList,
  shopCategory,
  goodsUnitList,
  logisticsTemplate,
  getGoodsBrandList,
  GET_GoodsUnit,
  GET_ShopGoodsLabel,
  GET_GoodsParams,
  GET_ShipTemplate,
  refresh,
  selectParams,
  selectTree,
  changeSelect,
} = useGoodsDicts({
  baseInfoForm,
  categoryId,
  baseInfoFormRef,
  tree: publishSectionRef,
});

const {
  openImage,
  newSkuValues,
  selectedSku,
  skuTableColumn,
  skuTableData,
  isMultiSpec,
  singleSku,
  skuInfo,
  containsSameSkuItem,
  containsSameSkuValue,
  batchFillPrice,
  batchFillQuantity,
  batchFillWeight,
  changeSkuOpenImage,
  renderGoodsDetailSku,
  handleBatchApply,
  handleMultiSpecChange,
  addSkuItem,
  handleRemoveSpecItem,
  handleSpecNameChange,
  handleAddSpecValue,
  handleRemoveSpecValue,
  updateSkuTable,
} = useGoodsSku({
  baseInfoForm,
  isECouponGoods,
  isAppointmentGoods,
  hideSkuQuantity,
  needsLogistics,
  forceUpdate: () => proxy?.$forceUpdate?.(),
});

const {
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
  handleView,
  handleViewGoodsPicture,
  handleGoodsPictureError,
  handleRemoveGoodsPicture,
  beforeVideoUpload,
  handleSuccessGoodsVideo,
  handleRemoveGoodsVideo,
} = useGoodsMedia({
  baseInfoForm,
  selectedSku,
  singleSku,
});

/** OSS 图库弹窗当前允许最多勾选的图片数 */
const ossMaxSelect = computed(() =>
  selectedFormBtnName.value === "goodsGalleryFiles"
    ? Math.max(0, 5 - ((baseInfoForm.value.goodsGalleryFiles && baseInfoForm.value.goodsGalleryFiles.length) || 0))
    : 0,
);

function openAppointmentCapacity(row) {
  appointmentPanel.value?.openSkuCapacityDialog(row);
}

function pre() {
  proxy.$parent.activestep--;
}

/** TinyMCE 的 v-model 可能滞后，提交前从编辑器实例取最新 HTML */
function syncIntroFromEditors() {
  const pcHtml = mediaSectionRef.value?.getPcContent?.();
  const mobileHtml = mediaSectionRef.value?.getMobileContent?.();
  if (pcHtml !== undefined) {
    baseInfoForm.value.intro = pcHtml ?? "";
  }
  if (mobileHtml !== undefined) {
    baseInfoForm.value.mobileIntro = mobileHtml ?? "";
  }
}

/** 将 PC 商品描述同步给移动端 */
function promiseIntroEditor() {
  syncIntroFromEditors();
  const pcContent = baseInfoForm.value.intro ?? "";
  baseInfoForm.value.mobileIntro = pcContent;
  nextTick(() => {
    mediaSectionRef.value?.setMobileContent?.(pcContent);
  });
}

/** 编辑/复制/模板场景加载并回显商品详情 */
async function GET_GoodData(id, draftId) {
  let response = {};
  if (draftId) {
    response = await API_GOODS.getDraftGoodsDetail(draftId);
  } else {
    response = await API_GOODS.getGoods(id);
    goodsId = response.result.id;
  }

  response.result.recommend = response.result.recommend ? 1 : 0;
  invalidGoodsGalleryFiles.value = [];
  baseInfoForm.value = { ...baseInfoForm.value, ...response.result };
  baseInfoForm.value.salesModel = "RETAIL";
  baseInfoForm.value.release =
    !draftId && !route.query.copyId && response.result.marketEnable === "DOWN" ? 0 : 1;
  if (!draftId && !route.query.copyId && response.result.scheduledUpperTime) {
    baseInfoForm.value.release = 2;
    baseInfoForm.value.scheduledUpperTime = response.result.scheduledUpperTime;
  }
  baseInfoForm.value.brandId = normalizeBrandId(baseInfoForm.value.brandId);
  categoryId.value = response.result.categoryPath.split(",")[2];

  if (route.query.copyId) {
    baseInfoForm.value.id = "";
    baseInfoForm.value.spuSn = "";
  }

  if (response.result.goodsGalleryList && response.result.goodsGalleryList.length > 0) {
    baseInfoForm.value.goodsGalleryFiles = response.result.goodsGalleryList.map((i) => i);
  }

  if (isECouponGoods.value || isAppointmentGoods.value) {
    baseInfoForm.value.salesModel = "RETAIL";
  }
  renderGoodsDetailSku(response.result.skuList);
  nextTick(() => {
    if (isAppointmentGoods.value) {
      appointmentPanel.value?.hydrateFromGoods(response.result);
    }
  });

  getGoodsBrandList();
  GET_ShopGoodsLabel();
  GET_GoodsUnit();

  if (props.firstData.category) {
    const cateId = [];
    baseInfoForm.value.categoryName = [];
    props.firstData.category.forEach((cate) => {
      baseInfoForm.value.categoryName.push(cate.name);
      cateId.push(cate.id);
    });
    categoryId.value = cateId[2];
    baseInfoForm.value.categoryPath = cateId.toString();
  }
  if (props.firstData.goodsType) {
    baseInfoForm.value.goodsType = props.firstData.goodsType;
  }

  GET_GoodsParams();

  if (!baseInfoForm.value.spuSn && (!route.query.id || route.query.copyId)) {
    baseInfoForm.value.spuSn = generateSpuCode();
  }

  nextTick(() => {
    mediaSectionRef.value?.setPcContent?.(baseInfoForm.value.intro);
    mediaSectionRef.value?.setMobileContent?.(baseInfoForm.value.mobileIntro);
  });
}

function disabledPastDate(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date.getTime() < today.getTime();
}

/** 设置定时上架；失败时给出明确提示（商品已保存，仅定时未生效），不阻断保存流程 */
async function scheduleUpper(id, time) {
  try {
    await API_GOODS.scheduleGoodsMarket({
      goodsIds: [id],
      status: "UPPER",
      triggerTime: time,
      reason: "商家定时上架",
    });
  } catch {
    Message.warning("商品已保存，但定时上架设置失败，请在商品编辑页重新设置");
  }
}

/** 保存/发布商品（表单校验、SKU 组装与接口提交全流程） */
function save() {
  if (submitLoading.value) return;

  if (containsSameSkuItem.value) {
    jumpToTab("price");
    Message.error("存在重复规格项！");
    return;
  }
  if (containsSameSkuValue.value) {
    jumpToTab("price");
    Message.error("存在重复规格值！");
    return;
  }

  const missingParams = findMissingRequiredParams(
    goodsParams.value,
    baseInfoForm.value.goodsParamsDTOList,
  );
  if (missingParams.length > 0) {
    jumpToTab("basic");
    Message.error(`以下参数为必填项：${missingParams.join("、")}`);
    return;
  }

  baseInfoFormRef.value.validate(async (valid, fields) => {
    try {
      if (!valid) {
        jumpToTab(tabForInvalidFields(fields));
        Message.error("还有必填项未做处理，请检查表单");
        return;
      }

      baseInfoForm.value.salesModel = "RETAIL";
      if (!route.query.copyId) {
        baseInfoForm.value.goodsId = goodsId;
      }

      syncIntroFromEditors();
      const submit = JSON.parse(JSON.stringify(baseInfoForm.value));
      submit.salesModel = "RETAIL";

      if (submit.goodsGalleryFiles && submit.goodsGalleryFiles.length <= 0) {
        jumpToTab("specs");
        Message.error("请上传商品图片");
        return;
      }
      const invalidGalleryFiles = (submit.goodsGalleryFiles || []).filter((url) =>
        invalidGoodsGalleryFiles.value.includes(url),
      );
      if (invalidGalleryFiles.length > 0) {
        jumpToTab("specs");
        Message.error("存在已失效的商品主图，请删除后重新上传");
        return;
      }

      if (submit.templateId === "") submit.templateId = 0;
      if (submit.brandId === "" || submit.brandId == null) submit.brandId = 0;

      if (isECouponGoods.value) {
        submit.templateId = 0;
        submit.salesModel = "RETAIL";
      }

      if (isAppointmentGoods.value) {
        submit.templateId = 0;
        submit.salesModel = "RETAIL";
        if (!appointmentPanel.value?.validateRules()) {
          jumpToTab("appointment");
          return;
        }
        if (!appointmentPanel.value?.validateDivision()) {
          jumpToTab("appointment");
          return;
        }
        Object.assign(submit, appointmentPanel.value.buildSubmitPayload());
      }

      if (goodsUnitList.value && !goodsUnitList.value.find((i) => i === baseInfoForm.value.goodsUnit)) {
        submit.goodsUnit = "";
        Message.error("商品单位不存在");
        jumpToTab("basic");
        return;
      }

      if (!isMultiSpec.value) {
        const singleResult = buildSingleSkuPayload({
          singleSku: singleSku.value,
          goodsGalleryFiles: submit.goodsGalleryFiles,
          needsLogistics: needsLogistics.value,
          isECouponGoods: isECouponGoods.value,
          isAppointmentGoods: isAppointmentGoods.value,
          slotCapacities:
            isAppointmentGoods.value && appointmentPanel.value
              ? appointmentPanel.value.buildSkuSlotCapacities(singleSku.value)
              : undefined,
        });
        if (!singleResult.ok) {
          jumpToTab(singleResult.tab || "price");
          Message.error(singleResult.message);
          return;
        }
        submit.skuList = [singleResult.sku];
      } else {
        const multiResult = buildMultiSkuPayload({
          skuTableData: skuTableData.value,
          skuInfo: skuInfo.value,
          openImage: openImage.value,
          baseWeight: baseInfoForm.value.weight,
          isECouponGoods: isECouponGoods.value,
          isAppointmentGoods: isAppointmentGoods.value,
          buildSlotCapacities:
            isAppointmentGoods.value && appointmentPanel.value
              ? (sku) => appointmentPanel.value.buildSkuSlotCapacities(sku)
              : undefined,
        });
        if (!multiResult.ok) {
          jumpToTab(multiResult.tab || "price");
          Message.error(multiResult.message);
          return;
        }
        submit.skuList = multiResult.skuList;
      }

      submit.price = resolveGoodsMinPrice(submit.skuList);
      baseInfoForm.value.price = submit.price;

      if (submit.goodsGalleryFiles && submit.goodsGalleryFiles.length > 0) {
        submit.goodsGalleryList = submit.goodsGalleryFiles.map((i) => i);
      }

      const scheduledUpper = submit.release === 2;
      const scheduledUpperTime = submit.scheduledUpperTime;
      delete submit.scheduledUpperTime;
      if (scheduledUpper) {
        const timeCheck = validateScheduledUpperTime(scheduledUpperTime);
        if (!timeCheck.ok) {
          Message.error(timeCheck.message);
          return;
        }
      }
      submit.release = submit.release === 1;
      submit.recommend = Boolean(submit.recommend);

      submitLoading.value = true;
      try {
        const editId = goodsId && !route.query.copyId ? goodsId : createdGoodsId;
        if (editId) {
          const res = await API_GOODS.editGoods(editId, submit);
          if (res && res.success) {
            if (scheduledUpper) {
              await scheduleUpper(editId, scheduledUpperTime);
            }
            router.go(-1);
          }
        } else {
          const res = await API_GOODS.createGoods(submit);
          if (res && res.success) {
            if (res.result) {
              createdGoodsId = res.result;
            }
            if (scheduledUpper && res.result) {
              await scheduleUpper(res.result, scheduledUpperTime);
            }
            proxy.$parent.activestep = 2;
            window.scrollTo(0, 0);
          }
        }
      } catch (err) {
        console.error("保存商品请求异常:", err);
      } finally {
        submitLoading.value = false;
      }
    } catch (e) {
      submitLoading.value = false;
      console.error("表单处理异常:", e);
    }
  });
}

onMounted(() => {
  accessToken.value = {
    accessToken: getStore("accessToken"),
  };
  GET_ShipTemplate();
  if (route.query.id || route.query.draftId) {
    GET_GoodData(route.query.id, route.query.draftId);
  } else if (route.query.copyId) {
    GET_GoodData(route.query.copyId);
  } else if (props.firstData.tempId) {
    GET_GoodData("", props.firstData.tempId);
  } else {
    const cateId = [];
    (props.firstData.category || []).forEach((cate) => {
      baseInfoForm.value.categoryName.push(cate.name);
      cateId.push(cate.id);
    });
    categoryId.value = cateId[2];
    baseInfoForm.value.categoryPath = cateId.toString();
    baseInfoForm.value.goodsType = props.firstData.goodsType;
    baseInfoForm.value.spuSn = generateSpuCode();
    singleSku.value.sn = generateSkuCode();

    GET_GoodsParams();
    getGoodsBrandList();
    GET_GoodsUnit();
    GET_ShopGoodsLabel();
  }
  nextTick(() => {
    bindPublishScroll();
    handleTabChange("specs");
  });
});
</script>

<style lang="scss" scoped>
@import "./addGoods.scss";

.goods-publish-page {
  padding: 0;
  background: transparent;
  box-shadow: none;
  border-radius: 0;
  text-align: left;
  overflow: visible;

  .base-info-item {
    > div {
      padding-left: 0;
    }

    h4 {
      margin: 20px 0 16px;
      padding: 0 0 0 8px;
      border: none;
      border-left: 3px solid var(--el-color-primary);
      background: transparent;
      line-height: 16px;
      font-size: 14px;
      font-weight: 600;
      color: #252931;
    }
  }
}

/* 穿透子组件内的公共表单项布局，保持与拆分前一致的对齐与宽度 */
.goods-publish-page :deep(.base-info-item > div) {
  padding-left: 0;
}

.goods-publish-page :deep(.base-info-item h4) {
  margin: 20px 0 16px;
  padding: 0 0 0 8px;
  border: none;
  border-left: 3px solid var(--el-color-primary);
  background: transparent;
  line-height: 16px;
  font-size: 14px;
  font-weight: 600;
  color: #252931;
}

/* 穿透拆分出的四个表单分区子组件内的公共表单项布局，保持与拆分前一致且不影响预约面板 */
.goods-section:not(#goods-section-appointment) :deep(.form-item-view) {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding-left: 0;
}

.goods-section:not(#goods-section-appointment) :deep(.el-form-item) {
  width: 30%;
  min-width: 300px;
  text-align: left;
}

.goods-section:not(#goods-section-appointment) :deep(.el-form-item.goods-field-with-refresh) {
  width: auto;
  min-width: 430px;

  .el-form-item__content {
    flex-wrap: nowrap;
  }
}

.goods-section:not(#goods-section-appointment) :deep(.el-form-item__content) {
  text-align: left;
}

.goods-section:not(#goods-section-appointment) :deep(.el-form-item__label) {
  word-break: break-all;
}

.goods-section:not(#goods-section-appointment) :deep(.goods-field) {
  width: 260px;
}

.goods-section:not(#goods-section-appointment) :deep(.refresh-icon) {
  margin-left: 10px;
}

.goods-submodule,
.goods-section:not(#goods-section-appointment) :deep(.goods-submodule) {
  margin-top: 8px;
  padding-top: 20px;
  border-top: 1px dashed #eee;
}

.goods-submodule-hd,
.goods-section:not(#goods-section-appointment) :deep(.goods-submodule-hd) {
  margin: 0 0 16px;
  padding-left: 8px;
  border-left: 3px solid var(--el-color-primary);
  color: #252931;
  font-size: 14px;
  font-weight: 600;
  line-height: 16px;
}

.goods-publish-page :deep(.el-select .el-select-dropdown) {
  overflow: hidden !important;
}

.goods-section-nav {
  position: sticky;
  top: -10px;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 56px;
  margin: -10px -10px 12px -10px;
  padding: 0 16px;
  background: #fff;
  border-radius: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.goods-section-nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 56px;
  padding: 0 18px;
  border: none;
  background: transparent;
  color: #555;
  font-size: 14px;
  cursor: pointer;
}

.goods-section-nav-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-right: 8px;
  border: 1px solid #c9cdd4;
  border-radius: 50%;
  color: #85878a;
  font-size: 12px;
  line-height: 18px;
}

.goods-section-nav-item.active {
  color: var(--el-color-primary);
  font-weight: 600;
}

.goods-section-nav-item.active .goods-section-nav-index {
  border-color: var(--el-color-primary);
  background: var(--el-color-primary);
  color: #fff;
}

.goods-section-nav-item.active::after {
  content: "";
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 0;
  height: 2px;
  background: var(--el-color-primary);
}

.goods-section-nav-item:hover {
  color: var(--el-color-primary);
}

.goods-section-nav-item:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -3px;
  border-radius: 4px;
}

.goods-section {
  scroll-margin-top: 68px;
  margin-bottom: 12px;
  padding-left: 0 !important;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.goods-section-hd {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.goods-section-index {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 24px;
  flex-shrink: 0;
}

.goods-section-hd-text h3 {
  margin: 0;
  color: #252931;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.goods-section-hd-text p {
  margin: 2px 0 0;
  color: #606266;
  font-size: 12px;
  line-height: 18px;
}

.goods-section-bd {
  padding: 20px 24px 24px;
}

.footer {
  display: flex;
  justify-content: center;
}

.footer-btns {
  display: flex;
  gap: 12px;
  justify-content: center;
}
</style>
