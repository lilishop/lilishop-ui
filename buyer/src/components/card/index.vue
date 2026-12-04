<template>
  <el-card class="_Card" shadow="never">
    <template #header>
      <div class="card-header">
        <div class="cardTitle">
          <span :style="{ fontSize: `${_Size}px` }">{{ _Title }}</span>
          <div v-if="_Tabs" class="cardTabs" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="isActive == index"
              @click="tabsChange(index)"
              :class="{ active: isActive == index }"
              class="cardTabsItem"
              :style="{ fontSize: `${_Size - 2}px` }"
              v-for="(item, index) in _Tabs"
              :key="index"
            >
              {{ item }}
            </button>
          </div>
        </div>
        <button type="button" class="cardExtra" v-if="_More" @click="callBack()">
          {{ _More }}
        </button>
      </div>
    </template>
    <slot />
  </el-card>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";

defineOptions({ name: "index" });

const props = defineProps({
  _Tabs: {
    type: null,
    default: "",
  },
  _Title: {
    type: null,
    default: "卡片头部",
  },
  _More: {
    type: null,
    default: false,
  },
  _Size: {
    type: Number,
    default: 16,
  },
  _Src: {
    type: null,
    default: null,
  },
  _ActiveTab: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(["_Change"]);

const router = useRouter();

const isActive = ref(props._ActiveTab);

watch(
  () => props._ActiveTab,
  (val) => {
    isActive.value = val;
  }
);

function callBack() {
  if (props._Src) {
    router.push({ path: props._Src });
  }
}

function tabsChange(index) {
  isActive.value = index;
  emit("_Change", index);
}
</script>

<style scoped lang="scss">
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.cardTitle {
  display: flex;
}
.active {
  color: $theme_color;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 3px;
    bottom: 0;
    left: 0;
    background: $theme_color;
  }
}

.cardTabs {
  display: flex;
  padding: 0 12px;

  > .cardTabsItem {
    padding: 0 12px;
    border: 0;
    background: transparent;
    font: inherit;
    color: inherit;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: -2px;
      border-radius: 3px;
    }
  }

  > .cardTabsItem:hover {
    color: $theme_color;
  }
}

:deep(._Card) {
  margin-bottom: 20px;
  @include white_background_color();
}

:deep(._Card .el-card__header) {
  position: relative;
  padding: 0 14px;
  height: 50px;
  line-height: 50px;

  &::before {
    content: "";
    width: 3px;
    height: 50%;
    top: 25%;
    background: $theme_color;
    position: absolute;
    left: 0;
  }
}

.cardExtra {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  color: $theme_color;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

:deep(._Card .el-card__body) {
  padding: 0 !important;
  min-height: 0;
}

:deep(._Card .el-card__body:empty) {
  display: none;
}
</style>
