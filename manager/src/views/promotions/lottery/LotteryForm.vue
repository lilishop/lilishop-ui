<!-- 抽奖新建、草稿编辑与只读详情共用表单，统一奖池配置、选券与保存行为。作者 Bulbasaur，2026-11-15。 -->
<template>
  <div class="lottery-form">
    <el-form label-width="116px" class="base-info-item" :disabled="readOnly">
      <div class="section-header">
        <span class="section-indicator"></span>
        <span class="section-title">活动信息</span>
      </div>

      <div class="form-item-view">
        <el-form-item label="活动名称" required>
          <el-input v-model="form.name" maxlength="100" placeholder="请输入抽奖活动名称" clearable />
        </el-form-item>
        <el-form-item label="规则说明" required>
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            maxlength="2000"
            show-word-limit
            placeholder="请输入抽奖规则说明"
          />
        </el-form-item>
        <el-form-item label="参与方式" required>
          <el-select v-model="form.participationMode" @change="changeParticipation">
            <el-option label="免费抽奖" value="FREE" />
            <el-option label="积分抽奖" value="POINTS" />
          </el-select>
        </el-form-item>
        <el-form-item label="每日总次数" required>
          <el-input-number v-model="form.dailyLimit" :min="1" :max="100" :precision="0" :controls="false" />
        </el-form-item>
        <el-form-item v-if="form.participationMode !== 'FREE'" label="每次消耗积分" required>
          <el-input-number v-model="form.costPoints" :min="1" :max="1000000" :precision="0" :controls="false" />
        </el-form-item>
        <el-form-item label="开始时间" required>
          <el-date-picker
            v-model="form.startTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            :disabled-date="disablePastStartDate"
            placeholder="请选择开始时间"
            @change="useDefaultStart = false"
          />
        </el-form-item>
        <el-form-item label="结束时间" required>
          <el-date-picker
            v-model="form.endTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="请选择结束时间"
          />
        </el-form-item>
      </div>

      <div class="section-header-row section-header-spaced">
        <div class="section-header">
          <span class="section-indicator"></span>
          <span class="section-title">奖品配置</span>
        </div>
        <el-tag
          size="small"
          effect="light"
          class="mgmt-tabular"
          :type="totalPercent === 100 ? 'success' : 'warning'"
        >
          概率合计 {{ totalPercent }}% / 100%
        </el-tag>
      </div>

      <div class="form-item-view">
        <el-table :data="form.prizes" class="prize-table" border stripe empty-text="暂无奖项配置" style="width: 100%">
          <el-table-column type="index" label="奖项" width="60" align="center" />
          <el-table-column label="奖项名称" min-width="180">
            <template #default="{ row, $index }">
              <el-input
                v-model="row.name"
                maxlength="100"
                placeholder="展示名称"
                :aria-label="`奖项${$index + 1}名称`"
              />
            </template>
          </el-table-column>
          <el-table-column label="奖项类型" width="140">
            <template #default="{ row }">
              <el-select v-model="row.type" @change="changeType(row)">
                <el-option label="积分" value="POINTS" />
                <el-option label="平台优惠券" value="COUPON" />
                <el-option label="商品" value="GOODS" />
                <el-option label="谢谢参与" value="THANKS" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="百分比" width="118">
            <template #default="{ row }">
              <div class="prize-value">
                <el-input-number
                  :model-value="row.weight == null ? undefined : row.weight / 100"
                  :min="1"
                  :max="100"
                  :precision="0"
                  :step="1"
                  :controls="false"
                  @update:model-value="setPercentage(row, $event)"
                />
                <span>%</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="累计库存" width="112">
            <template #default="{ row }">
              <el-input-number
                v-if="row.type !== 'THANKS'"
                v-model="row.total"
                :min="1"
                :max="2147483647"
                :precision="0"
                :controls="false"
              />
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </el-table-column>
          <el-table-column label="奖励内容" min-width="210">
            <template #default="{ row, $index }">
              <div v-if="row.type === 'POINTS'" class="prize-value points-value">
                <el-input-number
                  v-model="row.points"
                  :min="1"
                  :max="1000000"
                  :precision="0"
                  :controls="false"
                />
                <span>积分</span>
              </div>
              <div v-else-if="row.type === 'COUPON'" class="prize-value">
                <span class="coupon-name" :title="row.couponName || row.couponId">
                  {{ row.couponName || row.couponId || '尚未选择' }}
                </span>
                <el-button v-if="!readOnly" link type="primary" @click="pick($index)">选择优惠券</el-button>
              </div>
              <div v-else-if="row.type === 'GOODS'" class="goods-reward">
                <span class="coupon-name" :title="[row.goodsName, row.goodsSpecs].filter(Boolean).join(' / ')">
                  {{ row.goodsName || '尚未选择' }}
                </span>
                <span v-if="row.goodsSpecs" class="goods-specs">{{ row.goodsSpecs }}</span>
                <el-button v-if="!readOnly" link type="primary" @click="pickGoods($index)">选择商品</el-button>
              </div>
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </el-table-column>
          <el-table-column v-if="!readOnly" label="操作" width="76" align="right" fixed="right">
            <template #default="{ $index }">
              <div class="mgmt-row-actions">
                <el-button
                  type="danger"
                  link
                  class="mgmt-action-link"
                  :disabled="form.prizes.length <= 2"
                  @click="form.prizes.splice($index, 1)"
                >
                  删除
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
        <div v-if="!readOnly" class="prize-actions">
          <el-button :disabled="form.prizes.length >= 8" @click="form.prizes.push(newPrize())">
            增加奖项（最多8项）
          </el-button>
        </div>
      </div>
    </el-form>

    <div v-if="showActions && !readOnly" class="form-actions">
      <el-button :disabled="saving" @click="emit('cancel')">取消</el-button>
      <el-button type="primary" :loading="saving" @click="save">保存草稿</el-button>
    </div>

    <el-dialog
      v-model="picker"
      title="选择一张平台活动券"
      width="90%"
      append-to-body
      align-center
      destroy-on-close
      :close-on-click-modal="false"
    >
      <CouponTemplate
        v-if="picker"
        ref="couponPicker"
        manualConfirm
        getType="ACTIVITY"
        promotionStatus="START"
        :selectedList="selected"
      />
      <template #footer>
        <el-button @click="picker = false">取消</el-button>
        <el-button type="primary" @click="confirmCoupon">确认</el-button>
      </template>
    </el-dialog>

    <LiliDialog
      ref="goodsSelector"
      :query-params="{ goodsType: 'PHYSICAL_GOODS', marketEnable: 'UPPER', authFlag: 'PASS' }"
      @selectedGoodsData="confirmGoods"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { ElMessage } from 'element-plus';
