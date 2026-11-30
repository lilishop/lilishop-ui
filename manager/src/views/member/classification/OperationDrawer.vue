<!-- 固定名单的分类及发券共用操作抽屉。@author Bulbasaur @since 2026-11-27 -->
<template>
  <el-drawer :model-value="modelValue" title="客户批量运营" class="classification-drawer" size="min(820px, 100vw)" append-to-body destroy-on-close :close-on-click-modal="false" :before-close="beforeClose" @update:model-value="emit('update:modelValue',$event)">
    <p class="classification-brief">选择客户范围、设置操作，再生成固定名单并确认执行。</p>
    <el-steps :active="snapshotReady ? 2 : targets.length ? 1 : 0" simple class="classification-steps" aria-label="运营任务步骤"><el-step title="选择客户" /><el-step title="设置操作" /><el-step title="确认名单" /></el-steps>
    <el-alert v-if="optionsError" class="classification-error" :title="optionsError" type="error" :closable="false" show-icon><el-button link :loading="optionsLoading" @click="loadOptions">重新加载选项</el-button></el-alert>
    <el-alert v-if="error" class="classification-error" :title="error" type="error" :closable="false" show-icon />
    <el-form label-width="120px" :disabled="submitting" @submit.prevent>
      <fieldset class="classification-section"><legend class="classification-section-title">选择客户</legend><el-form-item label="客户范围"><CustomerSourceEditor v-model="source" :choices="choices" :segment-choices="segmentChoices" /></el-form-item></fieldset>
      <fieldset class="classification-section"><legend class="classification-section-title">设置操作</legend>
        <el-form-item label="操作类型"><el-select v-model="action" class="classification-field" aria-label="操作类型" @change="targets=[];couponSelection=[]"><el-option v-for="(label,value) in actionLabels" :key="value" :value="value" :label="label" /></el-select></el-form-item>
        <el-form-item :label="action==='COUPON' ? '平台优惠券' : '目标分类'" required>
          <div v-if="action==='COUPON'" class="classification-stack"><div><el-button @click="couponOpen=true">选择优惠券</el-button></div><span class="classification-muted classification-wrap">{{couponSelection[0]?.couponName || '每位客户发放一张平台券'}}</span></div>
          <el-select v-else v-model="targets" multiple collapse-tags collapse-tags-tooltip filterable class="classification-field" aria-label="目标分类" placeholder="请选择分组或标签"><el-option v-for="item in targetChoices" :key="item.id" :label="item.name" :value="String(item.id)" /></el-select>
        </el-form-item>
      </fieldset>
      <fieldset class="classification-section"><legend class="classification-section-title">确认固定名单</legend>
        <div class="classification-snapshot-actions"><el-button :loading="preparing" :disabled="optionsLoading || !!optionsError || !targets.length" @click="prepare">{{pendingSnapshotId ? '重新生成名单' : '生成名单'}}</el-button><el-button v-if="pendingSnapshotId && !preparing && !snapshotReady" @click="pollSnapshot(generation)">重新获取状态</el-button></div>
        <div class="classification-snapshot-result" role="status" aria-live="polite">
          <div v-if="snapshotReady" class="classification-summary">
            <div class="classification-summary-title classification-number">已固定 {{formatInteger(snapshotInfo.member_count)}} 位客户</div>
            <dl><dt>操作</dt><dd>{{actionLabels[action]}}</dd><dt>客户来源</dt><dd>{{sourceLabels[source.type]}}</dd><dt>名单时间</dt><dd>{{api.formatDateTime(snapshotInfo.complete_time)}}</dd><template v-if="usesTransactionMetrics"><dt>交易截止</dt><dd>{{api.formatDateTime(snapshotInfo.payment_cutoff, '未使用交易条件')}}</dd></template></dl>
            <p v-if="!snapshotInfo.member_count" class="classification-row-hint">当前名单没有可运营客户，请调整范围后重新生成。</p>
          </div>
          <p v-else class="classification-muted">{{statusText}}。{{preparing ? '计算由后台异步完成，可关闭抽屉后稍后查询。' : '设置范围和操作后生成名单，确认前不会执行批量操作。'}}</p>
        </div>
      </fieldset>
    </el-form>
    <template #footer><div class="classification-footer"><span class="classification-footer-note">{{snapshotReady ? '修改客户范围后需重新生成名单' : '生成固定名单后即可确认'}}</span><el-button :disabled="submitting" @click="beforeClose">取消</el-button><el-button type="primary" :loading="submitting" :disabled="!canSubmit" @click="submit">确定</el-button></div></template>
    <el-dialog v-model="couponOpen" title="选择平台优惠券" class="classification-drawer" width="min(1100px,95vw)" append-to-body destroy-on-close>
      <CouponPicker ref="couponPicker" manual-confirm get-type="ACTIVITY" promotion-status="START" :selected-list="couponSelection" />
      <template #footer><el-button @click="couponOpen=false">取消</el-button><el-button type="primary" @click="confirmCoupon">确定</el-button></template>
    </el-dialog>
  </el-drawer>
