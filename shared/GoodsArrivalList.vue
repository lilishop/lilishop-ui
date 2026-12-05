<!--
  运营与商家共用SKU缺货登记列表、通知结果和补货抽屉。
  列表布局参考manager/src/views/procurement/reason/reasonManage.vue。
  @author Bulbasaur
  @since 2026-11-23
-->
<template>
  <div class="goods-arrival-page search">
    <el-card shadow="never" class="filter-card">
      <el-form :model="query" inline class="filter-form" @submit.prevent @keyup.enter="search">
        <slot name="store-filter" />
        <el-form-item label="商品名称"><el-input v-model="query.goodsName" clearable maxlength="100" placeholder="请输入商品名称" style="width: 220px" /></el-form-item>
        <el-form-item label="SKU ID"><el-input v-model="query.skuId" clearable maxlength="64" placeholder="请输入SKU ID" style="width: 200px" /></el-form-item>
        <el-form-item><el-button type="primary" @click="search">搜索</el-button><el-button @click="reset">重置</el-button></el-form-item>
      </el-form>
    </el-card>
    <el-card shadow="never" class="table-card mt_10">
      <el-alert v-if="error" class="arrival-error" title="缺货登记加载失败，请重新搜索" type="error" :closable="false" show-icon />
      <el-table v-loading="loading" :data="rows" row-key="skuId" border stripe empty-text="暂无缺货登记" style="width: 100%">
        <el-table-column v-if="platform" prop="storeName" label="店铺" min-width="140" show-overflow-tooltip />
        <el-table-column label="商品" min-width="230"><template #default="{row}"><div class="goods-cell"><el-image v-if="row.thumbnail" :src="row.thumbnail" class="goods-image" fit="cover" /><span>{{ row.goodsName || '商品已移除' }}</span></div></template></el-table-column>
        <el-table-column label="规格 / SKU ID" min-width="190"><template #default="{row}"><div>{{ row.specs || '默认规格' }}</div><div class="muted">{{ row.skuId }}</div></template></el-table-column>
        <el-table-column label="当前库存" width="100" align="right"><template #default="{row}">{{ row.quantity ?? '已移除' }}</template></el-table-column>
        <el-table-column v-if="platform" prop="pendingCount" label="待提醒人数" width="115" align="right" />
        <el-table-column prop="registrationCount" label="累计登记次数" width="125" align="right" />
        <el-table-column v-if="platform" label="通知成功次数" min-width="160"><template #default="{row}">站内信 {{ row.noticeSuccessCount || 0 }}<div v-if="Number(row.abnormalCount)" class="muted">异常记录 {{ row.abnormalCount }}</div></template></el-table-column>
        <el-table-column label="最近登记时间" min-width="175"><template #default="{row}">{{ formatTime(row.lastRegistrationTime) }}</template></el-table-column>
        <el-table-column v-if="viewGoods || allowRecords || allowRestock" label="操作" :width="(viewGoods ? 100 : 30) + (allowRecords ? 70 : 0) + (allowRestock ? 60 : 0)" fixed="right" align="center"><template #default="{row}">
          <el-button v-if="allowRecords" link type="primary" @click="openRecords(row)">登记记录</el-button>
          <el-button v-if="viewGoods" link type="primary" :disabled="!row.restockAllowed" @click="viewGoods(row)">商品信息</el-button>
          <el-button v-if="allowRestock" link type="primary" :disabled="!row.restockAllowed || saving" @click="openRestock(row)">补货</el-button>
        </template></el-table-column>
      </el-table>
      <div class="pagination-wrap mt_10"><el-pagination v-model:current-page="query.pageNumber" v-model:page-size="query.pageSize" :total="total" :page-sizes="[10,20,50,100]" layout="total, sizes, prev, pager, next, jumper" size="small" @current-change="load" @size-change="search" /></div>
    </el-card>
    <el-drawer v-if="allowRecords" v-model="recordsVisible" title="缺货登记记录" size="min(1100px, 100vw)" append-to-body destroy-on-close @closed="closeRecords">
      <p class="record-product">{{ selected?.goodsName }} / {{ selected?.specs || '默认规格' }}</p>
      <el-alert title="每行是一轮登记。到货后仅发送站内信；等待到货的登记尚未启动通知。" type="info" :closable="false" />
      <div class="record-actions"><el-select v-model="recordQuery.status" clearable placeholder="全部登记状态" style="width: 180px" @change="searchRecords"><el-option v-for="item in states" :key="item.value" :label="item.label" :value="item.value" /></el-select><el-button type="primary" :loading="recordLoading" @click="searchRecords">搜索</el-button></div>
      <el-alert v-if="recordError" title="登记记录加载失败，请重新搜索" type="error" :closable="false" />
      <el-table v-loading="recordLoading" :data="records" row-key="id" border stripe empty-text="暂无登记记录">
        <el-table-column prop="id" label="登记编号" min-width="165" show-overflow-tooltip />
        <el-table-column label="登记状态" width="110"><template #default="{row}">{{ stateText(row.status) }}</template></el-table-column>
        <el-table-column prop="createTime" label="登记时间" min-width="170" />
        <el-table-column label="站内信" min-width="180"><template #default="{row}"><div>{{ channelText(row.noticeStatus,row) }}</div><div class="muted">已尝试 {{ row.noticeAttempts || 0 }} 次</div><div v-if="retryTime(row,'notice')" class="muted">下次 {{ row.noticeNextAt }}</div></template></el-table-column>
        <el-table-column label="本次通知截止时间" min-width="175"><template #default="{row}">{{ row.expiresAt || '尚未触发' }}</template></el-table-column>
      </el-table>
      <template #footer><div class="pagination-wrap"><el-pagination v-model:current-page="recordQuery.pageNumber" v-model:page-size="recordQuery.pageSize" :total="recordTotal" :page-sizes="[10,20,50,100]" layout="total, sizes, prev, pager, next" size="small" @current-change="loadRecords" @size-change="searchRecords" /></div></template>
    </el-drawer>
    <el-drawer v-if="allowRestock" v-model="restockVisible" title="商品补货" size="min(480px, 100vw)" append-to-body destroy-on-close :close-on-click-modal="!saving" :close-on-press-escape="!saving" :show-close="!saving">
      <el-form label-width="120px"><el-form-item label="商品">{{ restockSku?.goodsName }}</el-form-item><el-form-item label="规格">{{ restockSku?.specs || '默认规格' }}</el-form-item><el-form-item label="增加库存"><el-input-number v-model="quantity" :min="1" :max="99999999" :precision="0" :controls="false" :disabled="saving" style="width: 220px" /></el-form-item></el-form>
      <template #footer><el-button :disabled="saving" @click="restockVisible=false">取消</el-button><el-button type="primary" :loading="saving" @click="submitRestock">确认补货</el-button></template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onBeforeUnmount } from 'vue';
