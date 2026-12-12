<template>
  <div class="add-eval">
    <UserCenterLayout>
      <div class="page-top">
        <button type="button" class="back-link" @click="router.back()">‹ 返回我的订单</button>
      </div>

      <el-skeleton v-if="pageLoading" :rows="6" animated class="page-skeleton" />

      <div v-else-if="loadError" class="state-box">
        <p class="state-text">订单商品加载失败，请稍后重试</p>
        <el-button type="primary" size="small" @click="getOrderDetail">重新加载</el-button>
      </div>

      <template v-else>
        <div class="meta-bar">
          <span>订单号：<strong>{{ route.query.sn }}</strong></span>
          <span v-if="order.order?.paymentTime">支付时间：{{ order.order.paymentTime }}</span>
        </div>

        <!-- 物流服务评分 -->
        <div class="delivery-rate">
          <div class="rate-title">店铺服务评分</div>
          <div class="rate-list">
            <span class="rate-item">
              <span class="rate-label">物流评价</span>
              <el-rate v-model="form.deliveryScore" :colors="rateThemeColors" class="theme-rate" />
            </span>
            <span class="rate-item">
              <span class="rate-label">服务评价</span>
              <el-rate v-model="form.serviceScore" :colors="rateThemeColors" class="theme-rate" />
            </span>
            <span class="rate-item">
              <span class="rate-label">描述相符</span>
              <el-rate v-model="form.descriptionScore" :colors="rateThemeColors" class="theme-rate" />
            </span>
          </div>
        </div>

        <!-- 商品评价卡片 -->
        <div class="goods-eval">
          <div class="goods-con">
            <button type="button" class="goods-link-btn" @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)">
              <img :src="orderGoods.image" width="100" height="100" loading="lazy" decoding="async" alt="" />
              <span class="goods-link-name">{{ orderGoods.goodsName }}</span>
            </button>
            <p class="goods-price-text">{{ $filters.unitPrice(orderGoods.goodsPrice, "¥") }}</p>
          </div>

          <div class="eval-con">
            <div class="goods-grade-row">
              <span class="goods-grade-label">商品评价</span>
              <el-radio-group v-model="orderGoods.grade">
                <el-radio-button value="GOOD">好评</el-radio-button>
                <el-radio-button value="MODERATE">中评</el-radio-button>
                <el-radio-button value="WORSE">差评</el-radio-button>
              </el-radio-group>
            </div>

            <el-input
              type="textarea"
              maxlength="500"
              show-word-limit
              :rows="4"
              aria-label="商品评价内容"
              placeholder="分享您的使用感受，帮助更多买家做参考"
              v-model="orderGoods.content"
            />

            <div class="upload-section">
              <div class="upload-row">
                <div class="demo-upload-list" v-for="(img, index) in orderGoods.uploadList" :key="index">
                  <img :src="img" width="64" height="64" loading="lazy" decoding="async" alt="" />
                  <div class="demo-upload-list-cover">
                    <button type="button" class="upload-action-btn" aria-label="预览评价图片" @click="handleView(img)">
                      <el-icon aria-hidden="true"><View /></el-icon>
                    </button>
                    <button type="button" class="upload-action-btn" aria-label="删除评价图片" @click="handleRemove(index)">
                      <el-icon aria-hidden="true"><Delete /></el-icon>
                    </button>
                  </div>
                </div>
                <el-upload
                  v-if="orderGoods.uploadList.length < MAX_IMAGES"
                  class="upload-trigger"
                  :show-file-list="false"
                  :on-success="handleSuccess"
                  :before-upload="handleBeforeUpload"
                  accept=".jpg,.jpeg,.png"
                  :action="action"
                  :headers="accessToken"
                >
                  <button type="button" class="icon-upload" aria-label="上传评价图片">
                    <el-icon :size="20" aria-hidden="true"><Camera /></el-icon>
                  </button>
                </el-upload>
              </div>
              <div class="describe">上传评价图片，最多 {{ MAX_IMAGES }} 张（支持 jpg / png）</div>
            </div>

            <div class="submit-row">
              <el-button type="primary" :loading="loading" @click="save">发表评价</el-button>
            </div>
          </div>
        </div>
      </template>

      <el-dialog title="图片预览" v-model="visible" width="640px" align-center>
        <img :src="previewImage" alt="评价图片预览" loading="lazy" decoding="async" v-if="visible" style="width: 100%; display: block; border-radius: 6px" />
      </el-dialog>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Notice } from "@/utils/message";