</template>
<script setup>
import {ref,computed,watch,onBeforeUnmount} from 'vue';
import {ElMessage,ElMessageBox} from 'element-plus';
import CouponPicker from '@/views/promotions/coupon/coupon.vue';
import {formatInteger} from '@/utils/formatters';
import CustomerSourceEditor from './CustomerSourceEditor.vue';
import {useClassificationDraft} from "./useClassificationDraft";
import * as api from '@/api/member-classification';
const props=defineProps({modelValue:Boolean,initialAction:{type:String,default:'TAG_ADD'},initialSource:{type:Object,default:()=>({type:'IDS',ids:[]})}});
const emit=defineEmits(['update:modelValue','created']);
const {actionLabels}=api;
const sourceLabels={IDS:'手动选择客户',GROUP:'客户分组',TAG:'客户标签',SEGMENT:'客户分群',FILTER:'条件筛选'};
const source=ref({}),choices=ref({}),segmentChoices=ref([]),action=ref('TAG_ADD'),targets=ref([]);
const couponOpen=ref(false),couponPicker=ref(null),couponSelection=ref([]),snapshotInfo=ref(null),pendingSnapshotId=ref('');
const preparing=ref(false),submitting=ref(false),error=ref(''),optionsError=ref(''),optionsLoading=ref(false);
const draftBaseline=ref('');
const draftValue=computed(()=>JSON.stringify({source:source.value,action:action.value,targets:targets.value}));
const canLeave=useClassificationDraft(computed(()=>props.modelValue),computed(()=>draftValue.value!==draftBaseline.value),submitting);
let timer,generation=0,requestKey='',optionsRequest=0;
const key=()=>globalThis.crypto?.randomUUID?.()||`crm_${Date.now()}_${Math.random().toString(36).slice(2)}`;
const snapshotReady=computed(()=>snapshotInfo.value?.status==='SUCCESS');
const usesTransactionMetrics=computed(()=>source.value.type==='SEGMENT'?Boolean(snapshotInfo.value?.payment_cutoff):source.value.type==='FILTER'&&(source.value.rule?.conditions||[]).some(c=>['COUNT','AMOUNT','PURCHASE'].includes(c.field)));
const canSubmit=computed(()=>snapshotReady.value && Number(snapshotInfo.value.member_count)>0 && targets.value.length>0 && !submitting.value);
const targetChoices=computed(()=>{const list=choices.value[action.value.startsWith('GROUP')?'groups':'tags']||[];return action.value==='TAG_ADD'?list.filter(item=>item.enabled):list;});
const statusText=computed(()=>snapshotInfo.value?api.stateLabels[snapshotInfo.value.status]:'尚未生成名单');
/** 只有当前抽屉会接收选项结果，关闭或重新打开时丢弃旧请求。 */
async function loadOptions(){const current=++optionsRequest;optionsLoading.value=true;optionsError.value='';try{const [options,groups]=await Promise.all([api.options(),api.segments({page:1,size:100})]);if(current!==optionsRequest || !props.modelValue)return;choices.value=options;segmentChoices.value=groups.records;}catch(e){if(current===optionsRequest)optionsError.value=e.message;}finally{if(current===optionsRequest)optionsLoading.value=false;}}
watch(()=>props.modelValue,value=>{clearTimeout(timer);generation++;optionsRequest++;if(!value)return;source.value=JSON.parse(JSON.stringify({rule:{match:'AND',conditions:[]},...props.initialSource}));snapshotInfo.value=null;pendingSnapshotId.value='';error.value='';action.value=props.initialAction;targets.value=[];requestKey=key();draftBaseline.value=draftValue.value;loadOptions();});
watch(source,()=>{clearTimeout(timer);generation++;snapshotInfo.value=null;pendingSnapshotId.value='';preparing.value=false;error.value='';},{deep:true});
/** 请求失败后可重新获取同一份名单状态，避免反复创建后台任务。 */
async function pollSnapshot(current, attempt = 0){
  if(current!==generation || !props.modelValue || !pendingSnapshotId.value)return;
  clearTimeout(timer);preparing.value=true;error.value='';
  try{const result=await api.snapshot(pendingSnapshotId.value);if(current!==generation || !props.modelValue)return;snapshotInfo.value=result;
    if(['PENDING','RUNNING'].includes(result.status))timer=setTimeout(()=>pollSnapshot(current, attempt + 1), attempt < 5 ? 600 : 2000);
    else {preparing.value=false;if(result.status==='FAILED')error.value=result.error_message||'名单计算失败，请调整范围或重新生成';}
  }catch(e){if(current===generation){preparing.value=false;error.value=`名单状态获取失败：${e.message}`;}}
}
/** 先验证必填范围再请求快照；新名单使用新请求键，原名单提交失败重试保留原键。 */
async function prepare(){
  if(preparing.value || submitting.value)return;
  if(source.value.type!=='FILTER' && !source.value.ids?.length){error.value='请先选择目标客户范围';return;}
  if(!targets.value.length){error.value='请选择目标分类或优惠券';return;}
  const current=++generation;clearTimeout(timer);preparing.value=true;error.value='';snapshotInfo.value=null;
  try{const id=await api.createSnapshot(source.value);if(current!==generation || !props.modelValue)return;pendingSnapshotId.value=id;requestKey=key();await pollSnapshot(current);}catch(e){if(current===generation){error.value=e.message;preparing.value=false;}}
}
/** 复用原平台券选择器，取消不影响已确认券。 */
function confirmCoupon(){const list=couponPicker.value?.getSelection?.()||[];if(list.length!==1)return ElMessage.warning('请选择一张平台优惠券');couponSelection.value=list;targets.value=[String(list[0].id)];couponOpen.value=false;}
/** 确认弹窗显示期间即锁定提交，网络失败保留请求键用于重试。 */
async function submit(){if(!canSubmit.value)return;submitting.value=true;error.value='';try{await ElMessageBox.confirm(`将对固定名单中的${formatInteger(snapshotInfo.value.member_count)}位客户执行“${actionLabels[action.value]}”，是否继续？`,'确认运营范围',{confirmButtonText:'确定',cancelButtonText:'返回检查'});await api.createTask({snapshotId:snapshotInfo.value.id,action:action.value,targetIds:targets.value,requestKey});ElMessage.success('已提交执行，可在「批量操作记录」中查看进度');emit('created');emit('update:modelValue',false);}catch(e){if(e!=='cancel' && e!=='close')error.value=e.message||'提交失败，请重试';}finally{submitting.value=false;}}
/** 提交未完成时保留界面，防止结果未明就再次发起任务。 */
async function beforeClose(done){if(await canLeave()){if(typeof done==='function')done();else emit('update:modelValue',false);}}
watch([action,targets],()=>{requestKey=key();},{deep:true});
onBeforeUnmount(()=>{clearTimeout(timer);generation++;optionsRequest++;});
</script>
<style lang="scss" src="./classification.scss"></style>
<style scoped>
.classification-snapshot-actions{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px}.classification-snapshot-actions .el-button+.el-button{margin-inline-start:0}.classification-snapshot-result{min-height:36px}.classification-snapshot-result p{margin:0}
</style>
