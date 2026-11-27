<template>
  <div class="search">
    <el-card shadow="never">
      <div class="floor-tab-bar">
        <el-tabs v-model="searchForm.pageType" class="floor-tabs" @tab-change="handleTabChange">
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
                v-if="searchForm.pageType !== 'SPECIAL' && row.pageShow"
                size="small"
                effect="light"
                type="success"
              >
                当前生效
              </el-tag>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="createTime" label="创建时间" width="186" align="center">
          <template #default="{ row }">
            <span class="mgmt-tabular mgmt-cell-sub">{{ formatTime(row?.createTime) }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="updateTime" label="修改时间" width="186" align="center">
          <template #default="{ row }">
            <span class="mgmt-tabular mgmt-cell-sub">{{ formatTime(row?.updateTime) }}</span>
          </template>
        </el-table-column>

        <el-table-column
          v-if="searchForm.pageType !== 'SPECIAL'"
          label="状态"
          width="110"
          align="center"
        >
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
                :href="decorateHref(row)"
                target="_blank"
                class="mgmt-action-link action-anchor"
              >
                装修
              </el-button>
              <span class="mgmt-action-divider">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="confirmDel(row.id)">
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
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
import { ref, reactive, computed, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import * as API_floor from "@/api/other.js";
import { Message, Modal } from "@/utils/message";
import { unixToDate } from "@/utils/filters";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "floorList" });

const router = useRouter();

const total = ref(0);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  pageType: "INDEX",
  pageClientType: "PC",
});
const loading = ref(false);
const pageTypes = ref([
  { type: "INDEX", title: "首页" },
  { type: "SPECIAL", title: "专题" },
]);
const list = ref([]);

const addHref = computed(() => {
  return router.resolve({
    path: "/floorList/renovation",
    query: {
      pageType: searchForm.pageType,
      mode: "add",
    },
  }).href;
});

function decorateHref(row) {
  return router.resolve({
    path: "/floorList/renovation",
    query: {
      id: row.id,
      name: row.name,
      pageType: searchForm.pageType,
    },
  }).href;
}

onMounted(() => {
  getTemplateList();
  window.addEventListener("focus", onWindowFocus);
});

onBeforeUnmount(() => {
  window.removeEventListener("focus", onWindowFocus);
});

function onWindowFocus() {
  getTemplateList();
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

function handleTabChange(type) {
  searchForm.pageNumber = 1;
  searchForm.pageType = type;
  getTemplateList();
}

function changePageNum(val) {
  searchForm.pageNumber = val;
  getTemplateList();
}

function changePageSize(val) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = val;
  getTemplateList();
}

function getTemplateList() {
  loading.value = true;
  API_floor.getHomeList(searchForm)
    .then((res) => {
      if (res && res.success && res.result) {
        total.value = res.result.total || 0;
        list.value = res.result.records || [];
        list.value.forEach((e) => {
          e.pageShow = e.pageShow === "OPEN";
        });
      }
    })
    .finally(() => {
      loading.value = false;
    });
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
    API_floor.releasePageHome(row.id)
      .then((res) => {
        if (res && res.success) {
          Message.success("发布模板成功");
          resolve(true);
          getTemplateList();
        } else {
          reject(new Error("release failed"));
        }
      })
      .catch(() => {
        reject(new Error("release failed"));
      });
  });
}

function confirmDel(id) {
  Modal.confirm({
    title: "提示",
    content: "删除此模板？",
    onOk: () => delTemplate(id),
  });
}

function delTemplate(id) {
  API_floor.removePageHome(id).then((res) => {
    if (res && res.success) {
      Message.success("删除模板成功");
      getTemplateList();
    }
  });
}
</script>

<style lang="scss" scoped>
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
