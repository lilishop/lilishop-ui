<!-- 客户列表与分群共用的有赞风格条件编辑器：左侧且/或连接线 + 一行一句紧凑排布 + 数值直观比较。@author Bulbasaur @since 2026-11-27 -->
<template>
  <div ref="editor" class="rule-editor">
    <div class="rule-header">
      <div class="rule-header-left">
        <span class="rule-header-text">满足以下</span>
        <el-radio-group :model-value="modelValue.match" size="small" aria-label="条件组合方式" @update:model-value="setMatch">
          <el-radio-button value="AND">全部条件（且）</el-radio-button>
          <el-radio-button value="OR">任一条件（或）</el-radio-button>
        </el-radio-group>
      </div>
      <span class="rule-count" aria-live="polite">{{ modelValue.conditions.length }} / 20 项</span>
    </div>

    <div v-if="!modelValue.conditions.length" class="rule-empty">
      点击下方「添加条件」，或从推荐模板快速生成筛选规则。
    </div>

    <div v-else class="rule-list-wrap" :class="{ 'has-rail': modelValue.conditions.length > 1 }">
      <div v-if="modelValue.conditions.length > 1" class="rule-logic-rail">
        <button
          type="button"
          class="rule-logic-toggle"
          :class="modelValue.match === 'OR' ? 'is-or' : 'is-and'"
          :title="`点击切换为${modelValue.match === 'OR' ? '且（全部满足）' : '或（任一满足）'}`"
          @click="setMatch(modelValue.match === 'OR' ? 'AND' : 'OR')"
        >
          {{ modelValue.match === "OR" ? "或" : "且" }}
        </button>
      </div>

      <div class="rule-rows">
        <div v-for="(condition, index) in modelValue.conditions" :key="conditionKey(condition)" class="rule-line">
          <!-- 1. 客户特征（按维度分组） -->
          <el-select
            :id="`${conditionKey(condition)}-field`"
            v-model="condition.field"
            class="rule-col-field"
            aria-label="客户特征"
            @change="resetField(condition)"
          >
            <el-option-group v-for="group in fieldGroups" :key="group.label" :label="group.label">
              <el-option v-for="field in group.options" :key="field.value" :label="field.label" :value="field.value" />
            </el-option-group>
          </el-select>

          <!-- 2. 交易周期（仅交易次数/金额） -->
          <el-select
            v-if="definition(condition).period"
            :id="`${conditionKey(condition)}-period`"
            v-model="condition.period"
            class="rule-col-period"
            aria-label="交易周期"
          >
            <el-option label="累计" :value="0" />
            <el-option v-for="days in [30, 90, 365]" :key="days" :label="`近${days}天`" :value="days" />
          </el-select>

          <!-- 3. 匹配方式（数值字段提供 大于等于/小于等于/等于/介于 四种直观模式，底层映射为 BETWEEN） -->
          <el-select
            v-if="definition(condition).type === 'number'"
            :id="`${conditionKey(condition)}-operator`"
            :model-value="numericMode(condition)"
            class="rule-col-op"
            aria-label="比较方式"
            @update:model-value="setNumericMode(condition, $event)"
          >
            <el-option label="大于等于" value="GTE" />
            <el-option label="小于等于" value="LTE" />
            <el-option label="等于" value="EQ" />
            <el-option label="介于" value="BETWEEN" />
          </el-select>
          <el-select
            v-else
            :id="`${conditionKey(condition)}-operator`"
            v-model="condition.operator"
            class="rule-col-op"
            aria-label="匹配方式"
            @change="resetOperator(condition)"
          >
            <el-option v-for="op in definition(condition).ops" :key="op" :label="operatorLabels[op]" :value="op" />
          </el-select>

          <!-- 4. 条件值 -->
          <div class="rule-col-value">
            <!-- 分类多选 -->
            <el-select
              v-if="['groups', 'tags', 'grades'].includes(definition(condition).type)"
              :id="`${conditionKey(condition)}-value`"
              v-model="condition.values"
              multiple
              collapse-tags
              collapse-tags-tooltip
              filterable
              placeholder="请选择"
            >
              <el-option
                v-for="item in choices[definition(condition).type] || []"
                :key="item.id"
                :label="item.name"
                :value="String(item.id)"
              />
            </el-select>

            <!-- 日期范围 -->
            <el-date-picker
              v-else-if="condition.operator === 'BETWEEN' && definition(condition).type === 'date'"
              :id="[`${conditionKey(condition)}-value`, `${conditionKey(condition)}-end`]"
              v-model="condition.values"
              type="daterange"
              value-format="YYYY-MM-DD"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
            />

            <!-- 数值：介于 -->
            <div
              v-else-if="definition(condition).type === 'number' && numericMode(condition) === 'BETWEEN'"
              class="rule-range"
              role="group"
              :aria-label="`${definition(condition).label}范围`"
            >
              <el-input
                :id="`${conditionKey(condition)}-value`"
                :model-value="condition.values?.[0]"
                :inputmode="condition.field === 'AMOUNT' ? 'decimal' : 'numeric'"
                autocomplete="off"
                placeholder="最小值"
                @update:model-value="setValue(condition, 0, $event)"
              />
              <span class="rule-range-sep" aria-hidden="true">~</span>
              <el-input
                :model-value="condition.values?.[1]"
                :inputmode="condition.field === 'AMOUNT' ? 'decimal' : 'numeric'"
                autocomplete="off"
                placeholder="最大值"
                @update:model-value="setValue(condition, 1, $event)"
              >
                <template v-if="definition(condition).unit" #append>{{ definition(condition).unit }}</template>
              </el-input>
            </div>

            <!-- 数值：单值（大于等于 / 小于等于 / 等于） -->
            <el-input
              v-else-if="definition(condition).type === 'number'"
              :id="`${conditionKey(condition)}-value`"
              :model-value="numericSingleValue(condition)"
              :inputmode="condition.field === 'AMOUNT' ? 'decimal' : 'numeric'"
              autocomplete="off"
              :placeholder="condition.field === 'AMOUNT' ? '请输入金额' : '请输入数值'"
              @update:model-value="setNumericSingleValue(condition, $event)"
            >
              <template v-if="definition(condition).unit" #append>{{ definition(condition).unit }}</template>
            </el-input>

            <!-- 生日指定月份 -->
            <el-select
              v-else-if="condition.operator === 'MONTH'"
              :id="`${conditionKey(condition)}-value`"
              :model-value="condition.values?.[0]"
              placeholder="选择月份"
              @update:model-value="setValue(condition, 0, $event)"
            >
              <el-option v-for="m in 12" :key="m" :label="`${m} 月`" :value="String(m)" />
            </el-select>

            <!-- 无需填写（本月 / 从未发生） -->
            <span v-else-if="['NEVER', 'CURRENT'].includes(condition.operator)" class="rule-value-note">
              {{ condition.operator === "CURRENT" ? "随当前自然月自动更新" : "无需填写" }}
            </span>

            <!-- 相对天数（最近 N 天 / 超过 N 天） -->
            <el-input
              v-else
              :id="`${conditionKey(condition)}-value`"
              :model-value="condition.values?.[0]"
              inputmode="numeric"
              autocomplete="off"
              placeholder="例如 30"
              @update:model-value="setValue(condition, 0, $event)"
            >
              <template #append>天</template>
            </el-input>
          </div>

          <el-button
            link
            type="danger"
            class="rule-remove"
            :aria-label="`移除条件${index + 1}：${definition(condition).label}`"
            @click="remove(index)"
          >
            移除
          </el-button>
        </div>
      </div>
    </div>

    <div class="rule-footer">
      <el-button :disabled="modelValue.conditions.length >= 20" @click="add">+ 添加条件</el-button>
      <span class="rule-help">分组和标签实时读取，交易数据按每日批次更新，默认排除禁用及注销客户。</span>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from "vue";