import CouponTemplate from '@/views/promotions/coupon/coupon.vue';
import LiliDialog from '@/components/lili-dialog';
import { saveLottery } from '@/api/lottery';

const props = defineProps({
  activity: { type: Object, default: null },
  showActions: { type: Boolean, default: true },
  readOnly: { type: Boolean, default: false },
});
const emit = defineEmits(['saved', 'cancel']);

// 新增展示最近一周；默认开始时间在提交时顺延，手动选择和已有草稿不自动修改。
const defaultStart = Math.ceil(Date.now() / 60000) * 60000;
const useDefaultStart = ref(!props.activity);
let defaultEndTime = formatBeijingTime(defaultStart + 7 * 24 * 60 * 60 * 1000);
const form = ref(
  props.activity
    ? JSON.parse(JSON.stringify(props.activity))
    : {
        name: '',
        description: '',
        participationMode: 'FREE',
        costPoints: 0,
        dailyLimit: 1,
        startTime: formatBeijingTime(defaultStart),
        endTime: formatBeijingTime(defaultStart + 7 * 24 * 60 * 60 * 1000),
        prizes: [newPrize(), { name: '谢谢参与', type: 'THANKS', weight: 9000, points: 0, total: 0 }],
      }
);
const totalPercent = computed(() => form.value.prizes.reduce((sum, p) => sum + (p.weight || 0), 0) / 100);
const saving = ref(false),
  picker = ref(false),
  couponPicker = ref(),
  selected = ref([]);
