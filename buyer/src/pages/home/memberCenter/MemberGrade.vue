<template>
  <div class="grade-page">
    <header class="page-head">
      <h1 class="page-title">我的等级</h1>
      <p class="page-sub">查看当前会员等级、专属权益与经验值成长进度</p>
    </header>

    <!-- 顶部等级卡 -->
    <section class="grade-card" aria-label="当前会员等级">
      <img
        v-if="currentGrade.gradeImage"
        class="grade-icon"
        :src="currentGrade.gradeImage"
        width="64"
        height="64"
        loading="lazy"
        decoding="async"
        alt=""
      />
      <div class="grade-info">
        <div class="grade-top-row">
          <div class="grade-name-group">
            <span class="grade-name">{{ currentGrade.gradeName || "暂无等级" }}</span>
            <span v-if="currentGradeBenefits.length" class="grade-benefit-count">
              当前已享 {{ currentGradeBenefits.length }} 项专属权益
            </span>
          </div>
          <div class="grade-exp">
            当前经验值 <span class="num">{{ formatInteger(currentExperience || 0) }}</span>
          </div>
        </div>

        <template v-if="nextGrade">
          <div class="grade-progress-head">
            <span class="grade-next">
              距 {{ nextGrade.gradeName }} 还差 <span class="num">{{ formatInteger(diffExperience) }}</span> 经验值
            </span>
            <span class="grade-ratio">
              {{ formatInteger(currentExperience || 0) }} / {{ formatInteger(nextGrade.requiredExperience || 0) }}
            </span>
          </div>
          <el-progress
            class="grade-progress"
            :percentage="progressPercent"
            :stroke-width="6"
            :show-text="false"
            color="#f0c46c"
          />
        </template>
        <div v-else class="grade-next">已达到当前最高会员等级</div>
      </div>
    </section>

    <!-- 会员权益 -->
    <MemberBenefitPanel
      :grade-details="gradeDetails"
      :current-grade-id="String(currentGradeId)"
    />

    <!-- 经验值任务与变动记录 -->
    <section class="grade-section">
      <div class="grade-tabs" role="tablist" aria-label="经验值信息">
        <button
          type="button"
          role="tab"
          class="grade-tab"
          :class="{ active: activeGradeTab === 'rules' }"
          :aria-selected="activeGradeTab === 'rules'"
          @click="activeGradeTab = 'rules'"
        >
          获取经验值方式
        </button>
        <button
          type="button"
          role="tab"
          class="grade-tab"
          :class="{ active: activeGradeTab === 'logs' }"
          :aria-selected="activeGradeTab === 'logs'"
          @click="activeGradeTab = 'logs'"
        >
          经验值记录
        </button>
      </div>

      <div v-show="activeGradeTab === 'rules'">
        <el-skeleton v-if="rulesLoading" :rows="4" animated />
        <empty v-else-if="!ruleList.length" _Title="暂无经验值获取规则" />
        <div v-else class="rule-list">
          <div
            v-for="row in ruleList"
            :key="row.ruleKey || row.id"
            class="rule-item"
          >
            <div class="rule-main">
              <div class="rule-top">
                <span class="rule-name">{{ row.ruleName || row.ruleKey || "-" }}</span>
                <span class="rule-status" :class="{ done: row.completed === true }">
                  {{ row.completed === true ? "已完成" : "未完成" }}
                </span>
              </div>
              <p class="rule-desc">{{ getRuleDesc(row.ruleKey) }}</p>
              <div class="rule-meta">
                <span>
                  单次获得
                  <strong class="meta-num">+{{ formatInteger(row.value == null ? 0 : row.value) }}</strong>
                </span>
                <span v-if="row.maxValue != null && Number(row.maxValue) > 0">
                  上限 <strong class="meta-num">{{ formatInteger(row.maxValue) }}</strong>
                </span>
                <span>
                  已获得
                  <strong
                    class="meta-num"
                    :class="Number(row.gainedExperience) > 0 ? 'is-accent' : 'is-zero'"
                  >
                    {{ formatInteger(row.gainedExperience == null ? 0 : row.gainedExperience) }}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div v-if="rulesDescription" class="rules-desc">{{ rulesDescription }}</div>
      </div>

      <div v-show="activeGradeTab === 'logs'">
        <el-skeleton v-if="logLoading" :rows="4" animated />
        <empty v-else-if="!logRecords.length" _Title="暂无经验值变动记录" />
        <div v-else class="log-list">
          <div class="log-head">
            <span>变动规则</span>
            <span>变动时间</span>
            <span>经验变动</span>
          </div>
          <div
            v-for="(row, index) in logRecords"
            :key="row.id || index"
            class="log-row"
          >
            <div class="log-rule">{{ getRuleName(row.ruleKey) }}</div>
            <div class="log-time">{{ row.createTime }}</div>
            <div
              class="log-point"
              :class="getLogDeltaSign(row) === '+' ? 'is-plus' : 'is-minus'"
            >
              {{ getLogDeltaSign(row) }}{{ formatInteger(getLogDeltaAbsValue(row)) }}
            </div>
          </div>
        </div>

        <div v-if="logTotal > 0" class="grade-pagination">
          <el-pagination
            v-model:current-page="params.pageNumber"
            v-model:page-size="params.pageSize"
            :total="logTotal"
            :page-sizes="[20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="changePage"
            @size-change="changePageSize"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { formatInteger } from "@lilishop/shared/utils/formatters";
