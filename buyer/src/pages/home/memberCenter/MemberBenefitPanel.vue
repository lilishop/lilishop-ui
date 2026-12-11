<template>
  <section class="benefits-section">
    <div class="benefits-head">
      <h2 class="section-title">会员权益</h2>
      <span class="benefit-subtitle">
        {{ selected?.grade?.gradeName || "暂无等级" }} · 点击卡片查看详细说明
      </span>
    </div>

    <div class="grade-options" role="tablist" aria-label="查看各等级权益">
      <button
        v-for="item in enabledGrades"
        :key="item.grade.id"
        type="button"
        role="tab"
        class="grade-opt-btn"
        :class="{ active: selectedId === item.grade.id }"
        :aria-selected="selectedId === item.grade.id"
        @click="selectedId = item.grade.id"
      >
        <span>{{ item.grade.gradeName }}</span>
        <span v-if="String(item.grade.id) === String(currentGradeId)" class="current-mark">当前</span>
      </button>
    </div>

    <el-empty v-if="!selectedOpenBenefits.length" description="该等级暂未配置权益" />
    <div v-else class="benefits-grid">
      <button
        v-for="benefit in selectedOpenBenefits"
        :key="benefit.id"
        type="button"
        class="benefit-card"
        :class="{ locked: !owned(benefit) }"
        @click="detail = benefit"
      >
        <img v-if="benefit.benefitLogo" :src="benefit.benefitLogo" width="44" height="44" alt="" />
        <strong class="benefit-name">{{ benefit.benefitName }}</strong>
        <span class="benefit-state">{{ owned(benefit) ? "已享有" : "该等级专享" }}</span>
      </button>
    </div>

    <el-dialog
      :model-value="!!detail"
      :title="detail?.benefitName || '权益说明'"
      width="520px"
      @close="detail = null"
    >
      <div v-if="detail" class="benefit-dialog-body">
        <p class="dialog-status" :class="{ 'is-owned': owned(detail) }">
          {{ owned(detail) ? "当前等级已享有该权益" : "此权益属于所选等级，升级后即可享有" }}
        </p>
        <p v-if="detail.benefitType === 'POINT_MULTIPLIER'" class="dialog-rule">
          购物积分倍率：{{ config(detail).multiplier || 1 }} 倍，同类权益取最高值。
        </p>
        <p v-if="detail.benefitType === 'GIFT_POINT'" class="dialog-rule">
          首次达到该等级赠送 {{ config(detail).giftPoint || 0 }} 积分。
        </p>
        <div class="benefit-description" v-html="sanitizedBenefitDesc" />
      </div>
    </el-dialog>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { sanitizeHtml } from "@/utils/sanitizeHtml.js";

defineOptions({ name: "MemberBenefitPanel" });

const props = defineProps({
  gradeDetails: { type: Array, default: () => [] },
  currentGradeId: { type: String, default: "" },
});

const selectedId = ref("");
const detail = ref(null);

const enabledGrades = computed(() =>
  props.gradeDetails.filter((item) => item?.grade?.gradeState === "OPEN")
);

const selected = computed(() =>
  enabledGrades.value.find((item) => String(item.grade.id) === String(selectedId.value))
);

const current = computed(() =>
  enabledGrades.value.find((item) => String(item.grade.id) === String(props.currentGradeId))
);

/** 仅展示启用状态的权益，避免已停用权益误露出 */
const selectedOpenBenefits = computed(() => {
  const list = selected.value?.benefits || [];
  return list.filter((item) => item && (!item.benefitState || item.benefitState === "OPEN"));
});

/** 富文本权益说明清洗后再渲染，防止 XSS */
const sanitizedBenefitDesc = computed(() => {
  if (!detail.value || !detail.value.benefitDesc) return "暂无详细说明";
  return sanitizeHtml(detail.value.benefitDesc);
});

/**
 * 判断当前会员等级是否已享有目标权益
 * @param {object} benefit 权益对象
 * @returns {boolean} 是否已享有
 */
function owned(benefit) {
  return (current.value?.benefits || []).some(
    (item) => item && String(item.id) === String(benefit.id) && (!item.benefitState || item.benefitState === "OPEN")
  );
}

/**
 * 解析权益扩展配置 JSON
 * @param {object} benefit 权益对象
 * @returns {object} 配置对象
 */
function config(benefit) {
  try {
    return JSON.parse(benefit.benefitConfig || "{}");
  } catch {
    return {};
  }
}

watch(
  [() => props.currentGradeId, enabledGrades],
  () => {
    if (
      !selectedId.value ||
      !enabledGrades.value.some((item) => String(item.grade.id) === String(selectedId.value))
    ) {
      selectedId.value = props.currentGradeId || enabledGrades.value[0]?.grade?.id || "";
    }
  },
  { immediate: true }
);
</script>

<style scoped lang="scss">
.benefits-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.benefits-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.section-title {
  margin: 0;
  color: #14171f;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.benefit-subtitle {
  color: #8c929f;
  font-size: 13px;
  line-height: 20px;
}

.grade-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.grade-opt-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
  color: #4b5563;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  transition: color 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: #cbd5e1;
    color: #14171f;
  }

  &.active {
    background: #fff9ee;
    border-color: #d6a954;
    color: #875e1c;
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.current-mark {
  color: #b4802a;
  font-size: 11px;
  font-weight: 500;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.benefit-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 18px 10px 16px;
  border: 1px solid #f0e3cb;
  border-radius: 10px;
  background: #fffcf5;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: #d6a954;
    background: #fff8ea;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  img {
    width: 44px;
    height: 44px;
    object-fit: contain;
    display: block;
  }

  &.locked {
    background: #f7f8fa;
    border-color: transparent;

    &:hover {
      border-color: #dce1e8;
      background: #fff;
    }

    img {
      filter: grayscale(1);
      opacity: 0.48;
    }

    .benefit-name {
      color: #6b7280;
    }

    .benefit-state {
      color: #8c929f;
    }
  }
}

.benefit-name {
  color: #14171f;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
  text-align: center;
}

.benefit-state {
  color: #9b6f26;
  font-size: 12px;
  line-height: 18px;
}

.benefit-dialog-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
  line-height: 1.75;
  color: #374151;
}

.dialog-status {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;

  &.is-owned {
    color: #15803d;
  }
}

.dialog-rule {
  margin: 0;
  color: #14171f;
  font-weight: 500;
}

.benefit-description {
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid #eef0f3;
  line-height: 1.8;
  overflow-wrap: anywhere;

  :deep(img) {
    max-width: 100%;
    height: auto;
  }
}

@media (max-width: 1024px) {
  .benefits-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .benefits-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .grade-opt-btn,
  .benefit-card {
    transition: none;
  }
}
</style>
