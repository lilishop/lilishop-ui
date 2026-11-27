<template>
  <div class="search">
    <el-card shadow="never">
      <div class="floor-tab-bar">
        <el-tabs v-model="params.pageType" class="floor-tabs" @tab-change="handleTabChange">
          <el-tab-pane
            v-for="typeItem in pageTypes"
            :key="typeItem.type"
            :name="typeItem.type"
            :label="typeItem.title"
          />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 个页面
        </span>
      </div>

      <ListActionBar>
        <el-button type="primary" tag="a" :href="addHref" target="_blank" class="add-page-btn">
          添加页面
        </el-button>
      </ListActionBar>

      <el-table
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="list"
        empty-text="暂无页面模板"
        style="width: 100%"
      >
        <el-table-column prop="name" label="页面名称" min-width="240" show-overflow-tooltip>
          <template #default="{ row }">
            <div v-if="row" class="page-name-cell">
              <span class="mgmt-cell-primary page-name-text">{{ row.name || "暂无模板昵称" }}</span>
              <el-tag
                v-if="params.pageType !== 'SPECIAL' && row.pageShow"
                size="small"
                effect="light"
                type="success"
              >
                当前生效
              </el-tag>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="创建时间" width="186" align="center">
          <template #default="{ row }">
            <span class="mgmt-tabular mgmt-cell-sub">{{ formatTime(row?.createTime) }}</span>
          </template>
        </el-table-column>

        <el-table-column label="修改时间" width="186" align="center">
          <template #default="{ row }">
            <span class="mgmt-tabular mgmt-cell-sub">{{ formatTime(row?.updateTime) }}</span>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-switch
              v-if="row"
              v-model="row.pageShow"
              inline-prompt
              active-text="开"
              inactive-text="关"
              :before-change="() => beforeRelease(row)"
            />
          </template>
        </el-table-column>

        <el-table-column label="操作" width="140" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                link
                type="primary"
                tag="a"
                :href="editHref(row)"
                target="_blank"
                class="mgmt-action-link action-anchor"
              >
                修改
              </el-button>
              <span class="mgmt-action-divider">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="confirmDel(row)">
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePageNum"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import * as API_Other from "@/api/other.js";
import { Message, Modal } from "@/utils/message";
import { unixToDate } from "@/utils/filters";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

const router = useRouter();

const loading = ref(false);
const pageTypes = ref([
  { type: "INDEX", title: "首页" },
  { type: "SPECIAL", title: "专题" },
]);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  pageType: "INDEX",
  pageClientType: "H5",
});
const total = ref(0);
const list = ref([]);

onMounted(() => {
  init();
});

function handleTabChange(val) {
  if (val == "ALERT" || val == "OPEN_SCREEN_ANIMATION") {
    router.push({
      path: "/floorList/main",
      query: { pagetype: val },
    });
    return;
  }
  params.pageNumber = 1;
  params.pageType = val;
  init();
}

function changePageNum(val) {
  params.pageNumber = val;
  init();
}

function beforeRelease(row) {
  if (row.pageShow) {
    Message.warning(
      total.value === 1
        ? "当前为唯一页面，无法关闭"
        : "请直接开启其他页面，当前页面会自动关闭"
    );
    return false;
  }
  return new Promise((resolve, reject) => {
    API_Other.releasePageHome(row.id)
      .then((res) => {
        if (res && res.success) {
          Message.success("发布成功");
          resolve(true);
          init();
        } else {
          reject(new Error("release failed"));
        }
      })
      .catch(() => {
        reject(new Error("release failed"));
      });
  });
}

function formatTime(time) {
  if (!time) return "—";
  if (typeof time === "string" && time.includes("-")) {
    return time;
  }
  const ts = new Date(time).getTime();
  if (Number.isNaN(ts)) return time;
  return unixToDate(ts / 1000);
}

function init() {
  loading.value = true;
  API_Other.getHomeList(params)
    .then((res) => {
      if (!res || !res.result) return;
      const records = res.result.records || [];
      records.forEach((item) => {
        item.pageShow = item.pageShow == "OPEN";
      });
      list.value = records;
      total.value = res.result.total || 0;
    })
    .finally(() => {
      loading.value = false;
    });
}

function editHref(val) {
  const { href } = router.resolve({
    path: "/floorList/main",
    query: {
      id: val.id,
      name: val.name,
      type: val.pageShow,
      pagetype: params.pageType,
    },
  });
  return href;
}

const addHref = computed(
  () =>
    router.resolve({
      path: "/floorList/main",
      query: { pagetype: params.pageType, mode: "add" },
    }).href
);

function changePageSize(v) {
  params.pageNumber = 1;
  params.pageSize = v;
  init();
}

function confirmDel(row) {
  Modal.confirm({
    title: "提示",
    content: "删除此模板？",
    onOk: () => handleDel(row),
  });
}

function handleDel(val) {
  loading.value = true;
  API_Other.removePageHome(val.id)
    .then((res) => {
      if (res && res.result) {
        init();
        Message.success("删除成功");
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
</script>

<style scoped lang="scss">
.floor-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.floor-tabs {
  flex: 1;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item:focus),
  :deep(.el-tabs__item:focus-visible) {
    outline: none !important;
    box-shadow: none !important;
  }
}

.add-page-btn,
.action-anchor {
  text-decoration: none;
}

.page-name-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.page-name-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