import MemberBenefitPanel from "./MemberBenefitPanel.vue";
import { memberGradeCurrent, memberGradeList, memberGradeRules } from "@/api/member.js";

defineOptions({ name: "MemberGrade" });

const ruleList = ref([]);
const rulesLoading = ref(false);
const rulesDescription = ref("");
/** 接口返回 List MemberGradeDetailVO，每项 { grade, benefits } */
const gradeDetails = ref([]);
const gradeList = ref([]);
const currentGrade = ref({});
const currentExperience = ref(0);
const currentGradeId = ref("");
const selectedRuleKey = ref("");
const activeGradeTab = ref("rules");
const logLoading = ref(false);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
});
const experienceLogs = ref({});

const logRecords = computed(() => experienceLogs.value.records || []);
const logTotal = computed(() => Number(experienceLogs.value.total) || 0);

const rulesMap = computed(() => {
  const map = {};
  ruleList.value.forEach((item) => {
    map[item.ruleKey] = item.ruleName;
  });
  return map;
});

const sortedGradeList = computed(() => {
  const list = Array.isArray(gradeList.value) ? gradeList.value.slice() : [];
  list.sort((a, b) => {
    const sa = a && a.gradeSort != null ? Number(a.gradeSort) : 0;
    const sb = b && b.gradeSort != null ? Number(b.gradeSort) : 0;
    if (sa !== sb) return sa - sb;
    const ea = a && a.requiredExperience != null ? Number(a.requiredExperience) : 0;
    const eb = b && b.requiredExperience != null ? Number(b.requiredExperience) : 0;
    return ea - eb;
  });
  return list;
});

const currentGradeIndex = computed(() => {
  if (!currentGradeId.value) return -1;
  return sortedGradeList.value.findIndex((g) => g && g.id === currentGradeId.value);
});

const nextGrade = computed(() => {
  const idx = currentGradeIndex.value;
  if (idx < 0) return null;
  return sortedGradeList.value[idx + 1] || null;
});

const diffExperience = computed(() => {
  if (!nextGrade.value || nextGrade.value.requiredExperience == null) return 0;
  const diff = Number(nextGrade.value.requiredExperience) - Number(currentExperience.value || 0);
  return diff > 0 ? diff : 0;
});

/** 当前经验占下一级所需经验的百分比（无下一级时视为 100%） */
const progressPercent = computed(() => {
  if (!nextGrade.value || !nextGrade.value.requiredExperience) return 100;
  const required = Number(nextGrade.value.requiredExperience);
  if (!required || required <= 0) return 100;
  const percent = Math.round((Number(currentExperience.value || 0) / required) * 100);
  return Math.min(100, Math.max(0, percent));
});

/** 当前等级在列表详情中对应的启用权益（顺序与后台 benefits 一致） */
const currentGradeBenefits = computed(() => {
  const id = currentGradeId.value;
  if (!id || !Array.isArray(gradeDetails.value) || !gradeDetails.value.length) return [];
  const detail = gradeDetails.value.find((d) => d && d.grade && String(d.grade.id) === String(id));
  const list = detail && Array.isArray(detail.benefits) ? detail.benefits : [];
  return list.filter((b) => b && b.benefitState === "OPEN");
});

