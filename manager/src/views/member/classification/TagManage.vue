<!-- 客户标签维护，结构复用原因维护列表。@author Bulbasaur @since 2026-11-27 -->
<template>
  <div class="search classification-page">
    <el-card shadow="never" class="mgmt-filter-card classification-filter">
      <el-form inline :model="query" class="classification-filter-form" @submit.prevent="search">
        <el-form-item label="标签名称" for="classification-tag-search"><el-input id="classification-tag-search" v-model="query.keyword" name="classification-tag-search" autocomplete="off" clearable placeholder="请输入标签名称" style="width: 240px" @clear="search" /></el-form-item>
        <el-form-item><el-button type="primary" native-type="submit">搜索</el-button><el-button @click="query.keyword='';search()">重置</el-button></el-form-item>
      </el-form>
    </el-card>
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar><el-button type="primary" @click="edit()">新增标签</el-button><template #right><span class="classification-muted">共 <strong class="classification-number">{{formatInteger(total)}}</strong> 条标签</span></template></list-action-bar>
      <el-alert v-if="error" class="classification-error" :title="error" type="error" :closable="false"><el-button link @click="load">重试</el-button></el-alert>
      <el-table v-loading="loading" :data="rows" border stripe row-key="id" :empty-text="error ? '加载失败，请重试' : query.keyword ? '没有匹配的标签，请调整名称' : '暂无标签，点击新增标签开始维护'">
        <el-table-column label="标签名称" min-width="200" show-overflow-tooltip><template #default="{row}"><span class="classification-primary">{{row.name}}</span></template></el-table-column>
        <el-table-column label="状态" width="100"><template #default="{row}"><span class="classification-status" :class="row.enabled ? 'classification-status--SUCCESS' : 'classification-status--SKIPPED'">{{row.enabled ? '启用' : '停用'}}</span></template></el-table-column>
        <el-table-column label="关联客户" width="120" align="right"><template #default="{row}"><span class="classification-number">{{formatInteger(row.member_count)}}</span></template></el-table-column>
        <el-table-column label="更新时间" min-width="180"><template #default="{row}"><span class="classification-number">{{api.formatDateTime(row.update_time)}}</span></template></el-table-column>
        <el-table-column label="操作" width="240" align="center" fixed="right"><template #default="{row}"><div class="classification-actions"><el-button link type="primary" @click="edit(row)">编辑</el-button><span class="classification-op-split" aria-hidden="true">|</span><el-button link type="primary" @click="router.push({name:'memberList',query:{tagId:row.id}})">查看客户</el-button><span class="classification-op-split" aria-hidden="true">|</span><el-button link type="danger" @click="remove(row)" :disabled="!!deletingId">删除</el-button></div></template></el-table-column>
      </el-table>
      <div class="mgmt-pagination-wrap"><el-pagination v-model:current-page="query.page" v-model:page-size="query.size" :total="total" :page-sizes="[10,20,50,100]" layout="total, sizes, prev, pager, next" @current-change="load" @size-change="search" /></div>
    </el-card>
    <el-drawer v-model="open" class="classification-drawer" :title="form.id ? '编辑标签' : '新增标签'" size="min(480px, 100vw)" append-to-body :close-on-click-modal="false" :close-on-press-escape="!saving" :show-close="!saving" :before-close="closeEditor" destroy-on-close>
      <p class="classification-brief">标签用于记录客户特征，可在客户列表中批量维护和圈选。</p>
      <el-form ref="formRef" :model="form" :rules="formRules" :disabled="saving" label-width="100px" @submit.prevent="save">
        <el-form-item label="标签名称" prop="name" for="classification-label-name"><el-input id="classification-label-name" v-model="form.name" name="classification-label-name" autocomplete="off" maxlength="50" show-word-limit /></el-form-item>
        <el-form-item label="状态"><el-switch aria-label="启用标签" v-model="form.enabled" active-text="启用" inactive-text="停用" /></el-form-item>
      </el-form>
      <el-alert v-if="formError" :title="formError" type="error" :closable="false" />
      <template #footer><div class="classification-footer"><el-button :disabled="saving" @click="closeEditor">取消</el-button><el-button type="primary" :loading="saving" @click="save">保存</el-button></div></template>
    </el-drawer>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated, computed, nextTick } from "vue";
import { useRouter } from "vue-router";
import { formatInteger } from "@/utils/formatters";
import { ElMessage, ElMessageBox } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";
import { useClassificationDraft, focusClassificationError } from "./useClassificationDraft";
import * as api from "@/api/member-classification";

const router = useRouter();

const query = reactive({ keyword: "", page: 1, size: 20 });
const rows = ref([]), total = ref(0), loading = ref(false), error = ref(""), open = ref(false), saving = ref(false), form = ref({}), formError = ref("");
const formRef = ref(null), deletingId = ref("");
const formRules = { name: [{ required: true, whitespace: true, message: "请输入标签名称", trigger: "blur" }] };
const draftBaseline = ref("");
const canLeave = useClassificationDraft(open, computed(() => JSON.stringify(form.value) !== draftBaseline.value), saving);

/** 关闭前确认草稿，提交期间保留结果反馈。 */
async function closeEditor(done) { if (await canLeave()) { if (typeof done === "function") done(); else open.value = false; } }
let request = 0;

/** 仅最近一次请求可以发布列表。 */
async function load() {
  const current = ++request;
  loading.value = true;
  error.value = "";
  try {
    const data = await api.taxonomyPage("tag", query);
    if (current !== request) return;
    rows.value = data.records;
    total.value = data.total;
  } catch (e) {
    if (current === request) { error.value = e.message; rows.value = []; total.value = 0; }
  } finally {
    if (current === request) loading.value = false;
  }
}

function search() { query.page = 1; load(); }
function edit(row) {
  form.value = row ? { id: row.id, name: row.name, enabled: !!row.enabled } : { name: "", enabled: true };
  formError.value = "";
  draftBaseline.value = JSON.stringify(form.value);
  open.value = true;
  nextTick(() => formRef.value?.clearValidate());
}

/** 保留服务端校验反馈与表单输入，提交中禁止重复保存。 */
async function save() {
  if (saving.value) return;
  saving.value = true;
  try { await formRef.value?.validate(); } catch { saving.value = false; await focusClassificationError(formRef.value); return; }
  formError.value = "";
  try {
    await api.saveTaxonomy("tag", { ...form.value, name: form.value.name.trim() });
    open.value = false;
    ElMessage.success("已保存");
    load();
  } catch (e) {
    formError.value = e.message;
  } finally {
    saving.value = false;
  }
}

/** 删除只影响当前标签，确认期间防止多开弹窗。 */
async function remove(row) {
  if (deletingId.value) return;
  deletingId.value = row.id;
  try {
    await ElMessageBox.confirm(`删除“${row.name}”？有关联客户或规则引用时无法删除。`, "删除确认", { confirmButtonText: "删除", cancelButtonText: "取消", type: "warning" });
    await api.deleteTaxonomy("tag", row.id);
    ElMessage.success("已删除");
    load();
  } catch (e) {
    if (e?.message) ElMessage.error(e.message);
  } finally {
    deletingId.value = "";
  }
}

let mounted = false;
onMounted(() => { mounted = true; load(); });
onActivated(() => { if (mounted) load(); });
</script>

<style lang="scss" src="./classification.scss"></style>
