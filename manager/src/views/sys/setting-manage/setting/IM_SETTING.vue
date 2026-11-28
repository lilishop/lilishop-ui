<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit('formValidateRef')"
    >
      <el-form-item label="云IM地址" prop="httpUrl">
        <el-input
          v-model.trim="formValidate.httpUrl"
          type="url"
          autocomplete="off"
          spellcheck="false"
        />
        <span class="desc">配置买家端联系客服以及商家端登录客服跳转的路径</span>
      </el-form-item>

      <el-divider content-position="left">客服图片存储</el-divider>
      <el-form-item label="OSS Bucket" prop="imageOssBucket">
        <el-input
          v-model.trim="formValidate.imageOssBucket"
          placeholder="客服图片专用桶名称"
          autocomplete="off"
          spellcheck="false"
        />
        <span class="desc">使用独立于商品、头像的桶，并在 OSS 控制台设为公共读、私有写。</span>
      </el-form-item>
      <el-form-item label="OSS Endpoint" prop="imageOssEndpoint">
        <el-input
          v-model.trim="formValidate.imageOssEndpoint"
          placeholder="oss-cn-beijing.aliyuncs.com"
          autocomplete="off"
          spellcheck="false"
        />
        <span class="desc">填写公网节点域名，不含 https:// 或路径。</span>
      </el-form-item>
      <el-form-item label="AccessKey ID" prop="imageOssAccessKeyId">
        <el-input
          v-model.trim="formValidate.imageOssAccessKeyId"
          autocomplete="off"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item label="AccessKey Secret" prop="imageOssAccessKeySecret">
        <el-input
          v-model.trim="formValidate.imageOssAccessKeySecret"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>

      <div class="label-btns">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存</el-button>
      </div>
    </el-form>
  </div>
</template>
<script setup>
import { getCurrentInstance, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";
import { handleSubmit } from "./validate";

const IMAGE_STORAGE_KEYS = [
  "imageOssBucket",
  "imageOssEndpoint",
  "imageOssAccessKeyId",
  "imageOssAccessKeySecret",
];

const props = defineProps(["res", "type"]);

// handleSubmit(that, name) 通过 that.$refs[name] 取表单实例
const { proxy } = getCurrentInstance();

// 只做属性合并的成组对象
const ruleValidate = reactive({}); // 验证规则
const formValidate = ref({ // 表单数据
  httpUrl: "",
  imageOssBucket: "",
  imageOssEndpoint: "",
  imageOssAccessKeyId: "",
  imageOssAccessKeySecret: "",
});
const result = ref({});
const saving = ref(false);

// 模板 ref 与 data 同名会互相覆盖，改名 formValidateRef 并同步改 script
const formValidateRef = ref(null);

// 保存
function submit(name) {
  if (saving.value) return;
  handleSubmit(proxy, name)
    .then(() => {
      setupSetting();
    })
    .catch(() => {});
}

// 保存设置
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

// 实例化数据
function init() {
  try {
    result.value = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    result.value = {};
  }

  formValidate.value = { ...formValidate.value, ...result.value };
  ruleValidate.httpUrl = [
    {
      required: true,
      message: "请填写必填项",
      trigger: "blur",
    },
  ];
  IMAGE_STORAGE_KEYS.forEach((key) => {
    ruleValidate[key] = [{ validator: validateImageStorage, trigger: "blur" }];
  });
}

// 四项配置可整体留空；填写任一项后必须完整，避免只保存节点或密钥导致上传不可用。
function validateImageStorage(rule, value, callback) {
  const values = IMAGE_STORAGE_KEYS.map((key) => String(formValidate.value[key] || "").trim());
  if (values.some(Boolean) && !values.every(Boolean)) {
    callback(new Error("请完整填写客服图片 OSS 的四项配置"));
    return;
  }
  // 全部填齐或全部清空时，同步清除其余三个关联字段的残留校验报错
  const siblingKeys = IMAGE_STORAGE_KEYS.filter((key) => key !== rule.field);
  formValidateRef.value?.clearValidate(siblingKeys);
  callback();
}

init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

.label-item {
  display: flex;
}

:deep(.el-input) {
  width: 300px !important;
  max-width: 100%;
  margin: 0 10px;
}
</style>
