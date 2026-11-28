<template>
  <div class="layout">
    <div class="row">
      <div class="col">
        <el-card shadow="never" :body-style="{ padding: '0 16px' }">
          <el-divider content-position="left">登录设置</el-divider>
          <div class="form-list">
            <el-form
              ref="formValidateRef"
              label-width="140px"
              label-position="right"
              :model="formValidate"
              :rules="ruleValidate"
              scroll-to-error
              @submit.prevent="submit"
            >
              <el-form-item label="买家PC端域名" prop="pc">
                <el-input
                  v-model="formValidate.pc"
                  name="pc"
                  type="url"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="例如：https://pc.example.com"
                />
              </el-form-item>
              <el-form-item label="买家WAP端域名" prop="wap">
                <el-input
                  v-model="formValidate.wap"
                  name="wap"
                  type="url"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="例如：https://m.example.com"
                />
              </el-form-item>
              <el-form-item label="登录回调域名" prop="callbackUrl">
                <el-input
                  v-model="formValidate.callbackUrl"
                  name="callbackUrl"
                  type="url"
                  autocomplete="off"
                  spellcheck="false"
                  maxlength="300"
                  placeholder="例如：https://api.example.com"
                />
              </el-form-item>
              <el-form-item label="操作">
                <el-button type="primary" native-type="submit" :loading="saving">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";

const props = defineProps(["res", "type"]);

const saving = ref(false);
const ruleValidate = reactive({
  pc: [{ required: true, message: "请输入买家PC端域名", trigger: "blur" }],
  wap: [{ required: true, message: "请输入买家WAP端域名", trigger: "blur" }],
  callbackUrl: [{ required: true, message: "请输入登录回调域名", trigger: "blur" }],
});
const formValidate = ref({
  pc: "",
  wap: "",
  callbackUrl: "",
});
const formValidateRef = ref(null);

function submit() {
  if (saving.value) return;
  formValidateRef.value?.validate((valid) => {
    if (valid) {
      setupSetting();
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
  let setting = {};
  try {
    setting = JSON.parse(props.res || "{}") || {};
  } catch {
    setting = {};
  }
  formValidate.value = { pc: "", wap: "", callbackUrl: "", ...setting };
}

defineExpose({ submit });

init();
</script>

<style lang="scss" scoped>
@import "../setting/style.scss";

.label-item {
  display: flex;
}

.form-list {
  padding: 16px;
}
.pay-title {
  text-align: center;
  margin: 10px 0;
}

.col {
  width: 100%;
}
.layout {
  padding: 20px;

  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-start;
}
.row {
  width: 100%;
  max-width: 720px;
  margin-right: 10px;
  display: flex;
  margin-bottom: 20px;
}

:deep(.el-input) {
  width: 480px !important;
  max-width: 100%;
}

.el-input {
  width: 480px;
  max-width: 100%;
}

.label-item {
  display: flex;
  align-items: center;
}

.icon-item {
  width: 100%;
  padding: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.el-form-item {
  display: flex;
  align-items: center;
}

:deep(.el-form-item__label) {
  white-space: nowrap;
}
</style>