import { fields, fieldGroups, operatorLabels, OPEN_UPPER_BOUND } from "@/api/member-classification";

const props = defineProps({ modelValue: { type: Object, required: true }, choices: { type: Object, default: () => ({}) } });
const emit = defineEmits(["update:modelValue"]);
const editor = ref(null);
const conditionIds = new WeakMap();
const numericModes = new WeakMap();
let sequence = 0;
const instancePrefix = `rule-${Math.random().toString(36).slice(2, 9)}`;

/** 为每条条件分配稳定 key，移除中间项时不复用其他行状态。 */
function conditionKey(condition) {
  if (!conditionIds.has(condition)) conditionIds.set(condition, `${instancePrefix}-${++sequence}`);
  return conditionIds.get(condition);
}

function definition(condition) {
  return fields.find(item => item.value === condition.field) || fields[0];
}

/** 根据后端 BETWEEN 上下限推导当前数值比较模式（GTE/LTE/EQ/BETWEEN），并记忆用户的显式选择。 */
function numericMode(condition) {
  if (numericModes.has(condition)) return numericModes.get(condition);
  const lo = String(condition.values?.[0] ?? "");
  const hi = String(condition.values?.[1] ?? "");
  let inferred = "BETWEEN";
  if (hi && Number(hi) >= Number(OPEN_UPPER_BOUND)) inferred = "GTE";
  else if (lo !== "" && lo === hi) inferred = "EQ";
  else if (lo === "0" && hi !== "" && Number(hi) > 0 && Number(hi) < Number(OPEN_UPPER_BOUND)) inferred = "BETWEEN";
  numericModes.set(condition, inferred);
  return inferred;
}

function numericSingleValue(condition) {
  const mode = numericMode(condition);
  return mode === "LTE" ? (condition.values?.[1] ?? "") : (condition.values?.[0] ?? "");
}

function setNumericMode(condition, mode) {
  const current = numericSingleValue(condition) || "0";
  numericModes.set(condition, mode);
  condition.operator = "BETWEEN";
  if (mode === "GTE") condition.values = [current, OPEN_UPPER_BOUND];
  else if (mode === "LTE") condition.values = ["0", current];
  else if (mode === "EQ") condition.values = [current, current];
  else condition.values = [current, current === "0" ? "100" : current];
}