import { Message } from '@/utils/message';

/**
 * @typedef {import('./types/api').ManagerComponents['schemas']['GoodsArrivalSummaryVO']} GoodsArrivalSummaryVO
 * @typedef {import('./types/api').ManagerComponents['schemas']['GoodsArrivalRecordVO']} GoodsArrivalRecordVO
 * @typedef {import('./arrival-api').GoodsArrivalApi} GoodsArrivalApi
 */

const props = defineProps({ api: { type: Object, required: true }, platform: Boolean, allowRecords: { type: Boolean, default: true }, allowRestock: { type: Boolean, default: true }, storeId: { type: String, default: '' }, viewGoods: { type: Function }, getSessionKey: { type: Function, default: () => '' } });
const emit = defineEmits(['reset']);
const states = [{value:'WAITING',label:'等待到货'},{value:'PROCESSING',label:'通知处理中'},{value:'NOTIFIED',label:'已提醒'},{value:'CANCELLED',label:'已取消'},{value:'INVALID',label:'已失效'}];
const query = reactive({ pageNumber:1,pageSize:10,goodsName:'',skuId:'' });
/** @type {import('vue').Ref<GoodsArrivalSummaryVO[]>} */
const rows = ref([]);
const total = ref(0), loading = ref(false), error = ref(false);
const recordsVisible = ref(false);
/** @type {import('vue').Ref<GoodsArrivalSummaryVO | null>} */
const selected = ref(null);
/** @type {import('vue').Ref<GoodsArrivalRecordVO[]>} */
const records = ref([]);
const recordTotal = ref(0), recordLoading = ref(false), recordError = ref(false);
const recordQuery = reactive({pageNumber:1,pageSize:10,status:''});
const restockVisible = ref(false);
/** @type {import('vue').Ref<GoodsArrivalSummaryVO | null>} */
const restockSku = ref(null);
const quantity = ref(1), saving = ref(false);
let alive = true, listVersion = 0, recordVersion = 0, requestId = '', requestPayload = '';
/** @type {string | undefined} */
let loadedSession;

