<!--
  商家端商品发布页：其他信息与发布设置分区组件。
  承接上下架/定时上架选择、运费模板（含局部刷新）及店内分类树勾选，
  并通过 defineExpose 暴露 setCheckedKeys 供父级回显店铺分类勾选状态。

  @author Bulbasaur
  @since 2026-12-05
-->
<template>
  <div class="goods-publish-section">
    <div class="form-item-view">
      <el-form-item class="form-item-view-el" label="上下架" prop="release">
        <el-radio-group v-model="form.release">
          <el-radio-button :value="1">上架</el-radio-button>
          <el-radio-button :value="0">下架</el-radio-button>
          <el-radio-button :value="2">定时上架</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item v-if="form.release === 2" class="form-item-view-el" label="上架时间">
        <el-date-picker
          v-model="form.scheduledUpperTime"
          type="datetime"
          placeholder="请选择定时上架时间"
          format="YYYY-MM-DD HH:mm"
          value-format="YYYY-MM-DD HH:mm:ss"
          :disabled-date="disabledPastDate"
          style="width: 240px"
        />
      </el-form-item>

      <el-form-item
        v-if="needsLogistics"
        class="form-item-view-el goods-field-with-refresh"
        label="运费模板"
        prop="templateId"
      >
        <el-select v-model="form.templateId" class="goods-field">
          <el-option v-for="item in logisticsTemplate" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
        <el-button
          class="refresh-icon"
          circle
          link
          aria-label="刷新运费模板"
          @click="emit('refresh-template')"
        >
          <el-icon aria-hidden="true"><Refresh /></el-icon>
        </el-button>
      </el-form-item>

      <div class="tree-bar" :class="{ 'is-empty': !shopCategory.length }">
        <el-form-item class="form-item-view-el" label="店内分类" prop="shopCategory">
          <el-tree
            ref="treeRef"
            :data="shopCategory"
            show-checkbox
            node-key="id"
            :props="{ label: 'title', children: 'children' }"
            style="text-align: left"
            @node-click="(data) => emit('select-tree', [data])"
            @check="(_, ctx) => emit('change-select', ctx.checkedNodes)"
          >
            <template #empty>
              <span class="shop-category-empty">暂无分类</span>
            </template>
          </el-tree>
        </el-form-item>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { Refresh } from "@element-plus/icons-vue";

defineOptions({ name: "GoodsPublishSection" });

const form = defineModel("form", { type: Object, required: true });

defineProps({
  needsLogistics: {
    type: Boolean,
    default: true,
  },
  logisticsTemplate: {
    type: Array,
    default: () => [],
  },
  shopCategory: {
    type: Array,
    default: () => [],
  },
  disabledPastDate: {
    type: Function,
    required: true,
  },
});

const emit = defineEmits(["refresh-template", "select-tree", "change-select"]);

const treeRef = ref(null);

/** 回显店铺分类树勾选节点 */
function setCheckedKeys(keys) {
  treeRef.value?.setCheckedKeys?.(keys);
}

defineExpose({
  setCheckedKeys,
});
</script>

<style lang="scss" scoped>
.tree-bar {
  width: 100%;
  height: auto !important;
  max-height: none !important;
  min-height: 240px !important;
}

.tree-bar.is-empty {
  min-height: auto !important;
}

.tree-bar :deep(.el-tree__empty-block) {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: 32px;
  height: auto;
  width: auto;
}

.tree-bar :deep(.el-tree__empty-text),
.shop-category-empty {
  position: static;
  left: auto;
  top: auto;
  transform: none;
  white-space: nowrap;
  writing-mode: horizontal-tb;
}
</style>
