<template>
  <div class="msg-list">
    <UserCenterLayout
      :tabs="status"
      :active-tab="activeStatusIndex"
      @tab-change="statusChange"
    >
      <template #extra>
        <el-button
          v-if="params.status === 'UN_READY' && unreadRecords.length"
          size="small"
          :loading="batchReading"
          @click="markPageAllRead"
        >
          本页全部已读
        </el-button>
      </template>

      <el-skeleton v-if="loading" :rows="5" animated class="msg-skeleton" />
      <el-empty v-else-if="queryFailed" description="加载消息失败，请重试">
        <el-button type="primary" size="small" @click="getList">重新加载</el-button>
      </el-empty>
      <empty v-else-if="!records.length" />
      <div v-else class="msg-table" :class="{ 'is-recycle': params.status === 'ALREADY_REMOVE' }">
        <div class="msg-head">
          <span>消息标题</span>
          <span>消息内容</span>
          <span>发送时间</span>
          <span v-if="params.status !== 'ALREADY_REMOVE'">操作</span>
        </div>

        <div
          v-for="row in records"
          :key="row.id"
          class="msg-row"
          :class="{ unread: row.status === 'UN_READY' }"
        >
          <button type="button" class="msg-title" @click="openDetail(row)">
            <i v-if="row.status === 'UN_READY'" class="unread-dot" aria-hidden="true"></i>
            <span>{{ row.title }}</span>
          </button>
          <button type="button" class="msg-content" @click="openDetail(row)">
            {{ row.content }}
          </button>
          <div class="msg-time">{{ row.createTime }}</div>
          <div v-if="params.status !== 'ALREADY_REMOVE'" class="msg-ops">
            <button type="button" class="text-link is-primary" @click="openDetail(row)">查看</button>
            <button
              v-if="row.status === 'UN_READY'"
              type="button"
              class="text-link"
              :disabled="readingId === row.id"
              @click="setRead(row.id)"
            >
              已读
            </button>
            <button type="button" class="text-link" @click="removeMessage(row.id)">删除</button>
          </div>
        </div>
      </div>

      <div v-if="messageData.total" class="msg-pagination">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="messageData.total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { memberMsgList, readMemberMsg, delMemberMsg } from "@/api/member.js";
import { useAppStore } from "@/stores/app";
import { refreshUnreadMessage } from "@/utils/unreadMessage";

defineOptions({ name: "MsgList" });

const router = useRouter();
const appStore = useAppStore();

const messageData = ref({});
const status = ref(["未读", "已读", "回收站"]);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  status: "UN_READY",
});
const loading = ref(false);
const queryFailed = ref(false);
const readingId = ref("");
const batchReading = ref(false);
let listRequestVersion = 0;

const records = computed(() => messageData.value.records || []);
const unreadRecords = computed(() => records.value.filter((item) => item.status === "UN_READY"));

const activeStatusIndex = computed(() => {
  const map = ["UN_READY", "ALREADY_READY", "ALREADY_REMOVE"];
  const index = map.indexOf(params.status);
  return index > -1 ? index : 0;
});

/**
 * 切换消息状态页签（未读 / 已读 / 回收站）
 * @param {number} index 页签下标
 */
function statusChange(index) {
  if (index === 0) params.status = "UN_READY";
  if (index === 1) params.status = "ALREADY_READY";
  if (index === 2) params.status = "ALREADY_REMOVE";
  params.pageNumber = 1;
  getList();
}

/**
 * 翻页回调
 * @param {number} v 目标页码
 */
function changePage(v) {
  params.pageNumber = v;
  getList();
}

/**
 * 修改每页条数回调
 * @param {number} v 每页条数
 */
function changePageSize(v) {
  params.pageNumber = 1;
  params.pageSize = v;
  getList();
}

/**
 * 跳转至站内消息详情页并写入会话缓存以便首屏秒开
 * @param {object} row 消息行数据
 */
function openDetail(row) {
  sessionStorage.setItem("buyer-member-message", JSON.stringify(row));
  router.push({ name: "MsgDetail", query: { id: row.id } });
}

/**
 * 拉取当前状态下的站内消息分页列表，使用请求版本号屏蔽过期响应
 */
function getList() {
  const version = ++listRequestVersion;
  loading.value = true;
  queryFailed.value = false;
  memberMsgList({ ...params })
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success) {
        messageData.value = res.result || {};
        if (params.status === "UN_READY") {
          appStore.setUnreadMsg(Number(res.result?.total) || 0);
        }
      }
    })
    .catch(() => {
      if (version !== listRequestVersion) return;
      queryFailed.value = true;
      messageData.value = {};
    })
    .finally(() => {
      if (version === listRequestVersion) {
        loading.value = false;
      }
    });
}