/** 查询当前分页，旧筛选的迟到响应不得覆盖新结果，失败清空旧列表并可刷新重试。 */
async function load() {
  const version=++listVersion, account=props.getSessionKey(); loading.value=true; error.value=false;
  if(account!==loadedSession){rows.value=[];total.value=0;loadedSession=account;recordsVisible.value=false;closeRecords();}
  const params={...query,storeId:props.platform ? props.storeId : undefined};
  try {
    const res=await /** @type {GoodsArrivalApi} */ (props.api).summary(params);
    if (!alive || version!==listVersion || account!==props.getSessionKey()) return;
    if (!res?.success) throw new Error('query');
    rows.value=res.result?.records || []; total.value=res.result?.total || 0;
  } catch { if (alive && version===listVersion) { rows.value=[];total.value=0;error.value=true; } }
  finally { if (alive && version===listVersion) loading.value=false; }
}
/** 新筛选从第一页查询。 */
function search() { query.pageNumber=1; load(); }
/** 重置筛选并由运营容器清除已选店铺。 */
function reset() { Object.assign(query,{pageNumber:1,goodsName:'',skuId:''}); emit('reset'); load(); }
/**
 * 查看具体SKU各轮记录，筛选默认显示全部历史状态。
 * @param {GoodsArrivalSummaryVO} row SKU 汇总行
 */
function openRecords(row) { if(props.allowRecords===false)return;if(loadedSession!==props.getSessionKey()){load();return;}selected.value={...row}; records.value=[];recordTotal.value=0;Object.assign(recordQuery,{pageNumber:1,status:''});recordsVisible.value=true;loadRecords(); }
/** 关闭时使在途响应失效。 */
function closeRecords() { recordVersion++;records.value=[];recordTotal.value=0; }
/** 记录状态或页容量变化后回到第一页。 */
function searchRecords() { recordQuery.pageNumber=1;loadRecords(); }
/** 分页查询当前SKU，切换SKU、关闭抽屉或换店铺后忽略旧响应。 */
async function loadRecords() {
  if (!selected.value || !recordsVisible.value) return;
  const version=++recordVersion, skuId=selected.value.skuId || '', account=props.getSessionKey();
  recordLoading.value=true;recordError.value=false;
  try {
    const res=await /** @type {GoodsArrivalApi} */ (props.api).records(skuId,{...recordQuery,storeId:props.platform ? props.storeId : undefined});
    if (!alive || version!==recordVersion || !recordsVisible.value || account!==props.getSessionKey()) return;
    if (!res?.success) throw new Error('records');
    records.value=res.result?.records || [];recordTotal.value=res.result?.total || 0;
  } catch { if (alive && version===recordVersion) { records.value=[];recordTotal.value=0;recordError.value=true; } }
  finally { if (alive && version===recordVersion) recordLoading.value=false; }
}
/**
 * 打开补货抽屉，同一次网络重试保留请求凭据。
 * @param {GoodsArrivalSummaryVO} row SKU 汇总行
 */
