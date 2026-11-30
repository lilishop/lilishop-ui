<!-- 客户分群维护及运行记录，沿用客户分组列表与抽屉。@author Bulbasaur @since 2026-11-27 -->
<template>
  <div class="search classification-page">
    <el-card shadow="never" class="mgmt-filter-card classification-filter">
      <el-form inline :model="query" class="classification-filter-form" @submit.prevent="search">
        <el-form-item label="分群名称" for="classification-segment-search"><el-input id="classification-segment-search" v-model="query.keyword" name="classification-segment-search" autocomplete="off" clearable placeholder="请输入分群名称" style="width: 240px" @clear="search" /></el-form-item>
        <el-form-item><el-button type="primary" native-type="submit">搜索</el-button><el-button @click="query.keyword='';search()">重置</el-button></el-form-item>
      </el-form>
    </el-card>
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar><el-button type="primary" @click="edit()">新增分群</el-button><el-button @click="metricOpen=true; loadMetrics()">交易数据更新</el-button><el-button @click="recordsOpen=true">批量操作记录</el-button><template #right><span class="classification-muted">共 <strong class="classification-number">{{formatInteger(total)}}</strong> 个分群</span></template></list-action-bar>
      <el-alert v-if="error" class="classification-error" :title="error" type="error" :closable="false"><el-button link @click="load">重试</el-button></el-alert>
      <el-table v-loading="loading" :data="rows" border stripe row-key="id" :empty-text="error ? '加载失败，请重试' : query.keyword ? '没有匹配的分群，请调整名称' : '暂无分群，可从推荐模板新建'">
        <el-table-column label="分群名称" min-width="170" show-overflow-tooltip><template #default="{row}"><div class="classification-stack"><span class="classification-primary">{{row.name}}</span><span class="classification-muted">{{row.enabled ? '每日更新' : '已暂停更新'}}</span></div></template></el-table-column>
        <el-table-column label="筛选规则" min-width="300"><template #default="{row}"><el-tooltip :content="summary(row)" placement="top" :show-after="350"><div class="classification-rule-pills" tabindex="0"><span class="classification-logic-badge" :class="ruleParts(row).match === 'OR' ? 'is-or' : 'is-and'">{{ruleParts(row).matchShort}}</span><span v-for="(item, idx) in ruleParts(row).items.slice(0, 3)" :key="idx" class="classification-rule-pill">{{item}}</span><span v-if="ruleParts(row).items.length > 3" class="classification-rule-pill is-more">+{{ruleParts(row).items.length - 3}} 项</span></div></el-tooltip></template></el-table-column>
        <el-table-column label="客户数" width="100" align="right"><template #default="{row}"><span class="classification-number">{{formatInteger(row.member_count)}}</span></template></el-table-column>
        <el-table-column label="计算状态 / 更新时间" min-width="190"><template #default="{row}"><div class="classification-stack"><span class="classification-status" :class="`classification-status--${row.compute_status || 'PENDING'}`">{{api.stateLabels[row.compute_status] || '尚未计算'}}</span><span class="classification-muted classification-number">{{api.formatDateTime(row.complete_time, '尚无成功结果')}}</span></div><div v-if="row.result_version && row.result_version!==row.rule_version" class="classification-row-hint">规则已修改，等待更新</div></template></el-table-column>
        <el-table-column label="操作" width="250" align="center" fixed="right"><template #default="{row}"><div class="classification-actions"><el-button link type="primary" @click="edit(row)">编辑</el-button><span class="classification-op-split" aria-hidden="true">|</span><el-button link type="primary" :disabled="!row.snapshot_id" @click="view(row)">客户</el-button><span class="classification-op-split" aria-hidden="true">|</span><el-button link type="primary" :disabled="!row.enabled || !row.snapshot_id" @click="operate(row)">运营</el-button><span class="classification-op-split" aria-hidden="true">|</span><el-dropdown trigger="click" @command="command($event,row)"><el-button link type="primary" :aria-label="`${row.name}的更多操作`">更多<el-icon class="el-icon--right" aria-hidden="true"><ArrowDown /></el-icon></el-button><template #dropdown><el-dropdown-menu><el-dropdown-item command="copy">复制分群</el-dropdown-item><el-dropdown-item command="refresh" :disabled="!row.enabled || pendingRefresh.has(row.id) || ['PENDING','RUNNING'].includes(row.compute_status)">{{pendingRefresh.has(row.id)?'正在提交计算…':'重新计算'}}</el-dropdown-item><el-dropdown-item command="history">计算记录</el-dropdown-item><el-dropdown-item command="delete" divided :disabled="!!deletingId">删除分群</el-dropdown-item></el-dropdown-menu></template></el-dropdown></div></template></el-table-column>
      </el-table>
      <div class="mgmt-pagination-wrap"><el-pagination v-model:current-page="query.page" v-model:page-size="query.size" :total="total" :page-sizes="[10,20,50,100]" layout="total, sizes, prev, pager, next" @current-change="load" @size-change="search" /></div>
    </el-card>
    <el-drawer v-model="open" class="classification-drawer" :title="form.id ? '编辑分群' : '新增分群'" size="min(900px, 100vw)" append-to-body :close-on-click-modal="false" destroy-on-close :close-on-press-escape="!saving" :show-close="!saving" :before-close="closeEditor">
      <p class="classification-brief">用客户特征和交易条件持续圈选人群，保存后由后台计算并更新名单。</p>
      <el-form ref="formRef" :model="form" :rules="formRules" :disabled="saving" label-width="120px" @submit.prevent="save">
        <el-form-item v-if="!form.id" label="推荐模板"><el-select v-model="selectedTemplate" class="classification-field" aria-label="推荐模板" placeholder="选择模板或自行配置" @change="applyTemplate"><el-option v-for="(item,index) in templates" :key="item.name" :label="item.name" :value="index" /></el-select></el-form-item>
        <el-form-item label="分群名称" prop="name" for="classification-segment-name"><el-input id="classification-segment-name" v-model="form.name" name="classification-segment-name" autocomplete="off" maxlength="50" class="classification-field" /></el-form-item>
        <el-form-item label="状态"><el-switch v-model="form.enabled" aria-label="启用分群每日刷新" active-text="启用" inactive-text="暂停" /></el-form-item>
        <el-form-item label="筛选条件" class="classification-rule-form-item" required><RuleEditor v-model="form.rule" :choices="choices" /></el-form-item>
        <el-form-item label="人数预览"><div class="classification-preview-actions" role="status" aria-live="polite"><el-button :loading="previewLoading" @click="preview">预览人数</el-button><span class="muted preview-count">{{ previewCount === null ? '尚未预览' : `${formatInteger(previewCount)} 人，最终以计算结果为准` }}</span><el-button v-if="previewCount!==null" link type="primary" @click="sampleOpen=true">查看客户样例</el-button></div></el-form-item>
        <el-form-item v-if="previewMetadata" label="数据时间"><div class="classification-summary classification-wrap">交易数据截至：{{api.formatDateTime(previewMetadata.paymentCutoff, '尚未更新')}}<br />属性读取时间：{{api.formatDateTime(previewMetadata.attributesCollectedAt)}}</div></el-form-item>
      </el-form>
      <el-alert v-if="formError" :title="formError" type="error" :closable="false" />
      <template #footer><div class="classification-footer"><span class="classification-footer-note">{{form.enabled ? '保存后异步计算名单' : '暂停后保留已有结果'}}</span><el-button :disabled="saving" @click="closeEditor">取消</el-button><el-button type="primary" :loading="saving" @click="save">保存</el-button></div></template>
    </el-drawer>
    <el-drawer v-model="sampleOpen" class="classification-drawer" title="客户样例（按当前条件查询）" size="min(1200px,100vw)" append-to-body destroy-on-close><MemberList :initial-rule="JSON.stringify(form.rule)" /></el-drawer>
    <el-drawer v-model="membersOpen" class="classification-drawer" title="分群客户（成员取自已发布结果）" size="min(1200px, 100vw)" append-to-body destroy-on-close><MemberList :snapshot-id="currentSnapshot" /></el-drawer>
    <el-drawer v-model="historyOpen" class="classification-drawer" title="分群计算记录" size="min(900px, 100vw)" append-to-body><el-alert v-if="historyError" :title="historyError" type="error" :closable="false" /><el-table v-loading="historyLoading" :data="runs" border><el-table-column label="请求时间" min-width="170"><template #default="{row}"><span class="classification-number">{{api.formatDateTime(row.create_time)}}</span></template></el-table-column><el-table-column label="状态" width="110"><template #default="{row}">{{ api.stateLabels[row.status] }}</template></el-table-column><el-table-column prop="member_count" label="人数" width="90" /><el-table-column prop="error_message" label="失败原因" min-width="200" /><el-table-column label="操作" width="100"><template #default="{row}"><el-button v-if="row.status==='FAILED'" link type="primary" :loading="retryingRun===row.id" @click="retryRun(row)">重试</el-button></template></el-table-column></el-table></el-drawer>
    <el-drawer v-model="metricOpen" class="classification-drawer" title="交易数据更新" size="min(820px, 100vw)" append-to-body><p class="classification-brief">用于汇总客户的有效购买次数、净成交金额和最近购买时间，供分群规则快速筛选。系统每天凌晨 00:10 自动更新，日常无需手动操作；首次使用或退款后可手动立即更新（支付统计截至当日 00:00）。</p><div style="margin-bottom:12px"><el-button type="primary" :loading="metricLoading" @click="requestMetrics">立即更新交易数据</el-button></div><el-alert v-if="metricError" :title="metricError" type="error" :closable="false" /><el-table v-loading="metricStatusLoading" :data="metricRows" border empty-text="尚未生成交易数据，点击上方按钮立即更新"><el-table-column label="统计截止时间" min-width="170"><template #default="{row}"><span class="classification-number">{{api.formatDateTime(row.payment_cutoff)}}</span></template></el-table-column><el-table-column label="更新状态" width="110"><template #default="{row}"><span class="classification-status" :class="`classification-status--${row.status}`">{{ api.stateLabels[row.status] }}</span></template></el-table-column><el-table-column label="完成时间" min-width="170"><template #default="{row}"><span class="classification-number">{{api.formatDateTime(row.complete_time)}}</span></template></el-table-column><el-table-column prop="error_message" label="失败原因" min-width="200" /></el-table></el-drawer>
    <OperationDrawer v-model="operateOpen" :initial-source="operateSource" initial-action="COUPON" />
    <OperationRecordsDrawer v-model="recordsOpen" />
  </div>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated, watch, defineAsyncComponent, computed, nextTick } from "vue";
