<template>
  <div class="complain-apply">
    <UserCenterLayout>
      <div class="page-top">
        <button type="button" class="back-link" @click="router.back()">‹ 返回售后订单</button>
      </div>

      <el-skeleton v-if="pageLoading" :rows="5" animated class="page-skeleton" />

      <template v-else>
        <div class="meta-bar">
          <span>售后单号：<strong>{{ route.query.afterSaleSn || "-" }}</strong></span>
          <span v-if="order.orderSn">订单号：<strong>{{ order.orderSn }}</strong></span>
        </div>

        <div class="goods-eval">
          <div class="goods-con">
            <button
              type="button"
              class="goods-link-btn"
              @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)"
            >
              <img :src="orderGoods.goodsImage" width="100" height="100" loading="lazy" decoding="async" alt="" />
              <span class="goods-link-name">{{ orderGoods.goodsName }}</span>
            </button>
            <p class="goods-price-text">{{ $filters.unitPrice(order.applyRefundPrice, "¥") }}</p>
          </div>

          <div class="eval-con">
            <div class="eval-form">
              <div class="topic-row">
                <span class="topic-label">投诉主题</span>
                <el-select v-model="form.complainTopic" aria-label="投诉主题" class="topic-select" placeholder="请选择投诉主题">
                  <el-option v-for="item in reasonList" :value="item.reason" :label="item.reason" :key="item.id" />
                </el-select>
              </div>
              <el-input
                type="textarea"
                maxlength="255"
                show-word-limit
                :rows="4"
                aria-label="投诉内容"
                placeholder="请详细描述遇到的问题，便于平台核实处理"
                v-model="form.content"
              />
            </div>

            <div class="upload-section">
              <div class="upload-row">
                <div class="demo-upload-list" v-for="(img, index) in orderGoods.uploadList" :key="index">
                  <img :src="img" width="64" height="64" loading="lazy" decoding="async" alt="" />
                  <div class="demo-upload-list-cover">
                    <button type="button" class="upload-action-btn" aria-label="预览投诉凭证图片" @click="handleView(img)">
                      <el-icon aria-hidden="true"><View /></el-icon>
                    </button>
                    <button type="button" class="upload-action-btn" aria-label="删除投诉凭证图片" @click="handleRemove(index)">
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
                  <button type="button" class="icon-upload" aria-label="上传投诉凭证图片">
                    <el-icon :size="20" aria-hidden="true"><Camera /></el-icon>
                  </button>
                </el-upload>
              </div>
              <div class="describe">上传投诉凭证，最多 {{ MAX_IMAGES }} 张（支持 jpg / png）</div>
            </div>

            <div class="submit-bar">
              <el-button type="primary" :loading="loading" :disabled="!ready" @click="save">提交投诉</el-button>
            </div>
          </div>
        </div>
      </template>

      <el-dialog title="图片预览" v-model="visible" width="640px" align-center>
        <img :src="previewImage" alt="投诉凭证预览" loading="lazy" decoding="async" v-if="visible" style="width: 100%; display: block; border-radius: 6px" />
      </el-dialog>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Notice } from "@/utils/message";
import { Camera, Delete, View } from "@element-plus/icons-vue";
import { afterSaleReason, handleComplain, afterSaleDetail } from "@/api/member.js";
import { buyerUrl } from "@/plugins/request.js";
import storage from "@/plugins/storage";

defineOptions({ name: "Complain" });

const MAX_IMAGES = 5;

const route = useRoute();
const router = useRouter();

const pageLoading = ref(false);
const order = ref({});
const ready = ref(false);
const orderGoods = ref({ uploadList: [] });
const form = reactive({
  complainTopic: "",
  content: "",
});
const visible = ref(false);
const action = buyerUrl + "/buyer/common/upload/file";
const accessToken = reactive({});
const previewImage = ref("");
const loading = ref(false);
const reasonList = ref([]);

/** 从服务端加载售后快照，旧订单入口及不允许的售后状态不能提交。 */
async function getOrderDetail() {
  ready.value = false;
  if (!route.query.afterSaleSn) {
    Message.warning("请从售后详情发起投诉");
    return;
  }
  pageLoading.value = true;
  try {
    const res = await afterSaleDetail(route.query.afterSaleSn);
    if (res && res.success && res.result) {
      order.value = res.result;
      orderGoods.value = { ...res.result, uploadList: [] };
      ready.value = ["REFUSE", "SELLER_TERMINATION"].includes(res.result.serviceStatus);
      if (!ready.value) Message.warning("仅支持投诉商家拒绝或终止的售后单");
    }
    const reasonRes = await afterSaleReason("COMPLAIN");
    if (reasonRes && reasonRes.success) {
      reasonList.value = reasonRes.result || [];
      form.complainTopic = reasonList.value[0]?.reason || "";
    }
  } catch {
    Message.warning("售后详情加载失败，请刷新重试");
  } finally {
    pageLoading.value = false;
  }
}

/** 仅提交售后单号和投诉内容，成交及售后关联由服务端确定。 */
async function save() {
  if (!ready.value || loading.value) return;
  if (!form.complainTopic || !form.content.trim()) {
    Message.warning("请选择投诉主题并填写投诉内容");
    return;
  }
  loading.value = true;
  try {
    const res = await handleComplain({
      afterSaleSn: route.query.afterSaleSn,
      complainTopic: form.complainTopic,
      content: form.content.trim(),
      images: orderGoods.value.uploadList.join(","),
    });
    if (res.success) {
      Message.success("投诉申请已提交");
      router.push({ name: "ComplainDetail", query: { id: res.result.id } });
    }
  } finally {
    loading.value = false;
  }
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

/** 预览凭证大图 */
function handleView(name) {
  previewImage.value = name;
  visible.value = true;
}

/** 移除已上传图片 */
function handleRemove(index) {
  orderGoods.value.uploadList.splice(index, 1);
}

/** 上传成功回调，校验接口返回后写入列表 */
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
  accessToken.accessToken = storage.getItem("accessToken");
  getOrderDetail();
  window.scrollTo(0, 0);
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

.topic-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.topic-label {
  flex-shrink: 0;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
}

.topic-select {
  width: 240px;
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
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #d1d5db;
  border-radius: 6px;
  background: #fafbfc;
  color: #6b7280;
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.submit-bar {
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
