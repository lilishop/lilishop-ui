<template>
  <div class="complain-detail">
    <UserCenterLayout>
      <div class="detail-top">
        <button type="button" class="back-link" @click="router.push('/home/ComplainList')">
          ‹ 返回我的投诉
        </button>
      </div>

      <el-skeleton v-if="loading && !loaded" :rows="6" animated class="detail-skeleton" />

      <div v-else-if="loadError" class="state-box">
        <p class="state-text">投诉详情加载失败，请稍后重试</p>
        <el-button type="primary" size="small" @click="getDetail">重新加载</el-button>
      </div>

      <template v-else>
        <div class="detail-head">
          <span class="status-title" :class="statusToneClass">{{ statusText || "处理中" }}</span>
          <span class="create-time">创建时间：{{ detail.createTime || "-" }}</span>
        </div>

        <section class="panel">
          <h2 class="panel-title">我的申诉信息</h2>
          <div class="info-row">
            <span class="info-label">关联售后单</span>
            <span class="info-value">{{ detail.afterSaleSn || "历史订单投诉" }}</span>
          </div>
          <div class="info-row" v-if="detail.afterSaleSn">
            <span class="info-label">发起时售后状态</span>
            <span class="info-value">{{ detail.afterSaleStatus === "REFUSE" ? "商家拒绝售后" : "商家终止售后" }}</span>
          </div>
          <div class="info-row" v-if="detail.afterSaleSn">
            <span class="info-label">发起时商家意见</span>
            <span class="info-value">{{ detail.afterSaleRemark || "暂无" }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">投诉商品</span>
            <div class="info-value">
              <button
                v-if="detail.goodsId"
                type="button"
                class="goods-info"
                @click="goGoodsDetail(detail.skuId, detail.goodsId)"
              >
                <img :src="detail.goodsImage" width="56" height="56" loading="lazy" decoding="async" alt="" />
                <span class="goods-name">{{ detail.goodsName }}</span>
              </button>
              <span v-else class="empty-text">暂无</span>
            </div>
          </div>
          <div class="info-row">
            <span class="info-label">投诉主题</span>
            <span class="info-value">{{ detail.complainTopic || "暂无" }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">投诉内容</span>
            <span class="info-value">{{ detail.content || "暂无" }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">补充凭证</span>
            <div class="info-value">
              <div v-if="images.length" class="img-list">
                <button
                  type="button"
                  v-for="(img, index) in images"
                  :key="index"
                  class="demo-upload-list"
                  aria-label="预览投诉凭证图片"
                  @click="handleView(img)"
                >
                  <img :src="img" width="88" height="88" loading="lazy" decoding="async" alt="" />
                  <span class="demo-upload-list-cover" aria-hidden="true">
                    <el-icon><View /></el-icon>
                  </span>
                </button>
              </div>
              <span v-else class="empty-text">暂无</span>
            </div>
          </div>
        </section>

        <section class="panel">
          <h2 class="panel-title">商家申诉信息</h2>
          <div class="info-row">
            <span class="info-label">申诉时间</span>
            <span class="info-value">{{ detail.appealTime || "暂无" }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">申诉内容</span>
            <span class="info-value">{{ detail.appealContent || "暂无" }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">申诉凭证</span>
            <div class="info-value">
              <div v-if="appealImages.length" class="img-list">
                <button
                  type="button"
                  v-for="(img, index) in appealImages"
                  :key="index"
                  class="demo-upload-list"
                  aria-label="预览商家申诉凭证图片"
                  @click="handleView(img)"
                >
                  <img :src="img" width="88" height="88" loading="lazy" decoding="async" alt="" />
                  <span class="demo-upload-list-cover" aria-hidden="true">
                    <el-icon><View /></el-icon>
                  </span>
                </button>
              </div>
              <span v-else class="empty-text">暂无</span>
            </div>
          </div>
        </section>

        <section class="panel">
          <h2 class="panel-title">平台仲裁</h2>
          <div class="info-row">
            <span class="info-label">仲裁意见</span>
            <span class="info-value">{{ detail.arbitrationResult || "暂无" }}</span>
          </div>
        </section>

        <section class="panel">
          <h2 class="panel-title">对话详情</h2>
          <div v-if="communications.length" class="chat-list">
            <div
              v-for="(item, i) in communications"
              :key="i"
              class="chat-item"
              :class="{
                'is-buyer': item.owner === 'BUYER',
                'is-platform': item.owner === 'PLATFORM',
              }"
            >
              <div class="chat-meta">{{ ownerName(item.owner) }} · {{ item.createTime }}</div>
              <div class="chat-bubble">{{ item.content }}</div>
            </div>
          </div>
          <div v-else class="empty-text chat-empty">暂无对话</div>

          <div v-if="canReply" class="reply-box">
            <el-input
              v-model="params.content"
              type="textarea"
              :rows="3"
              maxlength="200"
              show-word-limit
              aria-label="回复内容"
              placeholder="请输入回复内容"
            />
            <div class="reply-actions">
              <el-button
                type="primary"
                size="small"
                :loading="submitLoading"
                @click="handleSubmit"
              >
                发送回复
              </el-button>
            </div>
          </div>
        </section>
      </template>

      <el-dialog title="图片预览" v-model="visible" width="640px" align-center>
        <img :src="previewImage" alt="投诉凭证预览" loading="lazy" decoding="async" v-if="visible" style="width: 100%; display: block; border-radius: 6px" />
      </el-dialog>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { catchHandledRequestError } from "@/utils/requestError";
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { View } from "@element-plus/icons-vue";
import { getComplainDetail } from "@/api/member.js";
import { communication } from "@/api/order";

defineOptions({ name: "ComplainDetail" });

const route = useRoute();
const router = useRouter();

const detail = ref({});
const loading = ref(false);
const loaded = ref(false);
const loadError = ref(false);
const visible = ref(false);
const previewImage = ref("");
const submitLoading = ref(false);

const statusLabel = {
  NO_APPLY: "未申请",
  APPLYING: "申请中",
  COMMUNICATION: "对话中",
  WAIT_ARBITRATION: "待仲裁",
  COMPLETE: "已完成",
  EXPIRED: "已失效",
  CANCEL: "已取消",
  NEW: "待审核",
};

const params = reactive({
  content: "",
  complainId: "",
});

const statusText = computed(
  () => statusLabel[detail.value.complainStatus] || detail.value.complainStatus || ""
);

const statusToneClass = computed(() => {
  const s = detail.value.complainStatus;
  if (s === "COMPLETE") return "is-done";
  if (s === "CANCEL" || s === "EXPIRED" || s === "NO_APPLY") return "is-muted";
  return "is-active";
});

/** 终态投诉单（已完成、已取消、已失效）不再显示对话回复框 */
const canReply = computed(() => {
  const s = detail.value.complainStatus;
  return Boolean(s) && !["COMPLETE", "CANCEL", "EXPIRED"].includes(s);
});

const images = computed(() =>
  detail.value.images ? detail.value.images.split(",").filter(Boolean) : []
);
const appealImages = computed(() =>
  detail.value.appealImages ? detail.value.appealImages.split(",").filter(Boolean) : []
);
const communications = computed(() =>
  Array.isArray(detail.value.orderComplaintCommunications)
    ? detail.value.orderComplaintCommunications
    : []
);

/** 返回对话发送方中文名称 */
function ownerName(owner) {
  return owner === "PLATFORM" ? "平台" : owner === "BUYER" ? "买家" : "卖家";
}

/** 拉取投诉详情 */
function getDetail() {
  loading.value = true;
  loadError.value = false;
  getComplainDetail(route.query.id)
    .then((res) => {
      if (res && res.success && res.result) {
        detail.value = res.result;
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      loadError.value = true;
    })
    .finally(() => {
      loading.value = false;
      loaded.value = true;
    });
}

/** 在新标签页安全打开商品详情 */
function goGoodsDetail(skuId, goodsId) {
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

/** 提交投诉对话回复 */
function handleSubmit() {
  const trimmed = String(params.content || "").trim();
  if (!trimmed) {
    Message.warning("请填写对话内容");
    return;
  }
  if (submitLoading.value) return;
  submitLoading.value = true;
  params.complainId = route.query.id;
  communication({ complainId: route.query.id, content: trimmed })
    .then((res) => {
      if (res.success) {
        Message.success("发送成功");
        params.content = "";
        getDetail();
      }
    })
    .catch(catchHandledRequestError)
    .finally(() => {
      submitLoading.value = false;
    });
}

onMounted(() => {
  getDetail();
});
</script>

<style lang="scss" scoped>
.detail-top {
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

.detail-skeleton {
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

.detail-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fafbfc;
}

.status-title {
  font-size: 18px;
  font-weight: 600;

  &.is-active {
    color: $theme_color;
  }

  &.is-done {
    color: #15803d;
  }

  &.is-muted {
    color: #6b7280;
  }
}

.create-time {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.panel {
  margin-top: 16px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fff;
  padding: 16px 20px;
}

.panel-title {
  margin: 0;
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f3f5;
}

.info-row {
  display: flex;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f6f8;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

.info-label {
  width: 112px;
  flex-shrink: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 22px;
}

.info-value {
  flex: 1;
  min-width: 0;
  color: #14171f;
  font-size: 13px;
  line-height: 22px;
  word-break: break-word;
}

.empty-text {
  color: #9ca3af;
}

.goods-info {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;

  img {
    width: 56px;
    height: 56px;
    border-radius: 6px;
    object-fit: cover;
    border: 1px solid #f0f0f0;
    flex-shrink: 0;
  }

  &:hover .goods-name {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 4px;
  }
}

.img-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-upload-list {
  position: relative;
  width: 88px;
  height: 88px;
  padding: 0;
  border: 1px solid #eceef2;
  border-radius: 6px;
  overflow: hidden;
  background: #f5f6f8;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.demo-upload-list-cover {
  display: none;
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
  background: rgba(20, 23, 31, 0.5);
  color: #fff;
  font-size: 20px;
}

.demo-upload-list:hover .demo-upload-list-cover,
.demo-upload-list:focus-visible .demo-upload-list-cover {
  display: flex;
}

.chat-list {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-empty {
  margin-top: 12px;
  font-size: 13px;
}

.chat-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

  &.is-buyer {
    align-items: flex-end;

    .chat-bubble {
      background: color-mix(in srgb, #{$theme_color} 7%, #fff);
      border-color: color-mix(in srgb, #{$theme_color} 22%, #fff);
    }
  }

  &.is-platform .chat-bubble {
    background: #f5f7fa;
  }
}

.chat-meta {
  color: #8c929f;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.chat-bubble {
  max-width: 78%;
  padding: 10px 14px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fafbfc;
  color: #14171f;
  font-size: 13px;
  line-height: 20px;
  white-space: pre-wrap;
  word-break: break-word;
}

.reply-box {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid #f1f3f5;
}

.reply-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