import { ArrowDown } from "@element-plus/icons-vue";
import {formatInteger} from "@/utils/formatters";
import { ElMessage, ElMessageBox } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";
import RuleEditor from "./RuleEditor.vue";
import {useClassificationDraft,focusClassificationError} from "./useClassificationDraft";
import * as api from "@/api/member-classification";
const MemberList=defineAsyncComponent(()=>import("@/views/member/list/index.vue"));
const OperationDrawer=defineAsyncComponent(()=>import("./OperationDrawer.vue"));
const OperationRecordsDrawer=defineAsyncComponent(()=>import("./OperationRecordsDrawer.vue"));
const operateOpen=ref(false), operateSource=ref({type:"SEGMENT",ids:[]}), recordsOpen=ref(false);
const query=reactive({keyword:"",page:1,size:20}), rows=ref([]), total=ref(0), choices=ref({}), loading=ref(false), error=ref("");
const open=ref(false), selectedTemplate=ref(""), form=ref({rule:{match:"AND",conditions:[]}}), saving=ref(false), formError=ref(""), previewCount=ref(null), previewLoading=ref(false),previewMetadata=ref(null);
const sampleOpen=ref(false),membersOpen=ref(false),currentSnapshot=ref(""),historyOpen=ref(false),runs=ref([]),historyError=ref("");
const metricOpen=ref(false),metricRows=ref([]),metricLoading=ref(false),metricError=ref("");
const formRef=ref(null),historyLoading=ref(false),metricStatusLoading=ref(false),retryingRun=ref(''),deletingId=ref(''),pendingRefresh=ref(new Set());
const formRules={name:[{required:true,whitespace:true,message:'请输入分群名称',trigger:'blur'}]};
const draftBaseline=ref('');
const canLeave=useClassificationDraft(open,computed(()=>JSON.stringify(form.value)!==draftBaseline.value),saving);
/** 关闭前确认草稿，提交期间保留结果反馈。 */
async function closeEditor(done){if(await canLeave()){if(typeof done==='function')done();else open.value=false;}}
let request=0,previewRequest=0,historyRequest=0,metricRequest=0,editorRequest=0;
const condition=(field,operator,values,period=0)=>({field,operator,values,period});
const templates=[
 {name:"新客未购",conditions:[condition("REGISTER","RECENT",["7"]),condition("COUNT","BETWEEN",["0","0"])]},
 {name:"首购待复购",conditions:[condition("COUNT","BETWEEN",["1","1"]),condition("PURCHASE","BEFORE",["15"]),condition("PURCHASE","RECENT",["60"])]},
 {name:"高价值沉睡客户",conditions:[condition("AMOUNT","BETWEEN",["2000","999999999999"]),condition("PURCHASE","BEFORE",["60"])]},
 {name:"积分待使用客户",conditions:[condition("POINT","BETWEEN",["1000","999999999999"]),condition("LOGIN","RECENT",["30"])]},
 {name:"本月生日客户",conditions:[condition("BIRTHDAY","CURRENT",[])]},
];
async function load(){const current=++request;loading.value=true;error.value="";try{const result=await api.segments(query);if(current===request){rows.value=result.records;total.value=result.total;}}catch(e){if(current===request){error.value=e.message;rows.value=[];total.value=0;}}finally{if(current===request)loading.value=false;}}
function search(){query.page=1;load();}
function rule(row){return typeof row.rule_json==='string'?JSON.parse(row.rule_json):row.rule_json;}
function summary(row){return api.describeRule(rule(row),choices.value);}
function ruleParts(row){return api.describeRuleItems(rule(row),choices.value);}
/** 同步初始化编辑副本，候选项仅允许当前抽屉会话发布。 */
async function edit(row,duplicate=false){const current=++editorRequest;selectedTemplate.value="";form.value=row?{...(duplicate?{}:{id:row.id}),name:duplicate?(row.name+' 副本').slice(0,50):row.name,enabled:!!row.enabled,rule:JSON.parse(JSON.stringify(rule(row)))}:{name:"",enabled:true,rule:{match:"AND",conditions:[]}};formError.value="";previewCount.value=null;draftBaseline.value=JSON.stringify(form.value);open.value=true;nextTick(()=>formRef.value?.clearValidate());try{const result=await api.options();if(current===editorRequest && open.value)choices.value=result;}catch(e){if(current===editorRequest && open.value)formError.value=e.message;}}
/** 复制不等待异步候选项，避免覆盖后来打开的表单。 */
function copy(row){edit(row,true);}
function applyTemplate(index){const item=templates[index];form.value.name=item.name;form.value.rule={match:"AND",conditions:JSON.parse(JSON.stringify(item.conditions))};}
async function preview(){if(previewLoading.value)return;const current=++previewRequest;previewLoading.value=true;formError.value="";try{const result=await api.preview({type:"FILTER",rule:form.value.rule},{size:20});if(current===previewRequest){previewCount.value=result.total;previewMetadata.value=result.metadata;}}catch(e){if(current===previewRequest)formError.value=e.message;}finally{if(current===previewRequest)previewLoading.value=false;}}
watch(()=>form.value.rule,()=>{previewRequest++;previewCount.value=null;previewLoading.value=false;previewMetadata.value=null;},{deep:true});
async function save(){if(saving.value)return;saving.value=true;try{await formRef.value?.validate();}catch{saving.value=false;await focusClassificationError(formRef.value);return;}if(!form.value.rule.conditions.length){formError.value="请至少添加一项筛选条件";saving.value=false;return;}formError.value="";try{await api.saveSegment(form.value);open.value=false;ElMessage.success("已保存，启用分群将异步计算");load();}catch(e){formError.value=e.message;}finally{saving.value=false;}}
/** 同行计算请求防重，其他行仍可正常操作。 */
async function refresh(row){if(pendingRefresh.value.has(row.id))return;pendingRefresh.value.add(row.id);try{await api.refreshSegment(row.id);ElMessage.success('计算请求已提交');load();}catch(e){ElMessage.error(e.message);}finally{pendingRefresh.value.delete(row.id);}}
/** 统一处理收起的低频行操作。 */
function command(value,row){if(value==='copy')copy(row);else if(value==='refresh')refresh(row);else if(value==='history')history(row);else if(value==='delete')remove(row);}
function view(row){currentSnapshot.value=row.snapshot_id;membersOpen.value=true;}
function operate(row){operateSource.value={type:"SEGMENT",ids:[String(row.id)]};operateOpen.value=true;}
/** 切换分群时立即清理旧记录，并丢弃过期请求。 */
async function history(row){const current=++historyRequest;historyOpen.value=true;historyError.value='';runs.value=[];historyLoading.value=true;try{const result=await api.segmentRuns(row.id);if(current===historyRequest)runs.value=result;}catch(e){if(current===historyRequest)historyError.value=e.message;}finally{if(current===historyRequest)historyLoading.value=false;}}
async function retryRun(row){if(retryingRun.value)return;retryingRun.value=row.id;try{await api.retrySnapshot(row.id);row.status='PENDING';row.error_message=null;}catch(e){historyError.value=e.message;}finally{retryingRun.value='';}}
async function remove(row){if(deletingId.value)return;deletingId.value=row.id;try{await ElMessageBox.confirm(`删除分群“${row.name}”？历史名单和运营记录会保留。`,'删除确认',{confirmButtonText:'删除',cancelButtonText:'取消',type:'warning'});await api.deleteSegment(row.id);ElMessage.success('已删除');load();}catch(e){if(e?.message)ElMessage.error(e.message);}finally{deletingId.value='';}}
async function loadMetrics(){const current=++metricRequest;metricStatusLoading.value=true;metricError.value='';try{const result=await api.metrics();if(current===metricRequest)metricRows.value=result;}catch(e){if(current===metricRequest){metricError.value=e.message;metricRows.value=[];}}finally{if(current===metricRequest)metricStatusLoading.value=false;}}
async function requestMetrics(){if(metricLoading.value)return;metricLoading.value=true;try{await api.refreshMetrics();ElMessage.success('已触发交易数据更新');await loadMetrics();setTimeout(()=>{if(metricOpen.value)loadMetrics();},1500);}catch(e){metricError.value=e.message;}finally{metricLoading.value=false;}}