let pickIndex = 0,
  goodsIndex = 0;
const goodsSelector = ref();

/** 使用北京时间生成服务端约定的秒级时间文本，不依赖浏览器所在时区。 */
function formatBeijingTime(timestamp) {
  return new Date(timestamp + 8 * 60 * 60 * 1000).toISOString().slice(0, 19).replace('T', ' ');
}

/** 未手动修改的新建默认时间在保存时顺延，预留至少一分钟提交时间；自选结束时间保留。 */
function prepareDefaultTime() {
  if (!useDefaultStart.value) return;
  const start = Math.ceil((Date.now() + 60000) / 60000) * 60000;
  if (Date.parse(form.value.startTime.replace(' ', 'T') + '+08:00') >= start) return;
  form.value.startTime = formatBeijingTime(start);
  if (form.value.endTime === defaultEndTime) {
    defaultEndTime = formatBeijingTime(start + 7 * 24 * 60 * 60 * 1000);
    form.value.endTime = defaultEndTime;
  }
}

/** 禁选北京时间今天以前的日期；同日过去时刻仍由提交校验及后端拒绝。 */
function disablePastStartDate(date) {
  const day = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  return day < formatBeijingTime(Date.now()).slice(0, 10);
}

/** 创建积分奖草稿。 */
function newPrize() {
  return { name: '积分奖励', type: 'POINTS', weight: 1000, points: 10, total: 100 };
}

/** 切换奖项类型时清理无关值。 */
function changeType(p) {
  p.couponId = '';
  p.couponName = '';
  p.skuId = '';
  p.goodsName = '';
  p.goodsSpecs = '';
  p.goodsImage = '';
  p.points = p.type === 'POINTS' ? 10 : 0;
  p.total = p.type === 'THANKS' ? 0 : 100;
}

/** 切换参与方式时清理免费模式不适用的积分费用。 */
function changeParticipation(mode) {
  form.value.costPoints = mode === 'FREE' ? 0 : form.value.costPoints || 10;
}

/** 复用商品规格单选组件，回显当前规格，取消不修改奖项。 */
function pickGoods(index) {
  if (props.readOnly) return;
  goodsIndex = index;
  const p = form.value.prizes[index];
  goodsSelector.value.goodsData = p.skuId
    ? [{ id: p.skuId, goodsName: p.goodsName, simpleSpecs: p.goodsSpecs, thumbnail: p.goodsImage }]
    : [];
  goodsSelector.value.open('goods', true);
}

/** 确认一条商品规格，最终实物、店铺营业状态及销售资格由后端重新校验。 */
function confirmGoods(list) {
  if (props.readOnly) return;
  if (list.length !== 1) return ElMessage.warning('请选择一个商品规格');
  const sku = list[0],
    p = form.value.prizes[goodsIndex];
  p.skuId = sku.id || sku.skuId;
  p.goodsName = sku.goodsName;
  p.goodsSpecs = sku.simpleSpecs;
  p.goodsImage = sku.thumbnail;
}

/** 正整数百分比转换为万分点提交；清空保留为空，提交前再次拒绝小数或零概率。 */
function setPercentage(prize, value) {
  prize.weight = value == null || value === '' ? null : Number(value) * 100;
}

/** 打开既有优惠券选择组件并回显当前奖项。 */
function pick(index) {
  if (props.readOnly) return;
  pickIndex = index;
  const p = form.value.prizes[index];
  selected.value = p.couponId ? [{ id: p.couponId, couponName: p.couponName }] : [];
  picker.value = true;
}

