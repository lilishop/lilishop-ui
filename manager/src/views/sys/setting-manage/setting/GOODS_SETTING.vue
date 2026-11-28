<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      scroll-to-error
      @submit.prevent="submit"
    >
      <el-form-item label="商品审核" prop="goodsCheck">
        <el-radio-group v-model="formValidate.goodsCheck">
          <el-radio-button value="true">开启</el-radio-button>
          <el-radio-button value="false">关闭</el-radio-button>
        </el-radio-group>
        <span class="desc">控制非自营店商品是否需要审核</span>
      </el-form-item>
      <el-form-item label="自营店商品审核" prop="selfOperatedGoodsCheck">
        <el-radio-group v-model="formValidate.selfOperatedGoodsCheck">
          <el-radio-button value="true">需要审核</el-radio-button>
          <el-radio-button value="false">无需审核</el-radio-button>
        </el-radio-group>
        <span class="desc">独立控制自营店新增、编辑商品是否需要审核</span>
      </el-form-item>
      <el-form-item label="仅展示有货商品" prop="onlyInStock">
        <el-switch v-model="formValidate.onlyInStock" />
        <span class="desc">开启后，前台商城商品列表不再展示缺货商品；预约商品保留现有时段规则</span>
      </el-form-item>
      <div class="label-btns goods-setting-btns">
        <div class="goods-setting-save-row">
          <el-button type="primary" native-type="submit" :loading="saving">保存设置</el-button>
        </div>
      </div>
    </el-form>
  </div>
</template>
<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const props = defineProps(["res", "type"]);

const saving = ref(false);
const formValidate = ref({
  goodsCheck: "false",
  selfOperatedGoodsCheck: "false",
  onlyInStock: false,
});
const ruleValidate = reactive({
  goodsCheck: [{ required: true, message: "请选择商品审核状态", trigger: "change" }],
  selfOperatedGoodsCheck: [{ required: true, message: "请选择自营店商品审核状态", trigger: "change" }],
});

const formValidateRef = ref(null);

function submit() {
  if (saving.value) return;
  formValidateRef.value?.validate((valid) => {
    if (valid) {
      setupSetting();
    } else {
      ElMessage.error("请检查表单填写内容");
    }
  });
}
function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  setSetting(props.type, formValidate.value)
    .then((res) => {
      if (res && res.success) {
        ElMessage.success("保存成功");
      } else {
        ElMessage.error((res && res.message) || "保存失败");
      }
    })
    .catch(() => {
      ElMessage.error("保存失败，请稍后重试");
    })
    .finally(() => {
      saving.value = false;
    });
}
function init() {
  let parsed = {};
  try {
    parsed = JSON.parse(props.res || "{}") || {};
  } catch {
    parsed = {};
  }
  const toBooleanText = (value) => String(value === true || value === "true");
  formValidate.value = {
    goodsCheck: toBooleanText(parsed.goodsCheck),
    selfOperatedGoodsCheck: toBooleanText(parsed.selfOperatedGoodsCheck ?? parsed.goodsCheck),
    onlyInStock: parsed.onlyInStock === true || parsed.onlyInStock === "true",
  };
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";
.label-item {
  display: flex;
}
.goods-setting-btns {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
:deep(.el-input) {
  width: 180px !important;
  max-width: 100%;
}
</style>
