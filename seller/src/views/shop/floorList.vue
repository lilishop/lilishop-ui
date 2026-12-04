<template>
  <div class="search">
    <el-card shadow="never">
      <el-tabs v-model="searchForm.pageType" class="page-type-tabs" @tab-change="handleTabChange">
        <el-tab-pane
          v-for="typeItem in pageTypes"
          :key="typeItem.type"
          :name="typeItem.type"
          :label="typeItem.title"
        />
      </el-tabs>
      <div class="operation mb_10">
        <el-button type="primary" tag="a" :href="addHref" target="_blank" rel="noopener noreferrer" class="add-page-btn">添加页面</el-button>
      </div>
      <el-table v-loading="loading" :data="list" style="width: 100%">
        <el-table-column prop="name" label="页面名称" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.name || "暂无模板昵称" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" align="center" />
        <el-table-column prop="updateTime" label="修改时间" width="180" align="center" />
        <el-table-column
          v-if="searchForm.pageType !== 'SPECIAL'"
          label="状态"
          width="120"
          align="center"
        >
          <template #default="{ row }">
            <el-switch
              v-if="row"
              v-model="row.pageShow"
              inline-prompt
              active-text="开"
              inactive-text="关"
              :aria-label="`切换${row.name || '模板'}启用状态`"
              :before-change="() => beforeRelease(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="right" fixed="right">
          <template #default="{ row }">
            <template v-if="row">
              <button type="button" class="link-text link-btn" @click="Template(row)">编辑</button>
              <span class="op-split" aria-hidden="true">|</span>
              <a class="link-text" :href="decorateHref(row)" target="_blank" rel="noopener noreferrer">装修</a>
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text link-btn" @click="confirmDel(row.id)">删除</button>
            </template>
          </template>
        </el-table-column>
      </el-table>
      <div class="mt_10" style="display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          background
          @current-change="changePageNum"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
    <el-dialog
      v-model="showModal"
      title="模板设置"
      width="600px"
      :close-on-click-modal="false"
      append-to-body
      destroy-on-close
    >
      <el-form ref="formRef" :model="formData" label-width="80px" @submit.prevent="newTemplate">
        <el-form-item label="模板名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入模板名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showModal = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="newTemplate">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_floor from "@/api/other.js";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "floorList" });

const VALID_PAGE_TYPES = new Set(["INDEX", "SPECIAL"]);
const route = useRoute();
const router = useRouter();

/**
 * 解析路由查询参数中的模板类型，非法值回退到首页模板。
 * @param {unknown} tab 路由 query.tab 参数
 * @returns {string} 合法页面类型
 */
function resolvePageType(tab) {
  return typeof tab === "string" && VALID_PAGE_TYPES.has(tab) ? tab : "INDEX";
}

const showModal = ref(false);
const total = ref(0);
const formData = ref({
  status: false,
  name: "",
});
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  pageType: resolvePageType(route.query.tab),
  pageClientType: "PC",
});
const loading = ref(false);
const pageTypes = ref([
  { type: "INDEX", title: "首页" },
  { type: "SPECIAL", title: "专题" },
]);
const list = ref([]);

// formRef：模板 ref 改名避免与顶层变量互相覆盖
const formRef = ref(null);

onMounted(() => {
  getTemplateList();
});

function newTemplate() {
  formRef.value.validate((valid) => {
    if (valid) {
      const data = formData.value;
      data.status ? (data.pageShow = "OPEN") : (data.pageShow = "CLOSE");
      delete data.status;
      (data.pageType = searchForm.pageType),
        (data.pageClientType = "PC");
      if (data.id) {
        API_floor.updateHome(data.id, data).then((res) => {
          Message.success("编辑模板成功");
          showModal.value = false;
          getTemplateList();
        });
      } else {
        API_floor.setHomeSetup(data).then((res) => {
          Message.success("新建模板成功");
          showModal.value = false;
          getTemplateList();
        });
      }
    } else {
      loading.value = false;
    }
  });
}

function handleTabChange(type) {
  searchForm.pageNumber = 1;
  searchForm.pageType = type;
  if (route.query.tab !== type) {
    router.replace({ query: { ...route.query, tab: type } });
  }
  getTemplateList();
}

const addHref = computed(
  () =>
    router.resolve({
      name: "renovation",
      query: { pageType: searchForm.pageType },
    }).href
);

function decorateHref(val) {
  const data = { id: val.id, pageShow: val.pageShow, pageType: searchForm.pageType };
  return router.resolve({
    name: "renovation",
    query: data,
  }).href;
}


function Template(item) {
  item.status = item.pageShow;
  formData.value = { ...item };
  showModal.value = true;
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
  API_floor.getHomeList(searchForm).then((res) => {
    loading.value = false;
    if (res.success) {
      total.value = res.result.total;
      list.value = res.result.records;
      list.value.forEach((e) => {
        if (e.pageShow === "OPEN") {
          e.pageShow = true;
        } else {
          e.pageShow = false;
        }
      });
    }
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
    API_floor.releasePageHome(row.id).then((res) => {
      if (res && res.success) {
        Message.success("发布模板成功");
        resolve(true);
        getTemplateList();
      } else {
        reject(new Error("release failed"));
      }
    }).catch(() => {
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
    if (res.success) {
      Message.success("删除模板成功");
      getTemplateList();
    }
  });
}
</script>

<style lang="scss" scoped>
.page-type-tabs {
  margin-bottom: 16px;
}
.add-page-btn {
  text-decoration: none;
}
:deep(.el-table) {
  font-variant-numeric: tabular-nums;
}
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    color: #66b1ff;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}
.link-btn {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  line-height: inherit;
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
}
</style>
