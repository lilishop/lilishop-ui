<!-- 平台抽奖活动独立管理页，配置活动、奖池与查询流水。作者 Bulbasaur，2026-11-14。 -->
<template>
  <div class="search lottery-page">
    <el-card shadow="never">
      <div class="lottery-tab-bar">
        <el-tabs v-model="mode" @tab-change="reset">
          <el-tab-pane label="抽奖活动" name="activities" />
          <el-tab-pane label="抽奖记录" name="records" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> {{ mode === 'activities' ? '个活动' : '条记录' }}
        </span>
      </div>
      <ListActionBar v-if="mode === 'activities'">
        <el-button type="primary" @click="edit()">新增抽奖活动</el-button>
      </ListActionBar>
      <el-alert v-if="failed" class="notice" type="error" title="加载失败" :closable="false">
        <el-button link type="primary" @click="load">重试</el-button>
      </el-alert>
      <el-table
        v-if="mode === 'activities'"
        v-loading="loading"
        :data="rows"
        row-key="id"
        border
        stripe
        empty-text="暂无抽奖活动"
        style="width: 100%"
      >
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.name || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="参与方式" width="136">
          <template #default="{ row }">{{ participationText(row) }}</template>
        </el-table-column>
        <el-table-column label="每日总次数" width="104" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row?.dailyLimit ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="活动时间" width="206">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">起</span>{{ row.startTime || "—" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">止</span>{{ row.endTime || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="活动状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag size="small" effect="light" :type="statusTagType(row)">{{ statusText(row) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="154" align="right" fixed="right">
          <template #default="{ row }">
            <div class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="view(row)">查看</el-button>
              <template v-if="!row.published">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              </template>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button
                link
                :type="row.enabled ? 'warning' : 'primary'"
                class="mgmt-action-link"
                :disabled="busy"
                @click="toggle(row)"
              >
                {{ row.enabled ? "下架" : "上架" }}
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <template v-else>
        <el-table
          v-loading="loading"
          :data="rows"
          row-key="id"
          border
          stripe
          empty-text="暂无抽奖记录"
          style="width: 100%"
        >
          <el-table-column prop="activityName" label="活动" min-width="140" show-overflow-tooltip>
            <template #default="{ row }">
              <span class="mgmt-cell-primary">{{ row?.activityName || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="memberId" label="会员ID" min-width="175" show-overflow-tooltip>
            <template #default="{ row }">
              <span class="mgmt-num-text is-muted">{{ row?.memberId || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="prizeName" label="结果" min-width="130" show-overflow-tooltip />
          <el-table-column label="发放积分" width="88" align="right">
            <template #default="{ row }">
              <span class="mgmt-num-text">{{ formatInteger(row?.points ?? 0) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="消耗积分" width="88" align="right">
            <template #default="{ row }">
              <span class="mgmt-num-text">{{ formatInteger(row?.consumedPoints ?? 0) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="领奖状态" width="96" align="center">
            <template #default="{ row }">
              <el-tag v-if="row?.claim" size="small" effect="light" :type="claimStatusTagType(row.claim.status)">
                {{ claimStatusText(row.claim.status) }}
              </el-tag>
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </el-table-column>
          <el-table-column label="抽奖时间" width="166" align="center">
            <template #default="{ row }">
              <span v-if="row?.createTime" class="mgmt-time-text">{{ row.createTime }}</span>
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="76" align="right" fixed="right">
            <template #default="{ row }">
              <div class="mgmt-row-actions">
                <el-button
                  v-if="row?.claim"
                  link
                  type="primary"
                  class="mgmt-action-link"
                  @click="openClaim(row.claim)"
                >
                  {{ row.claim.status === "PENDING_SHIPMENT" ? "发货" : "查看" }}
                </el-button>
                <span v-else class="mgmt-empty-dash">—</span>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="pageNumber"
          v-model:page-size="pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="load"
          @size-change="reset"
        />
      </div>
    </el-card>
    <el-drawer
      v-model="drawer"
      :title="readOnly ? '抽奖活动详情' : '编辑抽奖草稿'"
      size="min(850px, 100vw)"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
      class="mgmt-form-drawer"
    >
      <LotteryForm v-if="drawer" ref="editor" :activity="editingActivity" :read-only="readOnly" :show-actions="false" @saved="edited" />
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button :disabled="editor?.saving" @click="drawer = false">{{ readOnly ? "关闭" : "取消" }}</el-button>
          <el-button v-if="!readOnly" type="primary" :loading="editor?.saving" @click="editor?.save()">保存草稿</el-button>
        </div>
      </template>
    </el-drawer>
    <el-drawer
      v-model="claimDrawer"
      title="商品领奖详情"
      size="min(640px, 100vw)"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
      :before-close="closeClaim"
      class="mgmt-form-drawer"
    >
      <template v-if="currentClaim">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="活动">{{ currentClaim.activityName }}</el-descriptions-item>
          <el-descriptions-item label="奖品">{{ currentClaim.prizeName }}</el-descriptions-item>
          <el-descriptions-item v-if="currentClaim.orderSn" label="奖品订单">{{ currentClaim.orderSn }}</el-descriptions-item>
          <el-descriptions-item label="所属店铺">{{ currentClaim.storeName }}</el-descriptions-item>
          <el-descriptions-item label="商家应结">￥{{ Number(currentClaim.settlementPrice || 0).toFixed(2) }}（平台承担）</el-descriptions-item>
          <el-descriptions-item label="结算状态">{{ currentClaim.settlementFlowId ? "已入账，按店铺账期结算" : "待确认收货后入账" }}</el-descriptions-item>
          <el-descriptions-item label="商品">{{ currentClaim.goodsName }} {{ currentClaim.goodsSpecs }}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ claimStatusText(currentClaim.status) }}</el-descriptions-item>
          <el-descriptions-item label="领奖截止时间">{{ currentClaim.deadline }}</el-descriptions-item>
          <template v-if="currentClaim.receiverName">
            <el-descriptions-item label="收件人">{{ currentClaim.receiverName }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ currentClaim.receiverMobile }}</el-descriptions-item>
            <el-descriptions-item label="收货地址">{{ currentClaim.addressPath }} {{ currentClaim.addressDetail }}</el-descriptions-item>
          </template>
          <template v-if="currentClaim.logisticsNo">
            <el-descriptions-item label="物流公司">{{ currentClaim.logisticsName }}</el-descriptions-item>
            <el-descriptions-item label="运单号">{{ currentClaim.logisticsNo }}</el-descriptions-item>
            <el-descriptions-item label="发货时间">{{ currentClaim.shippedAt }}</el-descriptions-item>
          </template>
          <el-descriptions-item v-if="currentClaim.receivedAt" label="收货时间">{{ currentClaim.receivedAt }}</el-descriptions-item>
        </el-descriptions>
        <el-form v-if="currentClaim.status === 'PENDING_SHIPMENT' && currentClaim.orderSn" label-width="100px" class="ship-form" :disabled="shipping">
          <el-form-item label="物流公司" required>
            <el-select v-model="shipForm.logisticsId" :loading="companiesLoading" placeholder="请选择物流公司">
              <el-option v-for="company in companies" :key="company.id" :label="company.name" :value="company.id" />
            </el-select>
            <el-button v-if="companiesFailed" link type="primary" @click="loadCompanies">加载失败，重试</el-button>
          </el-form-item>
          <el-form-item label="运单号" required>
            <el-input v-model="shipForm.logisticsNo" maxlength="64" placeholder="填写运单号" />
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button :disabled="shipping" @click="claimDrawer = false">关闭</el-button>
          <el-button v-if="currentClaim?.status === 'PENDING_SHIPMENT' && currentClaim.orderSn" type="primary" :loading="shipping" @click="ship">确认发货</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';
import LotteryForm from './LotteryForm.vue';
import ListActionBar from '@/components/list-action-bar.vue';
import { listLottery, setLotteryStatus, listLotteryRecords, shipLotteryPrize } from '@/api/lottery';
import { getLogisticsPage } from '@/api/logistics';
import { formatInteger } from '@/utils/formatters';
const mode = ref('activities'), rows = ref([]), total = ref(0), pageNumber = ref(1);
const pageSize = ref(20);
const loading = ref(false), failed = ref(false), drawer = ref(false), busy = ref(false);
const editingActivity = ref(null), editor = ref(), router = useRouter();
const readOnly = ref(false);
const claimDrawer = ref(false), currentClaim = ref(null), shipping = ref(false), companies = ref([]), companiesLoading = ref(false), companiesFailed = ref(false);
const shipForm = ref({ logisticsId: '', logisticsNo: '' });
let companyVersion = 0;
let version = 0;
/** 查询当前筛选，旧响应不得覆盖新视图。 */
async function load() {
  const current = ++version; loading.value = true; failed.value = false;
  try {
    const res = await (mode.value === 'activities' ? listLottery : listLotteryRecords)({ pageNumber: pageNumber.value, pageSize: pageSize.value });
    if (current !== version) return;
    if (!res.success) throw new Error(res.message);
    rows.value = res.result.records || []; total.value = res.result.total || 0;
  } catch { if (current === version) { failed.value = true; rows.value = []; total.value = 0; } }
  finally { if (current === version) loading.value = false; }
}
/** 重置分页再加载。 */
function reset() { pageNumber.value = 1; rows.value = []; load(); }
/** 新增进入独立页面；已有草稿复用同一表单在抽屉编辑，取消不修改列表。 */
function edit(row) {
  if (!row) { router.push({ name: 'add-lottery-activity' }); return; }
  readOnly.value = false; editingActivity.value = row; drawer.value = true;
}
/** 所有状态的活动均可查看，复用表单只读展示且不提供保存入口。 */
function view(row) { readOnly.value = true; editingActivity.value = row; drawer.value = true; }
/** 草稿编辑成功后关闭抽屉并刷新列表。 */
function edited() { drawer.value = false; load(); }
/** 发布前明确冻结规则，避免误上架。 */
async function toggle(row) {
  if (busy.value) return;
  try { await ElMessageBox.confirm(row.enabled ? '下架后停止新抽奖，已发奖励保留。' : '确认上架？首次发布后活动规则和奖池不可修改。', '每日抽奖'); } catch { return; }
  busy.value = true;
  try { const res = await setLotteryStatus(row.id, !row.enabled); if (res.success) await load(); } catch { /* 请求封装展示错误。 */ } finally { busy.value = false; }
}
/** 上下架与北京时间活动区间共同决定展示状态。 */
function statusText(row) {
  if (!row.enabled) return row.published ? '已下架' : '草稿';
  const now = Date.now();
  if (now < Date.parse(row.startTime.replace(' ', 'T') + '+08:00')) return '未开始';
  return now >= Date.parse(row.endTime.replace(' ', 'T') + '+08:00') ? '已结束' : '进行中';
}
/** 与现有营销列表一致，用状态标签区分进行中、待开始和停止活动。 */
function statusTagType(row) {
  const status = statusText(row);
  return status === '进行中' ? 'success' : status === '未开始' ? 'warning' : 'info';
}
/** 活动列表展示免费或积分参与方式，详细配置在查看页展示。 */
function participationText(row) { return row.participationMode === 'POINTS' ? row.costPoints + '积分/次' : '免费抽奖'; }
/** 领奖状态使用运营可读的名称。 */
function claimStatusText(status) { return { PENDING_ADDRESS: '待填地址', PENDING_SHIPMENT: '待发货', SHIPPED: '已发货', COMPLETED: '已收货', EXPIRED: '已过期' }[status] || status; }
function claimStatusTagType(status) { return { PENDING_ADDRESS: 'info', PENDING_SHIPMENT: 'warning', SHIPPED: 'primary', COMPLETED: 'success', EXPIRED: 'danger' }[status] || 'info'; }
/** 深拷贝本次领奖快照，复用现有物流公司列表。 */
function openClaim(claim) { if (shipping.value) return; currentClaim.value = JSON.parse(JSON.stringify(claim)); shipForm.value = { logisticsId: '', logisticsNo: '' }; claimDrawer.value = true; if (claim.status === 'PENDING_SHIPMENT') loadCompanies(); }
/** 查询启用物流公司，旧抽屉响应不得覆盖新状态。 */
async function loadCompanies() { const token = ++companyVersion; companiesLoading.value = true; companiesFailed.value = false; try { const res = await getLogisticsPage({ pageNumber: 1, pageSize: 200, disabled: 'OPEN' }); if (token !== companyVersion) return; if (!res.success) throw new Error(); companies.value = (res.result.records || res.result || []).filter(item => item.disabled === 'OPEN'); } catch { if (token === companyVersion) companiesFailed.value = true; } finally { if (token === companyVersion) companiesLoading.value = false; } }
/** 发货失败保留输入，后端状态锁及相同物流防重。 */
async function ship() { if (shipping.value || !currentClaim.value) return; if (!shipForm.value.logisticsId || !/^[A-Za-z0-9-]{1,64}$/.test(shipForm.value.logisticsNo)) return ElMessage.warning('请选择物流公司并填写有效运单号'); shipping.value = true; try { const res = await shipLotteryPrize(currentClaim.value.id, shipForm.value); if (res.success) { currentClaim.value = res.result; ElMessage.success('发货成功'); await load(); } } catch { /* 保留物流输入供重试。 */ } finally { shipping.value = false; } }
/** 发货时禁止关闭，防止旧请求覆盖另一条奖品。 */
function closeClaim(done) { if (shipping.value) return; companyVersion++; done(); }
onMounted(load);
onBeforeUnmount(() => { version++; companyVersion++; });
</script>
<style lang="scss" scoped>
.lottery-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--el-border-color-lighter);

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }
}
.notice { margin: 16px 0; }
.ship-form { margin-top: 24px; }
.ship-form :deep(.el-input), .ship-form :deep(.el-select) { width: 260px; max-width: 100%; }
</style>