/**
 * 当删除或已读移除当前页最后一条记录时，自动回退到上一页避免空页
 * @param {number} removedCount 本次移除条数
 */
function adjustPageAfterRemoval(removedCount) {
  if (records.value.length <= removedCount && params.pageNumber > 1) {
    params.pageNumber -= 1;
  }
}

/**
 * 将单条消息标记为已读
 * @param {string} id 消息 ID
 */
function setRead(id) {
  if (readingId.value || batchReading.value) return;
  readingId.value = id;
  readMemberMsg(id)
    .then((res) => {
      if (res.success) {
        adjustPageAfterRemoval(1);
        getList();
      }
    })
    .finally(() => {
      readingId.value = "";
    });
}

/**
 * 将当前页所有未读消息批量标记为已读并同步未读角标
 */
function markPageAllRead() {
  if (batchReading.value || !unreadRecords.value.length) return;
  const targetIds = unreadRecords.value.map((item) => item.id).filter(Boolean);
  if (!targetIds.length) return;
  batchReading.value = true;
  Promise.allSettled(targetIds.map((id) => readMemberMsg(id)))
    .then((results) => {
      const successCount = results.filter(
        (item) => item.status === "fulfilled" && item.value && item.value.success
      ).length;
      if (successCount > 0) {
        Message.success(`已将 ${successCount} 条消息标为已读`);
        adjustPageAfterRemoval(successCount);
        getList();
        refreshUnreadMessage();
      } else {
        Message.error("标记已读失败，请重试");
      }
    })
    .finally(() => {
      batchReading.value = false;
    });
}

/**
 * 删除单条消息至回收站
 * @param {string} id 消息 ID
 */
function removeMessage(id) {
  Modal.confirm({
    title: "删除消息",
    content: "确定要将这条消息放入回收站吗？",
    loading: true,
    onOk: () =>
      delMemberMsg(id).then((res) => {
        if (res.success) {
          Message.success("消息已放入回收站");
          adjustPageAfterRemoval(1);
          getList();
          if (params.status === "UN_READY") {
            refreshUnreadMessage();
          }
        }
      }),
  });
}

onMounted(() => {
  getList();
});
</script>

<style lang="scss" scoped>
.msg-skeleton {
  padding-top: 16px;
}

.msg-table {
  --msg-cols: minmax(148px, 1.05fr) minmax(0, 2.25fr) 156px 152px;
  padding-top: 14px;
}

.msg-table.is-recycle {
  --msg-cols: minmax(148px, 1.05fr) minmax(0, 2.25fr) 156px;
}

.msg-head,
.msg-row {
  display: grid;
  grid-template-columns: var(--msg-cols);
  column-gap: 16px;
  align-items: start;
}

.msg-head {
  padding: 10px 14px;
  margin-bottom: 4px;
  border-radius: 8px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;

  span:last-child {
    text-align: center;
  }
}

.msg-table.is-recycle .msg-head span:last-child {
  text-align: left;
}

.msg-row {
  padding: 14px;
  border-bottom: 1px solid #f0f2f5;
  border-radius: 8px;
  font-size: 13px;
  line-height: 21px;
  transition: background-color 0.16s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #fafbfc;
  }
}

.msg-title {
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  text-align: left;
  color: #14171f;
  cursor: pointer;

  &:hover span {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color 0.16s ease;
  }
}

.unread .msg-title {
  font-weight: 600;
}

.unread-dot {
  width: 6px;
  height: 6px;
  margin-right: 8px;
  border-radius: 50%;
  background: $theme_color;
  flex-shrink: 0;
}

.msg-content {
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  color: #5a606c;
  cursor: pointer;
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 21px;
  transition: color 0.16s ease;

  &:hover {
    color: #14171f;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.msg-time {
  color: #8c929f;
  font-size: 12px;
  line-height: 21px;
  font-variant-numeric: tabular-nums;
}

.msg-ops {
  display: flex;
  justify-content: center;
  gap: 14px;
}

.text-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-family: inherit;
  font-size: 13px;
  line-height: 21px;
  cursor: pointer;
  transition: color 0.16s ease;

  &.is-primary {
    color: #14171f;
    font-weight: 500;
  }

  &:hover:not(:disabled) {
    color: $theme_color;
  }

  &:disabled {
    cursor: default;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.msg-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .msg-row,
  .msg-title span,
  .msg-content,
  .text-link {
    transition: none;
  }
}
</style>