function setNumericSingleValue(condition, value) {
  const mode = numericMode(condition);
  condition.operator = "BETWEEN";
  if (mode === "GTE") condition.values = [value, OPEN_UPPER_BOUND];
  else if (mode === "LTE") condition.values = ["0", value];
  else condition.values = [value, value];
}

function resetField(condition) {
  const def = definition(condition);
  condition.operator = def.ops[0];
  condition.period = 0;
  numericModes.delete(condition);
  if (def.type === "number") {
    numericModes.set(condition, "GTE");
    condition.values = ["1", OPEN_UPPER_BOUND];
  } else if (condition.operator === "RECENT") {
    condition.values = ["30"];
  } else {
    condition.values = [];
  }
}

function resetOperator(condition) {
  if (condition.operator === "MONTH") condition.values = [String(new Date().getMonth() + 1)];
  else if (["RECENT", "BEFORE"].includes(condition.operator)) condition.values = ["30"];
  else condition.values = [];
}

function setValue(condition, index, value) {
  if (!Array.isArray(condition.values)) condition.values = [];
  condition.values[index] = value;
}

function setMatch(match) {
  emit("update:modelValue", { ...props.modelValue, match });
}

async function add() {
  const item = { field: "AMOUNT", operator: "BETWEEN", values: ["100", OPEN_UPPER_BOUND], period: 0 };
  numericModes.set(item, "GTE");
  emit("update:modelValue", { ...props.modelValue, conditions: [...props.modelValue.conditions, item] });
  await nextTick();
  editor.value?.querySelector(".rule-line:last-of-type input")?.focus();
}

async function remove(index) {
  emit("update:modelValue", { ...props.modelValue, conditions: props.modelValue.conditions.filter((_, i) => i !== index) });
  await nextTick();
  const rows = editor.value?.querySelectorAll(".rule-line");
  (rows?.[Math.min(index, rows.length - 1)]?.querySelector("input") || editor.value?.querySelector(".rule-footer button"))?.focus();
}
</script>

<style scoped>
.rule-editor { width: 100%; min-width: 0; }
.rule-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 12px; }
.rule-header-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.rule-header-text { font-size: 13px; color: var(--el-text-color-regular); }
.rule-count { font-size: 12px; color: var(--el-text-color-secondary); font-variant-numeric: tabular-nums; }
.rule-empty { padding: 18px 16px; margin-bottom: 12px; border: 1px dashed var(--el-border-color); border-radius: 6px; font-size: 13px; line-height: 1.6; color: var(--el-text-color-secondary); text-align: center; }

.rule-list-wrap { display: flex; align-items: stretch; margin-bottom: 12px; }
.rule-logic-rail { position: relative; width: 34px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; margin-right: 8px; }
.rule-logic-rail::before { content: ""; position: absolute; left: 50%; top: 18px; bottom: 18px; width: 14px; border-left: 1.5px solid var(--el-border-color-darker); border-top: 1.5px solid var(--el-border-color-darker); border-bottom: 1.5px solid var(--el-border-color-darker); border-radius: 4px 0 0 4px; pointer-events: none; }
.rule-logic-toggle { position: relative; z-index: 1; width: 24px; height: 24px; padding: 0; border-radius: 4px; font-size: 12px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: background-color 0.15s, border-color 0.15s; }
.rule-logic-toggle.is-and { background: var(--el-color-primary-light-9); color: var(--el-color-primary); border: 1px solid var(--el-color-primary-light-5); }
.rule-logic-toggle.is-and:hover { background: var(--el-color-primary-light-8); }
.rule-logic-toggle.is-or { background: var(--el-color-warning-light-9); color: var(--el-color-warning-dark-2); border: 1px solid var(--el-color-warning-light-5); }
.rule-logic-toggle.is-or:hover { background: var(--el-color-warning-light-8); }

.rule-rows { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.rule-line { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 10px 12px; border: 1px solid var(--el-border-color-lighter); border-radius: 6px; background: var(--el-fill-color-lighter); }
.rule-col-field { width: 146px; flex-shrink: 0; }
.rule-col-period { width: 102px; flex-shrink: 0; }
.rule-col-op { width: 108px; flex-shrink: 0; }
.rule-col-value { flex: 1; min-width: 180px; }
.rule-col-value :is(.el-select, .el-input, .el-date-editor) { width: 100%; }
.rule-range { display: flex; align-items: center; gap: 6px; }
.rule-range .el-input { flex: 1; min-width: 0; }
.rule-range-sep { color: var(--el-text-color-secondary); flex-shrink: 0; }
.rule-value-note { font-size: 12px; color: var(--el-text-color-secondary); line-height: 32px; }
.rule-remove { flex-shrink: 0; margin-left: auto; }

.rule-footer { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
.rule-help { color: var(--el-text-color-secondary); font-size: 12px; line-height: 1.6; }

@media (max-width: 640px) {
  .rule-col-field, .rule-col-period, .rule-col-op { width: 100%; }
  .rule-col-value { min-width: 100%; }
}
</style>