function openRestock(row) { if(props.allowRestock===false || saving.value)return;if(loadedSession!==props.getSessionKey()){load();return;}restockSku.value={...row};quantity.value=1;requestId='';requestPayload='';restockVisible.value=true; }
/** 复用服务端幂等补货接口，失败保留输入和请求ID，成功刷新当前分页。 */
async function submitRestock() {
  if(props.allowRestock===false || saving.value || !restockSku.value)return;
  if(!Number.isInteger(quantity.value) || quantity.value<1){Message.warning('请输入增加的正整数库存');return;}
  if(loadedSession!==props.getSessionKey()){restockVisible.value=false;load();return;}
  const skuId=restockSku.value.skuId || '', payload=`${skuId}:${quantity.value}`, account=props.getSessionKey();
  if(payload!==requestPayload){requestId=`arrival-${Date.now()}-${Math.random().toString(36).slice(2)}`;requestPayload=payload;}
  saving.value=true;
  try{
    const res=await /** @type {GoodsArrivalApi} */ (props.api).restock(skuId,quantity.value,requestId);
    if(!alive || account!==props.getSessionKey())return;
    if(!res?.success)throw new Error(res?.message || '补货失败');
    Message.success('补货成功，到货提醒将异步处理');restockVisible.value=false;load();
    if(recordsVisible.value && selected.value?.skuId===skuId)loadRecords();
  }catch(e){
    const err = /** @type {{ message?: string } | null | undefined} */ (e);
    if(alive)Message.error(err?.message || '补货失败，请重试');
  }
  finally{if(alive)saving.value=false;}
}
/**
 * 按业务时区展示ISO登记时间，浏览器时区不影响结果；空值及无效时间显示占位。
 * @param {string | number | Date | null | undefined} value 原始时间值
 * @returns {string} 格式化后的本地时间字符串
 */
function formatTime(value) {
  if(value===null || value===undefined || value==='')return '—';
  const date=new Date(value);
  if(Number.isNaN(date.getTime()))return '—';
  return new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(date).replace(/\//g,'-');
}
/**
 * 展示登记状态，未知值保留便于发现新状态。
 * @param {string | undefined} status 状态枚举值
 * @returns {string} 状态中文展示文案
 */
function stateText(status){return states.find(item=>item.value===status)?.label || status || '—';}
/**
 * 区分等待补货与真正待发送，成功渠道不会因取消或另一渠道失败而改变含义。
 * @param {string | undefined} status 通知渠道状态
 * @param {GoodsArrivalRecordVO} row 登记记录行
 * @returns {string} 渠道状态中文展示文案
 */
function channelText(status,row){
  if(status && ['PENDING','RETRY'].includes(status)){
    if(row.status==='WAITING')return '等待补货';
    if(row.status==='CANCELLED')return '已取消';
    if(row.status==='INVALID')return '已失效';
  }
  /** @type {Record<string, string>} */
  const labels = {PENDING:'待发送',RETRY:'等待重试',SUCCESS:'已发送',FAILED:'发送失败',EXPIRED:'已过期',SKIPPED:'已跳过',SENDING:'发送中',UNKNOWN:'结果不确定'};
  return (status && labels[status]) || status || '—';
}
/**
 * 只有仍可执行的通知任务才展示下次重试时间。
 * @param {GoodsArrivalRecordVO & Record<string, any>} row 登记记录行
 * @param {string} channel 渠道前缀（如 notice）
 * @returns {string | false | undefined} 下次重试时间
 */
function retryTime(row,channel){return Boolean(row.status && ['PROCESSING','NOTIFIED'].includes(row.status))&&['PENDING','RETRY'].includes(row[`${channel}Status`])&&row[`${channel}NextAt`];}
watch(()=>props.storeId,()=>{recordsVisible.value=false;closeRecords();if(!saving.value)restockVisible.value=false;search();});
onMounted(load);
onBeforeUnmount(()=>{alive=false;listVersion++;recordVersion++;});
</script>

<style scoped>
.filter-form{display:flex;align-items:center;flex-wrap:wrap;gap:12px 16px}
.filter-form :deep(.el-form-item){margin:0}
.pagination-wrap{display:flex;justify-content:flex-end;overflow-x:auto}
.muted{color:#909399;font-size:12px;line-height:1.6}
.goods-cell{display:flex;align-items:center;gap:10px;word-break:break-word}
.goods-image{width:44px;height:44px;flex-shrink:0;border-radius:4px}
.arrival-error{margin-bottom:16px}
.record-actions{display:flex;gap:12px;margin:16px 0}
.record-product{margin:0 0 16px;word-break:break-word}
</style>
