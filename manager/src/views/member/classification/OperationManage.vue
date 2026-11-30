<!-- 公共客户运营任务列表与逐客户执行明细。@author Bulbasaur @since 2026-11-27 -->
<template>
  <div class="search classification-page"><el-card shadow="never" class="table-card">
    <list-action-bar><el-button v-if="isGrantPage" type="primary" @click="open=true">发起名单发券</el-button><template #right><span class="classification-muted">共 <strong class="classification-number">{{formatInteger(total)}}</strong> 个任务</span></template></list-action-bar>
    <el-alert v-if="error" class="classification-error" :title="error" type="error" :closable="false"><el-button link @click="load">重试</el-button></el-alert>
    <el-table v-loading="loading" :data="rows" border stripe row-key="id" :empty-text="error ? '加载失败，请重试' : '暂无运营记录'">
      <el-table-column label="运营任务" min-width="220"><template #default="{row}"><div class="classification-stack"><span class="classification-primary">{{api.actionLabels[row.action] || row.action}}</span><span class="classification-muted classification-wrap">编号 {{row.id}}</span></div></template></el-table-column>
      <el-table-column label="执行状态" width="120"><template #default="{row}"><span class="classification-status" :class="`classification-status--${row.status}`">{{api.stateLabels[row.status] || row.status}}</span></template></el-table-column>
      <el-table-column label="执行结果" min-width="230"><template #default="{row}"><div class="classification-stack classification-number"><span>共 {{formatInteger(row.total_count)}} 位客户</span><div class="classification-result-counts"><span>成功 {{formatInteger(row.success_count)}}</span><span :class="Number(row.failed_count)>0 ? 'classification-status--FAILED' : ''">失败 {{formatInteger(row.failed_count)}}</span><span>跳过 {{formatInteger(row.skipped_count)}}</span></div></div></template></el-table-column>
      <el-table-column label="创建时间" min-width="170"><template #default="{row}"><span class="classification-number">{{api.formatDateTime(row.create_time)}}</span></template></el-table-column>
      <el-table-column label="操作" width="180" align="center" fixed="right"><template #default="{row}"><div class="classification-actions"><el-button link type="primary" @click="details(row)">明细</el-button><template v-if="['PARTIAL','FAILED'].includes(row.status)"><span class="classification-op-split" aria-hidden="true">|</span><el-button link type="primary" :loading="retrying===row.id" :disabled="!!retrying && retrying!==row.id" @click="retry(row)">重试失败项</el-button></template></div></template></el-table-column>
    </el-table>
    <div class="mgmt-pagination-wrap"><el-pagination v-model:current-page="query.page" v-model:page-size="query.size" :total="total" :page-sizes="[10,20,50,100]" layout="total, sizes, prev, pager, next" @current-change="load" @size-change="query.page=1;load()" /></div>
    </el-card><OperationDrawer v-if="isGrantPage" v-model="open" initial-action="COUPON" @created="load" />
    <el-drawer v-model="detailOpen" class="classification-drawer" title="逐客户执行明细" size="min(900px, 100vw)" append-to-body><el-alert v-if="detailError" :title="detailError" type="error" :closable="false" /><el-table v-loading="detailLoading" :data="detailRows" border><el-table-column prop="member_id" label="客户ID" min-width="180" /><el-table-column label="状态" width="100"><template #default="{row}">{{ api.stateLabels[row.status] }}</template></el-table-column><el-table-column prop="attempts" label="尝试次数" width="100" /><el-table-column prop="error_message" label="原因" min-width="220" /><el-table-column prop="member_coupon_id" label="会员券ID" min-width="180" /></el-table><div class="mgmt-pagination-wrap"><el-pagination v-model:current-page="detailPage" :page-size="20" :total="detailTotal" layout="total, prev, pager, next" @current-change="loadDetails" /></div></el-drawer>
  </div>
</template>
<script setup>
import { ref, reactive, computed, onMounted, onActivated, watch } from "vue";
import { useRoute } from "vue-router";
import {formatInteger} from "@/utils/formatters";
import { ElMessage, ElMessageBox } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";
import OperationDrawer from "./OperationDrawer.vue";
import * as api from "@/api/member-classification";
const route = useRoute();
const isGrantPage = computed(() => route.name === "member-classification-grant" || route.path.includes("member-classification-grant"));
const query=reactive({page:1,size:20}),rows=ref([]),total=ref(0),loading=ref(false),error=ref(""),open=ref(false);
const detailOpen=ref(false),detailRows=ref([]),detailTotal=ref(0),detailPage=ref(1),detailError=ref(""),detailLoading=ref(false);const retrying=ref("");let selectedId="",request=0,detailRequest=0;
async function load(){const current=++request;loading.value=true;error.value="";try{const result=await api.tasks(query);if(current===request){rows.value=result.records;total.value=result.total;}}catch(e){if(current===request){error.value=e.message;rows.value=[];total.value=0;}}finally{if(current===request)loading.value=false;}}
function details(row){detailRows.value=[];detailTotal.value=0;selectedId=row.id;detailPage.value=1;detailOpen.value=true;loadDetails();}
async function loadDetails(){const current=++detailRequest;detailLoading.value=true;detailError.value="";try{const result=await api.taskDetails(selectedId,{page:detailPage.value,size:20});if(current===detailRequest){detailRows.value=result.records;detailTotal.value=result.total;}}catch(e){if(current===detailRequest){detailError.value=e.message;detailRows.value=[];detailTotal.value=0;}}finally{if(current===detailRequest)detailLoading.value=false;}}
/** 确认和请求期间防止重复重试，成功项保持不变。 */
async function retry(row){if(retrying.value)return;retrying.value=row.id;try{await ElMessageBox.confirm("仅重试失败客户，已成功和已跳过记录保持不变。","重试确认",{confirmButtonText:'重试失败项',cancelButtonText:'取消'});await api.retryTask(row);ElMessage.success("已提交重试");load();}catch(e){if(e?.message)ElMessage.error(e.message);}finally{retrying.value='';}}

watch(detailOpen,value=>{if(!value){detailRequest++;detailLoading.value=false;}});
let mounted=false;onMounted(()=>{mounted=true;load();});onActivated(()=>{if(mounted)load();});
</script>

<style lang="scss" src="./classification.scss"></style>
<style scoped>.classification-result-counts{display:flex;flex-wrap:wrap;gap:4px 12px;color:var(--el-text-color-regular);font-size:12px;line-height:1.6}</style>
