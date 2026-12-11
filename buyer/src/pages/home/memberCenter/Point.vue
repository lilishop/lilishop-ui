<template>
  <div class="point-page">
    <header class="page-head">
      <div class="page-head-copy">
        <h1 class="page-title">我的积分</h1>
        <p class="page-sub">查看当前可用积分与积分变动明细</p>
      </div>
      <button type="button" class="mall-link" @click="goPointMall">逛积分商城 ›</button>
    </header>

    <section class="point-summary" aria-label="积分概览">
      <div class="point-stat">
        <span class="stat-label">可用积分</span>
        <span class="stat-value is-primary">{{ formatInteger(availablePoint) }}</span>
      </div>
      <div class="point-stat">
        <span class="stat-label">累计获得</span>
        <span class="stat-value">{{ formatInteger(totalPoint) }}</span>
      </div>
      <div class="point-stat">
        <span class="stat-label">累计已用</span>
        <span class="stat-value is-muted">{{ formatInteger(usedPoint) }}</span>
      </div>
    </section>

    <section class="log-section">
      <div class="section-head">
        <h2 class="section-title">积分明细</h2>
        <span v-if="!loading && total > 0" class="section-count">共 {{ total }} 条记录</span>
      </div>

      <el-skeleton v-if="loading" :rows="5" animated />
      <el-empty v-else-if="queryFailed" description="加载积分明细失败，请重试">
        <el-button type="primary" size="small" @click="getHistory">重新加载</el-button>
      </el-empty>
      <empty v-else-if="!records.length" _Title="暂无积分变动记录" />

      <div v-else class="log-list">
        <div class="log-head">
          <span>变动说明</span>
          <span>变动时间</span>
          <span>积分变化</span>
        </div>
        <div
          v-for="(row, index) in records"
          :key="row.id || index"
          class="log-row"
        >
          <div class="log-content">{{ row.content }}</div>
          <div class="log-time">{{ row.createTime }}</div>
          <div class="log-point" :class="row.pointType === 'INCREASE' ? 'is-plus' : 'is-minus'">
            {{ row.pointType === "INCREASE" ? "+" : "-" }}{{ formatInteger(row.variablePoint ?? 0) }}
          </div>
        </div>
      </div>

      <div v-if="total > 0" class="point-pagination">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { formatInteger } from "@lilishop/shared/utils/formatters";
import { memberPoint, memberPointHistory } from "@/api/member.js";

defineOptions({ name: "Point" });

const router = useRouter();

const logData = ref({ records: [], total: 0 });
const pointObj = ref({});
const loading = ref(false);
const queryFailed = ref(false);
let listRequestVersion = 0;
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
});

const records = computed(() => logData.value.records || []);
const total = computed(() => Number(logData.value.total) || 0);
const availablePoint = computed(() => Number(pointObj.value.point) || 0);
const totalPoint = computed(() => Number(pointObj.value.totalPoint) || 0);
const usedPoint = computed(() => Math.max(0, totalPoint.value - availablePoint.value));

/**
 * 拉取积分历史明细分页列表
 */
function getHistory() {
  const version = ++listRequestVersion;
  loading.value = true;
  queryFailed.value = false;
  memberPointHistory({ ...params })
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res && res.success && res.result) {
        logData.value = {
          records: (res.result.records || []).filter((item) => item != null),
          total: Number(res.result.total) || 0,
        };
      } else {
        logData.value = { records: [], total: 0 };
      }
    })
    .catch(() => {
      if (version !== listRequestVersion) return;
      queryFailed.value = true;
      logData.value = { records: [], total: 0 };
    })
    .finally(() => {
      if (version === listRequestVersion) {
        loading.value = false;
      }
    });
}

/**
 * 拉取会员积分账户汇总（可用积分与累计获得）
 */
function getPoint() {
  memberPoint().then((res) => {
    if (res && res.success && res.result) {
      pointObj.value = res.result;
    }
  });
}

/**
 * 跳转至积分商城
 */
function goPointMall() {
  router.push({ name: "PointMall" });
}

/**
 * 翻页回调
 * @param {number} val 目标页码
 */
function changePage(val) {
  params.pageNumber = val;
  getHistory();
}

/**
 * 修改每页条数回调
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageSize = val;
  params.pageNumber = 1;
  getHistory();
}

onMounted(() => {
  getHistory();
  getPoint();
});
</script>

<style lang="scss" scoped>
.point-page {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.page-title {
  margin: 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.mall-link {
  border: none;
  background: transparent;
  padding: 2px 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  color: #5a606c;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.point-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.point-stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px;
  border-radius: 10px;
  background: #f7f8fa;
}

.stat-label {
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.stat-value {
  color: #14171f;
  font-size: 26px;
  font-weight: 600;
  line-height: 32px;
  font-variant-numeric: tabular-nums;

  &.is-primary {
    color: $theme_color;
  }

  &.is-muted {
    color: #5a606c;
  }
}

.log-section {
  padding-top: 20px;
  border-top: 1px solid #eef0f3;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.section-title {
  margin: 0;
  color: #14171f;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.section-count {
  color: #8c929f;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.log-list {
  --log-cols: minmax(0, 1.6fr) 172px 116px;
}

.log-head,
.log-row {
  display: grid;
  grid-template-columns: var(--log-cols);
  column-gap: 16px;
  align-items: center;
}

.log-head {
  padding: 10px 14px;
  margin-bottom: 4px;
  border-radius: 8px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;

  span:nth-child(2) {
    text-align: center;
  }

  span:nth-child(3) {
    text-align: right;
  }
}

.log-row {
  padding: 14px;
  border-bottom: 1px solid #f0f2f5;
  border-radius: 8px;
  font-size: 14px;
  line-height: 22px;
  transition: background-color 0.16s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #fafbfc;
  }
}

.log-content {
  min-width: 0;
  color: #14171f;
  white-space: pre-wrap;
  word-break: break-word;
}

.log-time {
  text-align: center;
  color: #8c929f;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.log-point {
  text-align: right;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  &.is-plus {
    color: #15803d;
  }

  &.is-minus {
    color: $theme_color;
  }
}

.point-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

@media (max-width: 768px) {
  .point-summary {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mall-link,
  .log-row {
    transition: none;
  }
}
</style>
