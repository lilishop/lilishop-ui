<template>
  <div class="wrapper">
    <el-card shadow="never" class="article-detail">
      <el-alert
        title="隐私协议在移动端中「设置 → 关于我们 → 对应文章」展示"
        type="info"
        :closable="false"
        show-icon
        style="margin-bottom: 14px"
      />

      <div class="privacy-table-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ data.length }}</span> 份系统协议
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无协议数据"
        style="width: 100%"
      >
        <el-table-column prop="name" label="协议名称" min-width="220">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="协议类型编码" min-width="240" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.type || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">
                编辑
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-if="!selected"
      v-model="modalVisible"
      :title="modalTitle"
      width="1100px"
      append-to-body
      align-center
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-row :gutter="16">
        <el-col :span="16">
          <el-form ref="formRef" :model="form.article" label-width="90px">
            <el-form-item label="文章标题" prop="title">
              <el-input v-model="form.article.title" placeholder="请输入协议标题" clearable style="width: 360px" />
            </el-form-item>
            <el-form-item class="form-item-view-el" label="文章内容" prop="content">
              <editor
                v-if="modalVisible"
                ref="editorRef"
                open-xss
                v-model="form.article.content"
              />
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="8">
          <div class="mobile-effect">
            <div class="title">页面预览</div>
            <div class="content">
              <div v-html="form.article.content"></div>
            </div>
          </div>
        </el-col>
      </el-row>
      <template #footer>
        <el-button @click="modalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">保存提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { getArticleCategory, updatePrivacy, getPrivacy } from "@/api/pages";
import editor from "@/components/editor/index.vue";
import { Message } from "@/utils/message";

defineOptions({ name: "privacy" });

defineProps({
  selected: {
    type: Boolean,
    default: false,
  },
});

const loading = ref(false);
const modalVisible = ref(false);
const treeDataDefault = ref([]);
const list = ref([]);
const treeData = ref([]);
const submitLoading = ref(false);
const modalTitle = ref("");
const form = reactive({
  type: "",
  article: {
    openStatus: false,
    title: "",
    categoryId: "",
    sort: 1,
    content: "",
    type: "",
  },
  id: "",
});
const data = ref([
  { name: "店铺入驻协议", type: "STORE_REGISTER" },
  { name: "用户协议", type: "USER_AGREEMENT" },
  { name: "证照信息", type: "LICENSE_INFORMATION" },
  { name: "关于我们", type: "ABOUT" },
  { name: "隐私策略", type: "PRIVACY_POLICY" },
]);

let modalType = 0;

const formRef = ref(null);
const editorRef = ref(null);

function init() {
  getAllList(0);
}

function getAllList(parent_id) {
  loading.value = true;
  getArticleCategory(parent_id)
    .then((res) => {
      if (res && res.success) {
        treeData.value = getTree(res.result);
        treeDataDefault.value = getTree(res.result);
        treeData.value.unshift({
          title: "全部",
          level: 0,
          children: [],
          id: "0",
          categoryId: 0,
        });
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function getTree(tree = []) {
  const arr = [];
  if (!!tree && tree.length !== 0) {
    tree.forEach((item) => {
      const obj = {};
      obj.title = item.articleCategoryName;
      obj.value = item.id;
      obj.attr = item.articleCategoryName;
      obj.children = getTree(item.children);
      arr.push(obj);
    });
  }
  return arr;
}

function edit(row) {
  modalType = 1;
  modalTitle.value = `编辑协议 - ${row.name}`;
  form.article = { content: "" };
  formRef.value?.resetFields();
  loading.value = true;
  getPrivacy(row.type)
    .then((res) => {
      if (res && res.result) {
        modalVisible.value = true;
        form.article.categoryId = res.result.categoryId;
        form.id = res.result.id;
        form.article.content = res.result.content;
        form.article.title = res.result.title;
        form.article.sort = res.result.sort;
        form.article.openStatus = res.result.openStatus;
        form.article.type = res.result.type;
        form.type = res.result.type;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleSubmit() {
  formRef.value.validate((valid) => {
    if (valid) {
      submitLoading.value = true;
      updatePrivacy(form.id, form.type, form.article)
        .then((res) => {
          if (res && res.success) {
            Message.success("操作成功");
            modalVisible.value = false;
          }
        })
        .finally(() => {
          submitLoading.value = false;
        });
    }
  });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.privacy-table-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.mobile-effect {
  box-sizing: border-box;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  overflow: hidden;
  height: 580px;
  display: flex;
  flex-direction: column;

  .title {
    align-items: center;
    background: #fafafa;
    border-bottom: 1px solid var(--el-border-color-lighter);
    color: var(--el-text-color-secondary);
    display: flex;
    font-size: 12px;
    height: 36px;
    padding: 0 12px;
    flex-shrink: 0;
  }

  .content {
    flex: 1;
    width: 100%;
    padding: 12px 14px;
    overflow-y: auto;
  }
}
</style>
