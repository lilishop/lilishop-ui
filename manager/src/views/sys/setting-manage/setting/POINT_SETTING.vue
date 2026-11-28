<template>
  <div class="setting-page">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit('formValidate')"
    >
      <div class="setting-section">
        <h2 class="section-title">积分赠送</h2>
        <el-form-item label="消费1元赠送积分" prop="consumer">
          <el-input class="w400" type="number" min="0" inputmode="numeric" v-model="formValidate.consumer">
            <template #append>积分</template>
          </el-input>
        </el-form-item>

        <el-form-item label="注册账号" prop="register">
          <el-input class="w400" type="number" min="0" inputmode="numeric" v-model="formValidate.register">
            <template #append>积分</template>
          </el-input>
        </el-form-item>

        <el-form-item label="订单评价赠送积分" prop="comment">
          <el-input class="w400" type="number" min="0" inputmode="numeric" v-model="formValidate.comment">
            <template #append>积分</template>
          </el-input>
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">签到奖励</h2>
        <el-form-item label="每日签到积分" prop="signIn">
          <el-input class="w400" type="number" min="0" inputmode="numeric" v-model="formValidate.signIn">
            <template #append>积分</template>
          </el-input>
        </el-form-item>

        <el-form-item
          class="label-item"
          v-for="(point, index) in formValidate.pointSettingItems"
          :key="index"
          :label="'签到设置' + (index + 1)"
        >
          <div class="label-item">
            <el-input-number
              :min="1"
              v-model="point.day"
              :aria-label="'签到设置' + (index + 1) + '连续签到天数'"
            />
            <el-input-number
              :min="0"
              v-model="point.point"
              :aria-label="'签到设置' + (index + 1) + '赠送积分'"
            />
            <el-button plain type="danger" @click="delSign(point, index)">删除</el-button>
            <span class="ml_10"
              >签到<span class="theme_color">{{ point.day }}</span
              >天，赠送<span class="theme_color">{{ point.point }}</span
              >积分</span
            >
          </div>
        </el-form-item>
        <el-form-item>
          <div class="field-item">
            <el-button @click="addSign">新增签到</el-button>
            <span class="field-desc">连续签到满指定天数时，当天按规则赠送积分（替代当日基础签到积分），最多可添加4条</span>
          </div>
        </el-form-item>
      </div>

      <div class="submit-bar">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";
import { handleSubmit } from "./validate";

const SCALAR_FIELDS = ["consumer", "register", "comment", "signIn"];

const props = defineProps(["res", "type"]);

const ruleValidate = reactive({});
const formValidate = ref({
  consumer: "",
  register: "",
  comment: "",
  signIn: "",
  pointSettingItems: [],
});
const result = ref({});
const saving = ref(false);

// 模板 ref 与 data 同名会互相覆盖，改名 formValidateRef
const formValidateRef = ref(null);

function submit(name) {
  if (saving.value) return;
  // validate.js 的 handleSubmit 未去 vm 化，仍按 that.$refs[name] 取值，此处用表单 ref 构造同构对象
  handleSubmit({ $refs: { [name]: formValidateRef.value } }, name)
    .then(() => {
      setupSetting();
    })
    .catch(() => {});
}

function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  setSetting(props.type, formValidate.value)
    .then((res) => {
      if (res.success) {
        ElMessage.success("保存成功!");
      } else {
        ElMessage.error(res.message || "保存失败!");
      }
    })
    .catch(() => {
      ElMessage.error("保存失败，请稍后重试");
    })
    .finally(() => {
      saving.value = false;
    });
}

function delSign(item, index) {
  formValidate.value.pointSettingItems.splice(index, 1);
}

function addSign() {
  if (!Array.isArray(formValidate.value.pointSettingItems)) {
    formValidate.value.pointSettingItems = [];
  }
  const items = formValidate.value.pointSettingItems;
  if (items.length >= 4) {
    ElMessage.error("最多设置4项签到设置");
    return false;
  }
  const maxDay = items.reduce((max, item) => Math.max(max, Number(item.day) || 0), 0);
  items.push({
    point: 0,
    day: maxDay + 1,
  });
}

function init() {
  try {
    result.value = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    result.value = {};
  }
  const normalized = {};
  Object.keys(result.value).forEach((item) => {
    if (item === "pointSettingItems") return;
    normalized[item] = result.value[item] == null ? "" : String(result.value[item]);
  });
  const items = Array.isArray(result.value.pointSettingItems)
    ? result.value.pointSettingItems.map((item) => ({
        day: Math.max(1, Number(item?.day) || 1),
        point: Math.max(0, Number(item?.point) || 0),
      }))
    : [];

  formValidate.value = {
    ...formValidate.value,
    ...normalized,
    pointSettingItems: items,
  };

  SCALAR_FIELDS.forEach((item) => {
    ruleValidate[item] = [
      {
        required: true,
        message: "请填写必填项",
        trigger: "blur",
      },
      {
        validator: (rule, value, callback) => {
          const str = String(value ?? "").trim();
          if (!/^\d+$/.test(str)) {
            callback(new Error("请输入非负整数"));
          } else {
            callback();
          }
        },
        trigger: ["blur", "change"],
      },
    ];
  });
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

.setting-page {
  padding: 16px 0;
}

.setting-section {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 20px 24px 4px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 20px;
}

.field-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.field-desc {
  margin-top: 8px;
  color: #999;
  font-size: 12px;
  line-height: 1.4;
}

.label-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  row-gap: 8px;

  > .el-input-number {
    width: 120px;
    margin-right: 5px;
  }

  > .el-input-number:nth-last-of-type(1) {
    width: 180px;
    margin-right: 5px;
  }
}

// 覆盖共享样式里 :deep(.el-input) 的 200px !important，仅统一普通输入框宽度，签到规则行内的数字框不受影响
:deep(.el-input.w400) {
  width: 400px !important;
  max-width: 100%;
}

.submit-bar {
  text-align: center;
  margin: 24px 0 8px;
}
</style>