import { Camera, Delete, View } from "@element-plus/icons-vue";
import { orderDetail } from "@/api/order.js";
import { addEvaluation } from "@/api/member.js";
import { buyerUrl } from "@/plugins/request.js";
import storage from "@/plugins/storage";

defineOptions({ name: "AddEval" });

const MAX_IMAGES = 9;

const route = useRoute();
const router = useRouter();

const pageLoading = ref(false);
const loadError = ref(false);
const order = ref({});
const orderGoods = ref({ grade: "GOOD", content: "", uploadList: [] });
const form = reactive({
  deliveryScore: 5,
  serviceScore: 5,
  descriptionScore: 5,
});
const visible = ref(false);
const action = buyerUrl + "/buyer/common/upload/file";
const accessToken = reactive({});
const previewImage = ref("");
const loading = ref(false);
// el-rate SVG 通过 colors 写入 fill-color，跟随平台主题色
const rateThemeColors = ["var(--theme-color)", "var(--theme-color)", "var(--theme-color)"];

/** 拉取待评价订单商品信息 */
function getOrderDetail() {
  pageLoading.value = true;
  loadError.value = false;
  orderDetail(route.query.sn)
    .then((res) => {
      const idx = Number(route.query.index) || 0;
      const item = res?.result?.orderItems?.[idx];
      if (res && res.success && item) {
        order.value = res.result;
        orderGoods.value = {
          ...item,
          grade: "GOOD",
          content: "",
          uploadList: [],
        };
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      loadError.value = true;
    })
    .finally(() => {
      pageLoading.value = false;
    });
}

/** 校验并提交商品评价 */
function save() {
  if (loading.value) return;
  if (!form.serviceScore || !form.deliveryScore) {
    Message.warning("请为物流和服务打分");
    return;
  }
  if (!form.descriptionScore) {
    Message.warning("请为描述相符打分");
    return;
  }
  if (!orderGoods.value.content || !String(orderGoods.value.content).trim()) {
    Message.warning("评论内容不能为空");
    return;
  }

  loading.value = true;
  const goods = orderGoods.value;
  const params = {
    goodsId: goods.goodsId,
    orderItemSn: goods.sn,
    skuId: goods.skuId,
    descriptionScore: form.descriptionScore,
    serviceScore: form.serviceScore,
    deliveryScore: form.deliveryScore,
    grade: goods.grade,
    content: goods.content.trim(),
    images: goods.uploadList.length ? goods.uploadList.join(",") : "",
  };
  addEvaluation(params)
    .then((res) => {
      if (res.success) {
        Message.success("评价成功");
        router.push("/home/CommentList");
      } else {
        Message.error(res.message || "评价失败，请稍后重试");
      }
    })
    .catch((err) => {
      Message.error(err?.message || "评价失败，请稍后重试");
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 在新标签页安全打开商品详情 */
function goGoodsDetail(skuId, goodsId) {
  if (!skuId && !goodsId) return;
  const routerUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routerUrl.href, "_blank", "noopener,noreferrer");
}

/** 预览评价图片大图 */
function handleView(name) {
  previewImage.value = name;
  visible.value = true;
}

/** 移除评价图片 */
function handleRemove(index) {
  orderGoods.value.uploadList.splice(index, 1);
}

/** 上传成功回调 */
function handleSuccess(res) {
  if (res && res.success && res.result) {
    if (orderGoods.value.uploadList.length < MAX_IMAGES) {
      orderGoods.value.uploadList.push(res.result);
    }
  } else {
    Message.error(res?.message || "图片上传失败，请重试");
  }
}

/** 上传前校验数量上限 */
function handleBeforeUpload() {
  const check = orderGoods.value.uploadList.length < MAX_IMAGES;
  if (!check) {
    Notice.warning({
      title: `最多可以上传 ${MAX_IMAGES} 张图片`,
    });
    return false;
  }
  return true;
}

onMounted(() => {
  window.scrollTo(0, 0);
  accessToken.accessToken = storage.getItem("accessToken");
  getOrderDetail();
});
</script>

<style lang="scss" scoped>
.page-top {
  margin-bottom: 12px;
}

.back-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.page-skeleton {
  padding: 12px 0;
}

.state-box {
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.state-text {
  margin: 0;
  color: #5a606c;
  font-size: 14px;
}

.meta-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding: 12px 16px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fafbfc;
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;

  strong {
    color: #14171f;
    font-weight: 500;
  }
}

.delivery-rate {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin-top: 16px;
  padding: 14px 18px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;
}

.rate-title {
  color: #14171f;
  font-size: 14px;
  font-weight: 600;
}

.rate-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.rate-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.rate-label {
  color: #5a606c;
  font-size: 13px;
}

.rate-list :deep(.theme-rate.el-rate) {
  --el-rate-fill-color: #{$theme_color};
  --el-rate-disabled-fill-color: #{$theme_color};
}

:deep(.theme-rate .el-rate__icon.is-active) {
  color: $theme_color !important;
}

.goods-eval {
  display: flex;
  margin-top: 16px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;

  .goods-con {
    width: 240px;
    flex-shrink: 0;
    padding: 24px 20px;
    border-right: 1px solid #f1f3f5;
    text-align: center;
    box-sizing: border-box;

    .goods-link-btn {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      border: none;
      background: transparent;
      padding: 4px;
      font: inherit;
      color: #14171f;
      cursor: pointer;
      border-radius: 4px;

      img {
        width: 100px;
        height: 100px;
        border-radius: 6px;
        object-fit: cover;
        display: block;
        border: 1px solid #f0f0f0;
      }

      .goods-link-name {
        font-size: 13px;
        line-height: 20px;
        word-break: break-word;
      }

      &:hover .goods-link-name {
        color: $theme_color;
      }

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }
    }

    .goods-price-text {
      margin: 8px 0 0;
      color: $theme_color;
      font-size: 15px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }

  .eval-con {
    flex: 1;
    min-width: 0;
    padding: 24px;
    box-sizing: border-box;
  }
}

.goods-grade-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.goods-grade-label {
  flex-shrink: 0;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
}

.upload-section {
  margin-top: 16px;
}

.upload-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.describe {
  margin-top: 8px;
  color: #8c929f;
  font-size: 12px;
}

.demo-upload-list {
  display: block;
  width: 64px;
  height: 64px;
  border: 1px solid #eceef2;
  border-radius: 6px;
  overflow: hidden;
  background: #f5f6f8;
  position: relative;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.demo-upload-list-cover {
  display: none;
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: rgba(20, 23, 31, 0.58);
}

.demo-upload-list:hover .demo-upload-list-cover,
.demo-upload-list:focus-within .demo-upload-list-cover {
  display: flex;
}

.upload-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  padding: 2px;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  border-radius: 3px;

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 1px;
  }
}

.icon-upload {
  width: 64px;
  height: 64px;
  padding: 0;
  background: #fafbfc;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #d1d5db;
  border-radius: 6px;
  box-sizing: border-box;
  cursor: pointer;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.submit-row {
  margin-top: 20px;
}

@media (max-width: 720px) {
  .goods-eval {
    flex-direction: column;

    .goods-con {
      width: 100%;
      border-right: none;
      border-bottom: 1px solid #f1f3f5;
    }
  }
}
</style>