onMounted(() => {
  init();
});

/**
 * 并行初始化经验规则、等级权益列表与当前会员等级进度
 */
function init() {
  loadRules();
  loadGradeList();
  loadCurrent();
}

/**
 * 拉取经验值获取规则与规则说明
 */
function loadRules() {
  rulesLoading.value = true;
  memberGradeRules()
    .then((res) => {
      if (res && res.success) {
        const items = res.result && Array.isArray(res.result.items) ? res.result.items : [];
        rulesDescription.value = (res.result && res.result.description) || "";
        ruleList.value = items;
      }
    })
    .finally(() => {
      rulesLoading.value = false;
    });
}

/**
 * 拉取所有会员等级及其权益明细
 */
function loadGradeList() {
  memberGradeList().then((res) => {
    if (res && res.success) {
      const raw = Array.isArray(res.result) ? res.result : [];
      gradeDetails.value = raw
        .map((item) => {
          if (!item) return null;
          if (item.grade != null) {
            return {
              grade: item.grade,
              benefits: Array.isArray(item.benefits) ? item.benefits : [],
            };
          }
          return { grade: item, benefits: [] };
        })
        .filter(Boolean);
      gradeList.value = gradeDetails.value.map((d) => d.grade).filter(Boolean);
    } else {
      gradeDetails.value = [];
      gradeList.value = [];
    }
  });
}

/**
 * 拉取当前登录会员等级信息与经验变动分页记录
 */
function loadCurrent() {
  logLoading.value = true;
  const reqParams = {
    pageNumber: params.pageNumber,
    pageSize: params.pageSize,
  };
  if (selectedRuleKey.value) reqParams.ruleKey = selectedRuleKey.value;
  memberGradeCurrent(reqParams)
    .then((res) => {
      if (res && res.success && res.result) {
        currentGrade.value = res.result.grade || {};
        currentExperience.value = res.result.experience || 0;
        currentGradeId.value = res.result.gradeId || (currentGrade.value && currentGrade.value.id) || "";
        experienceLogs.value = res.result.experienceLogs || {};
      }
    })
    .finally(() => {
      logLoading.value = false;
    });
}

/**
 * 经验记录翻页回调
 * @param {number} val 目标页码
 */
function changePage(val) {
  params.pageNumber = val;
  loadCurrent();
}

/**
 * 经验记录修改每页条数回调
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageSize = val;
  params.pageNumber = 1;
  loadCurrent();
}

/**
 * 规则编码转规则名称
 * @param {string} ruleKey 规则键
 * @returns {string} 规则中文名称
 */
function getRuleName(ruleKey) {
  if (!ruleKey) return "-";
  return rulesMap.value[ruleKey] || ruleKey;
}

/**
 * 获取各经验规则的说明文案
 * @param {string} ruleKey 规则键
 * @returns {string} 规则说明
 */
function getRuleDesc(ruleKey) {
  const map = {
    CONSUME: "客户消费 1 元可获取经验值，向下取整",
    REGISTER: "会员注册成功后可获取经验值",
    SIGN_IN: "客户每日签到后可获取的经验值",
    COMMENT: "对已购买商品完成发表评价获取经验值；仅针对字数大于 30 字的评价发放",
    SHARE: "会员分享商城页面可获取的经验值",
    PROFILE: "完善个人基本信息可获得经验值，每个会员仅可获得一次",
    FOLLOW_STORE: "关注店铺可获得经验值，同一店铺仅首次关注可获得",
    BIND_WECHAT: "绑定微信成功后获得经验值，每个会员仅可获得一次",
    ADD_ADDRESS: "添加收货地址可获得经验值，每个会员仅可获得一次",
    SHARE_REGISTER: "邀请好友注册成功后可获得对应经验值奖励",
    SHARE_BUY: "邀请好友完成首笔购买后可获得对应经验值奖励",
  };
  if (!ruleKey) return "-";
  return map[ruleKey] || "-";
}