watch(historyOpen,value=>{if(!value){historyRequest++;historyLoading.value=false;}});
watch(metricOpen,value=>{if(!value){metricRequest++;metricStatusLoading.value=false;}});
watch(open,value=>{if(!value){editorRequest++;previewRequest++;previewLoading.value=false;}});
let mounted=false;onMounted(async()=>{mounted=true;load();try{choices.value=await api.options();}catch(e){error.value=e.message;}});onActivated(()=>{if(mounted)load();});
</script>
<style lang="scss" src="./classification.scss"></style>
<style scoped>.muted{color:var(--el-text-color-regular);line-height:1.6}.classification-preview-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.classification-preview-actions .el-button+.el-button{margin-inline-start:0}.classification-rule-pills{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.classification-logic-badge{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:4px;font-size:12px;font-weight:600;flex-shrink:0}.classification-logic-badge.is-and{background:var(--el-color-primary-light-9);color:var(--el-color-primary);border:1px solid var(--el-color-primary-light-5)}.classification-logic-badge.is-or{background:var(--el-color-warning-light-9);color:var(--el-color-warning-dark-2);border:1px solid var(--el-color-warning-light-5)}.classification-rule-pill{display:inline-block;max-width:100%;padding:1px 8px;border-radius:4px;background:var(--el-fill-color-light);color:var(--el-text-color-regular);font-size:12px;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.classification-rule-pill.is-more{color:var(--el-text-color-secondary)}.classification-rule-form-item :deep(.el-form-item__content){display:block}</style>
