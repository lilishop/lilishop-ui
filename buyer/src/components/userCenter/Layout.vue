<template>
  <div class="user-center-page">
    <h1 v-if="title" class="user-center-title">{{ title }}</h1>
    <div class="user-center-panel">
      <div v-if="showToolbar" class="user-center-toolbar" :class="{ 'is-actions-only': !tabs.length }">
        <div class="user-center-tabs" role="tablist">
          <button
            v-for="(item, index) in tabs"
            :key="index"
            type="button"
            role="tab"
            class="user-center-tab"
            :class="{ active: activeTab === index }"
            :aria-selected="activeTab === index"
            @click="$emit('tab-change', index)"
          >
            {{ item }}
          </button>
        </div>
        <div class="user-center-extra">
          <slot name="extra">
            <el-button v-if="moreText" type="primary" @click="handleMore">{{ moreText }}</el-button>
          </slot>
        </div>
      </div>
      <div class="user-center-content">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, useSlots } from "vue";
import { useRouter } from "vue-router";

defineOptions({ name: "UserCenterLayout" });

const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  tabs: {
    type: Array,
    default: () => [],
  },
  activeTab: {
    type: Number,
    default: 0,
  },
  moreText: {
    type: String,
    default: "",
  },
  moreTo: {
    type: [String, Object],
    default: "",
  },
});

const emit = defineEmits(["tab-change", "more"]);

const router = useRouter();
const slots = useSlots();

const showToolbar = computed(() => {
  return props.tabs.length || props.moreText || slots.extra;
});

function handleMore() {
  emit("more");
  if (!props.moreTo) return;
  if (typeof props.moreTo === "string") {
    router.push(props.moreTo);
  } else {
    router.push(props.moreTo);
  }
}
</script>

<style scoped lang="scss">
.user-center-page {
  margin-bottom: 40px;
}

.user-center-title {
  height: 54px;
  line-height: 54px;
  padding: 0 20px;
  margin: 0 0 12px;
  background: #fff;
  border: 1px solid #eee;
  color: #333;
  font-size: 16px;
  font-weight: 600;
}

.user-center-panel {
  padding: 0 16px 16px;
  background: #fff;
  border: 1px solid #eee;
}

.user-center-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 54px;
  border-bottom: 1px solid #eee;
  gap: 16px;
}

.user-center-toolbar.is-actions-only {
  justify-content: flex-start;

  .user-center-tabs {
    display: none;
  }
}

.user-center-tabs {
  display: flex;
  align-items: center;
  height: 54px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.user-center-tab {
  position: relative;
  flex-shrink: 0;
  height: 54px;
  line-height: 54px;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  margin-right: 28px;
  color: #333;
  cursor: pointer;
  white-space: nowrap;

  &:hover,
  &.active {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -4px;
    border-radius: 3px;
  }

  &.active::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: $theme_color;
  }
}

.user-center-extra {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.user-center-content {
  padding-top: 14px;
}
</style>