/**
 * 提取经验值变动记录的带符号原始数值
 * @param {object} row 记录行
 * @returns {number} 变动数值
 */
function getLogDeltaRaw(row) {
  if (!row) return 0;
  const candidate =
    row.variableExperience != null
      ? row.variableExperience
      : row.changeExperience != null
      ? row.changeExperience
      : row.experience != null
      ? row.experience
      : row.value;
  if (candidate == null) return 0;
  const num = Number(candidate);
  if (Number.isNaN(num)) return 0;
  if (row.type === "DECREASE") return -Math.abs(num);
  if (row.type === "INCREASE") return Math.abs(num);
  return num;
}

/**
 * 返回变动正负号
 * @param {object} row 记录行
 * @returns {string} '+' | '-'
 */
function getLogDeltaSign(row) {
  return getLogDeltaRaw(row) >= 0 ? "+" : "-";
}

/**
 * 返回变动绝对值
 * @param {object} row 记录行
 * @returns {number} 绝对值
 */
function getLogDeltaAbsValue(row) {
  return Math.abs(getLogDeltaRaw(row));
}
</script>

<style scoped lang="scss">
.grade-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-head {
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

.grade-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 28px;
  border-radius: 12px;
  background: linear-gradient(135deg, #2d3345 0%, #1b1f29 100%);
}

.grade-icon {
  width: 60px;
  height: 60px;
  object-fit: contain;
  flex-shrink: 0;
}

.grade-info {
  flex: 1;
  min-width: 0;
}

.grade-top-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.grade-name-group {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
}

.grade-name {
  color: #f3cc7a;
  font-size: 22px;
  font-weight: 600;
  line-height: 30px;
  letter-spacing: 0.02em;
}

.grade-benefit-count {
  color: rgba(243, 204, 122, 0.78);
  font-size: 13px;
  line-height: 20px;
}

.grade-exp {
  color: rgba(255, 255, 255, 0.72);
  font-size: 13px;
  line-height: 20px;
}

.grade-progress-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
}

.grade-next {
  color: rgba(255, 255, 255, 0.78);
  font-size: 13px;
  line-height: 20px;
}

.grade-ratio {
  color: rgba(255, 255, 255, 0.52);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.num {
  color: #f3cc7a;
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.grade-progress {
  margin-top: 8px;

  :deep(.el-progress-bar__outer) {
    background: rgba(255, 255, 255, 0.14);
  }
}

.grade-section {
  padding-top: 22px;
  border-top: 1px solid #eef0f3;
}

.grade-tabs {
  display: flex;
  gap: 28px;
  margin-bottom: 16px;
  border-bottom: 1px solid #eef0f3;
}

.grade-tab {
  position: relative;
  padding: 0 0 12px;
  border: 0;
  background: transparent;
  font-family: inherit;
  color: #6b7280;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: #14171f;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }

  &.active {
    color: $theme_color;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 2px;
      background: $theme_color;
    }
  }
}

.rule-item {
  padding: 16px 0;
  border-bottom: 1px solid #f0f2f5;

  &:first-child {
    padding-top: 4px;
  }

  &:last-child {
    border-bottom: none;
  }
}

.rule-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.rule-name {
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.rule-status {
  flex-shrink: 0;
  color: #8c929f;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;

  &.done {
    color: #15803d;
  }
}

.rule-desc {
  margin: 5px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.rule-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 8px;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.meta-num {
  margin-left: 4px;
  color: #14171f;
  font-weight: 600;

  &.is-accent {
    color: $theme_color;
  }

  &.is-zero {
    color: #8c929f;
    font-weight: 500;
  }
}

.rules-desc {
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 10px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  line-height: 1.75;
  white-space: pre-wrap;
  word-break: break-word;
}

.log-list {
  --log-cols: minmax(0, 1.5fr) 172px 116px;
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

.log-rule {
  color: #14171f;
  min-width: 0;
}

.log-time {
  text-align: center;
  color: #8c929f;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.log-point {
  text-align: right;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  &.is-plus {
    color: #15803d;
  }

  &.is-minus {
    color: $theme_color;
  }
}

.grade-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

@media (max-width: 640px) {
  .grade-card {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .grade-tab,
  .log-row {
    transition: none;
  }
}
</style>
