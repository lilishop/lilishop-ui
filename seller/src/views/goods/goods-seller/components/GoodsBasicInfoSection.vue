<!--
  商家端商品发布页：基础信息与商品参数分区组件。
  承接类目展示、SPU 编码、商品标题/卖点、品牌/计量单位（含局部刷新）及分类参数表单项，
  依赖父级 goodsOperationSec 统一的外层 <el-form> 完成字段校验。

  @author Bulbasaur
  @since 2026-12-05
-->
<template>
  <div class="goods-basic-info-section">
    <div class="form-item-view">
      <el-form-item label="商品分类">
        <span class="goods-category-name">{{ form.categoryName[0] }}</span>
        <span> &gt; {{ form.categoryName[1] }}</span>
        <span> &gt; {{ form.categoryName[2] }}</span>
      </el-form-item>
      <el-form-item label="SPU编码">
        <el-input
          :model-value="form.spuSn || (isEditMode ? '—' : '保存后自动生成')"
          class="goods-field"
          disabled
          type="text"
        />
      </el-form-item>
      <el-form-item label="商品名称" prop="goodsName">
        <el-input
          v-model="form.goodsName"
          class="goods-field"
          clearable
          placeholder="商品名称"
          type="text"
        />
      </el-form-item>
      <el-form-item label="商品卖点" prop="sellingPoint">
        <el-input
          v-model="form.sellingPoint"
          class="goods-field"
          clearable
          placeholder="商品卖点"
          type="text"
        />
      </el-form-item>
      <el-form-item class="goods-field-with-refresh" label="商品品牌" prop="brandId">
        <el-select
          v-model="form.brandId"
          class="goods-field"
          filterable
          clearable
          placeholder="请选择品牌"
        >
          <el-option v-for="item in brandList" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
        <el-button
          class="refresh-icon"
          circle
          link
          aria-label="刷新商品品牌"
          @click="emit('refresh', 'brand')"
        >
          <el-icon aria-hidden="true"><Refresh /></el-icon>
        </el-button>
      </el-form-item>
      <el-form-item class="form-item-view-el goods-field-with-refresh" label="计量单位" prop="goodsUnit">
        <el-select v-model="form.goodsUnit" class="goods-field">
          <el-option v-for="(item, index) in goodsUnitList" :key="index" :label="item" :value="item" />
        </el-select>
        <el-button
          class="refresh-icon"
          circle
          link
          aria-label="刷新计量单位"
          @click="emit('refresh', 'goodsUnit')"
        >
          <el-icon aria-hidden="true"><Refresh /></el-icon>
        </el-button>
      </el-form-item>
    </div>

    <div class="goods-submodule">
      <div class="goods-submodule-hd">商品参数</div>
      <div class="form-item-view">
        <el-form-item
          v-for="(paramsItem, paramsIndex) in goodsParams"
          :key="paramsItem.id || paramsIndex"
          :label="`${paramsItem.paramName}：`"
          :prop="`goodsParams.${paramsIndex}.paramValue`"
          :rules="paramsItem.required ? { required: true, message: `${paramsItem.paramName}不能为空`, trigger: 'change' } : {}"
        >
          <el-select
            v-model="form.goodsParams[paramsIndex].paramValue"
            class="goods-field"
            clearable
            placeholder="请选择"
            @change="(val) => emit('select-params', paramsItem, val, paramsIndex)"
          >
            <el-option
              v-for="option in getParamOptions(paramsItem.options)"
              :key="option"
              :label="option"
              :value="option"
            />
          </el-select>
        </el-form-item>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Refresh } from "@element-plus/icons-vue";
import { getParamOptions } from "../helpers/goodsFormHelper.mjs";

defineOptions({ name: "GoodsBasicInfoSection" });

const form = defineModel("form", { type: Object, required: true });

defineProps({
  isEditMode: {
    type: Boolean,
    default: false,
  },
  brandList: {
    type: Array,
    default: () => [],
  },
  goodsUnitList: {
    type: Array,
    default: () => [],
  },
  goodsParams: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["refresh", "select-params"]);
</script>