/** 确认单张平台活动券，取消不会更改草稿。 */
function confirmCoupon() {
  const list = couponPicker.value?.getSelection() || [];
  if (list.length !== 1 || list[0].storeId !== '0') return ElMessage.warning('请选择一张平台活动券');
  form.value.prizes[pickIndex].couponId = list[0].id;
  form.value.prizes[pickIndex].couponName = list[0].couponName;
  picker.value = false;
}

/** 只读详情禁止提交；编辑时提示基础错误，全部业务约束由后端再次校验。 */
async function save() {
  if (props.readOnly || saving.value) return;
  const f = form.value;
  prepareDefaultTime();
  if (!f.name.trim() || !f.description.trim() || !f.startTime || !f.endTime || f.startTime >= f.endTime) {
    return ElMessage.warning('请完善名称、规则与有效时间');
  }
  if (Date.parse(f.startTime.replace(' ', 'T') + '+08:00') < Date.now()) {
    return ElMessage.warning('开始时间不能早于当前时间');
  }
  if (!Number.isInteger(f.dailyLimit) || f.dailyLimit < 1 || f.dailyLimit > 100) {
    return ElMessage.warning('每日总次数须为1至100的整数');
  }
  if (f.participationMode !== 'FREE' && (!Number.isInteger(f.costPoints) || f.costPoints < 1 || f.costPoints > 1000000)) {
    return ElMessage.warning('每次消耗须为1至1000000的整数积分');
  }
  if (f.prizes.some((p) => p.type === 'GOODS' && !p.skuId)) {
    return ElMessage.warning('请为商品奖选择规格');
  }
  if (f.prizes.some((p) => !Number.isInteger(p.weight) || p.weight < 100 || p.weight > 10000 || p.weight % 100 !== 0)) {
    return ElMessage.warning('百分比必须为1至100的正整数');
  }
  if (f.prizes.reduce((sum, p) => sum + p.weight, 0) !== 10000 || f.prizes.filter((p) => p.type === 'THANKS').length !== 1) {
    return ElMessage.warning('百分比须合计100%，且恰好有一个谢谢参与');
  }
  saving.value = true;
  try {
    const res = await saveLottery(f);
    if (res.success) {
      ElMessage.success('已保存草稿');
      emit('saved', res.result);
    }
  } catch {
    /* 保留草稿供修正或重试。 */
  } finally {
    saving.value = false;
  }
}

defineExpose({ save, saving });
</script>

<style lang="scss" scoped>
.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  .section-header {
    margin-bottom: 0;
  }
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;

  .section-indicator {
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background-color: var(--el-color-primary);
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.section-header-spaced {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.form-item-view {
  padding: 4px 0;
}

.lottery-form :deep(.el-input),
.lottery-form :deep(.el-select),
.lottery-form :deep(.el-date-editor) {
  width: 320px;
  max-width: 100%;
}

.lottery-form :deep(.el-textarea) {
  width: 520px;
  max-width: 100%;
}

.lottery-form :deep(.el-input-number) {
  width: 160px;
  max-width: 100%;
}

.lottery-form :deep(.el-input-number .el-input) {
  width: 100%;
}

.prize-table :deep(.el-input),
.prize-table :deep(.el-select),
.prize-table :deep(.el-input-number) {
  width: 100%;
}

.prize-value {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.prize-value > .el-input-number {
  flex: 1;
  min-width: 0;
}

.points-value > .el-input-number {
  flex: 0 0 88px;
  width: 88px;
}

.prize-value > .el-button {
  flex-shrink: 0;
}

.coupon-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.goods-reward {
  display: flex;
  flex-direction: column;
  min-width: 0;
  align-items: flex-start;
  gap: 4px;
}

.goods-reward .coupon-name {
  max-width: 100%;
}

.goods-specs {
  color: var(--el-text-color-secondary);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.prize-actions {
  margin: 14px 0 4px;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 12px 0 10px 116px;
}

.form-actions .el-button + .el-button {
  margin-left: 0;
}
</style>
