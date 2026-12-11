<template>
  <div class="msg-detail-page">
    <header class="page-head">
      <button type="button" class="back-link" @click="goBack">‹ 返回我的消息</button>
      <template v-if="detail.id">
        <div class="title-row">
          <h1 class="page-title">{{ detail.title || "站内消息" }}</h1>
          <span v-if="detailStatusText" class="status-text" :class="detailStatusClass">
            {{ detailStatusText }}
          </span>
        </div>
        <p class="page-meta">发送时间 {{ detail.createTime }}</p>
      </template>
      <h1 v-else class="page-title">消息详情</h1>
    </header>

    <el-skeleton v-if="!loaded && !detail.id" :rows="4" animated />

    <template v-else-if="detail.id">
      <article class="msg-body">
        {{ detail.content || "暂无内容" }}
      </article>

      <div class="msg-detail-actions">
        <el-button
          v-if="detail.businessType === 'GOODS_ARRIVAL' && detail.businessId && detail.messageId"
          type="primary"
          size="small"
          @click="router.push({ name: 'GoodsDetail', query: { skuId: detail.businessId, goodsId: detail.messageId } })"
        >
          查看到货商品
        </el-button>
        <el-button size="small" @click="goBack">返回列表</el-button>
        <button
          v-if="detail.status !== 'ALREADY_REMOVE'"
          type="button"
          class="delete-link"
          @click="removeMessage"
        >
          删除消息
        </button>
      </div>
    </template>

    <div v-else class="empty-wrap">
      <empty _Title="消息不存在或已失效" />
      <div class="empty-action">
        <el-button size="small" @click="goBack">返回消息列表</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { delMemberMsg, getMemberMessage, readMemberMsg } from "@/api/member.js";
import { refreshUnreadMessage } from "@/utils/unreadMessage";

defineOptions({ name: "MsgDetail" });

const route = useRoute();
const router = useRouter();

const CACHE_KEY = "buyer-member-message";

const detail = ref({});
const loaded = ref(false);

const detailStatusText = computed(() => {
  if (detail.value.status === "ALREADY_READY") return "已读";
  if (detail.value.status === "ALREADY_REMOVE") return "已删除";
  if (detail.value.status === "UN_READY") return "未读";
  return "";
});

const detailStatusClass = computed(() => {
  if (detail.value.status === "UN_READY") return "is-unread";
  return "is-muted";
});

/**
 * 加载消息详情（先尝试会话缓存秒开，再以服务端最新数据覆盖并触发自动已读）
 */
function loadDetail() {
  const id = route.query.id;
  if (!id) {
    loaded.value = true;
    return;
  }
  const cached = readCache(id);
  if (cached) detail.value = cached;
  getMemberMessage(id)
    .then((res) => {
      if (res && res.success && res.result && res.result.id) {
        detail.value = res.result;
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(res.result));
      }
    })
    .catch((err) => {
      console.warn("获取消息详情失败", err);
    })
    .finally(() => {
      loaded.value = true;
      markRead();
    });
}

/**
 * 读取从消息列表跳转前缓存的当前消息
 * @param {string} id 消息 ID
 * @returns {object|null} 缓存的消息对象
 */
function readCache(id) {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const message = JSON.parse(raw);
    return message && String(message.id) === String(id) ? message : null;
  } catch {
    return null;
  }
}

/**
 * 自动将未读消息标记为已读并刷新全局未读角标
 */
function markRead() {
  if (!detail.value.id || detail.value.status !== "UN_READY") return;
  readMemberMsg(detail.value.id)
    .then((res) => {
      if (res && res.success) {
        detail.value.status = "ALREADY_READY";
        refreshUnreadMessage();
      }
    })
    .catch(() => {
      // 标记已读为尽力而为操作，失败不阻塞正文阅读
    });
}

/**
 * 返回我的消息列表页
 */
function goBack() {
  router.push({ name: "MsgList" });
}

/**
 * 将当前消息移入回收站并返回列表
 */
function removeMessage() {
  Modal.confirm({
    title: "删除消息",
    content: "确定要将这条消息放入回收站吗？",
    loading: true,
    onOk: () =>
      delMemberMsg(detail.value.id).then((res) => {
        if (res.success) {
          Message.success("消息已放入回收站");
          refreshUnreadMessage();
          goBack();
        }
      }),
  });
}

onMounted(() => {
  loadDetail();
});
</script>

<style lang="scss" scoped>
.msg-detail-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-head {
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.back-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.title-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-top: 8px;
}

.page-title {
  margin: 8px 0 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.title-row .page-title {
  margin-top: 0;
}

.status-text {
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 500;

  &.is-unread {
    color: $theme_color;
  }

  &.is-muted {
    color: #8c929f;
  }
}

.page-meta {
  margin: 6px 0 0;
  color: #8c929f;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.msg-body {
  padding: 22px 24px;
  border-radius: 10px;
  background: #f7f8fa;
  color: #1f2430;
  font-size: 14px;
  line-height: 1.85;
  white-space: pre-wrap;
  word-break: break-word;
}

.msg-detail-actions {
  display: flex;
  align-items: center;
  gap: 12px;

  .el-button {
    margin: 0;
  }
}

.delete-link {
  margin-left: auto;
  border: none;
  background: transparent;
  padding: 4px 2px;
  color: #6b7280;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.empty-action {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

@media (prefers-reduced-motion: reduce) {
  .back-link,
  .delete-link {
    transition: none;
  }
}
</style>
