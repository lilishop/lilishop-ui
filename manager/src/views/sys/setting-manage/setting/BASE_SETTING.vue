<template>
  <div class="setting-page">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      scroll-to-error
      @submit.prevent="submit('formValidateRef')"
    >
      <div class="setting-section">
        <h2 class="section-title">商城信息</h2>
        <el-form-item label="商城名称" prop="siteName">
          <el-input v-model="formValidate.siteName" name="siteName" autocomplete="off" placeholder="请输入商城名称" />
        </el-form-item>
        <el-form-item label="站点地址" prop="staticPageAddress">
          <el-input
            v-model="formValidate.staticPageAddress"
            name="staticPageAddress"
            type="url"
            autocomplete="off"
            spellcheck="false"
            placeholder="例如：https://www.example.com"
          />
        </el-form-item>
        <el-form-item label="wap站点地址" prop="staticPageWapAddress">
          <el-input
            v-model="formValidate.staticPageWapAddress"
            name="staticPageWapAddress"
            type="url"
            autocomplete="off"
            spellcheck="false"
            placeholder="例如：https://m.example.com"
          />
        </el-form-item>

        <el-form-item label="商城Logo" prop="domainLogo">
          <div class="upload-item">
            <div class="upload-row">
              <img alt="商城 Logo" width="170" height="60" v-if="formValidate.domainLogo" class="img img-logo" :src="formValidate.domainLogo" />
              <img v-else width="170" height="60" class="img img-logo" src="../../../../assets/emptyImg.png" alt="" />
              <el-button @click="onClickImg('domainLogo')">选择图片</el-button>
            </div>
            <span class="field-desc">各端logo统一展示，建议比例 17:6</span>
          </div>
        </el-form-item>
        <el-form-item label="商城Icon" prop="domainIcon">
          <div class="upload-item">
            <div class="upload-row">
              <img alt="商城图标" width="100" height="100" v-if="formValidate.domainIcon" class="img" :src="formValidate.domainIcon" />
              <img v-else width="100" height="100" class="img" src="../../../../assets/emptyImg.png" alt="" />
              <el-button @click="onClickImg('domainIcon')">选择图片</el-button>
            </div>
            <span class="field-desc">各端网站icon统一展示，建议比例 1:1</span>
          </div>
        </el-form-item>
      </div>

      <div class="setting-section">
        <h2 class="section-title">公司信息</h2>
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="formValidate.companyName" name="companyName" autocomplete="organization" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="公司链接" prop="companyUrl">
          <el-input
            v-model="formValidate.companyUrl"
            name="companyUrl"
            type="url"
            autocomplete="off"
            spellcheck="false"
            placeholder="例如：https://company.example.com"
          />
        </el-form-item>
        <el-form-item label="官网地址" prop="website">
          <el-input
            v-model="formValidate.website"
            name="website"
            type="url"
            autocomplete="off"
            spellcheck="false"
            placeholder="例如：https://www.example.com"
          />
        </el-form-item>
        <el-form-item label="ICP备案号" prop="icp">
          <el-input v-model="formValidate.icp" name="icp" autocomplete="off" spellcheck="false" placeholder="请输入 ICP 备案号" />
        </el-form-item>
        <el-form-item label="版权归属" prop="copyrightOwner">
          <div class="field-stack">
            <el-input v-model="formValidate.copyrightOwner" name="copyrightOwner" autocomplete="off" placeholder="留空时使用商城名称" maxlength="100" />
            <span class="field-desc">仅填写版权归属名称，Copyright © 和当前年份由系统自动显示</span>
          </div>
        </el-form-item>
      </div>

      <div class="submit-bar">
        <el-button type="primary" native-type="submit" :loading="saving">保存设置</el-button>
      </div>
    </el-form>
    <el-dialog
      v-model="picModelFlag"
      title="选择图片"
      width="min(1200px, 94vw)"
      class="base-setting-dialog"
      append-to-body
      destroy-on-close
      :show-close="true"
    >
      <ossManage
        @callback="callbackSelected"
        :isComponent="true"
        :initialize="picModelFlag"
        ref="ossManageRef"
      />
    </el-dialog>
  </div>
</template>
<script setup>
import { ref, reactive, nextTick, getCurrentInstance } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";
import { setStore } from "@/libs/storage";
import { handleSubmit } from "./validate";
import ossManage from "@/views/sys/oss-manage/ossManage";

defineOptions({ title: "基础设置" });

const props = defineProps({
  res: {
    type: null,
    default: "",
  },
  type: {
    type: String,
    default: "",
  },
});

// validate.js 的 handleSubmit 仍接收组件实例读取 $refs
const { proxy } = getCurrentInstance();

const picModelFlag = ref(false);
const saving = ref(false);
const formValidate = ref({
  buyerSideLogo: "",
  companyName: "",
  companyUrl: "",
  copyrightOwner: "",
  domainLogo: "",
  domainIcon: "",
  icp: "",
  storeSideLogo: "",
  siteName: "",
  staticPageAddress: "",
  staticPageWapAddress: "",
  website: "",
});
const selected = ref("");
const ruleValidate = reactive({
  siteName: [{ required: true, message: "请输入商城名称", trigger: "blur" }],
  staticPageAddress: [{ required: true, message: "请输入站点地址", trigger: "blur" }],
  staticPageWapAddress: [{ required: true, message: "请输入 wap 站点地址", trigger: "blur" }],
  domainLogo: [{ required: true, message: "请选择商城 Logo", trigger: "change" }],
  domainIcon: [{ required: true, message: "请选择商城 Icon", trigger: "change" }],
  companyName: [{ required: true, message: "请输入公司名称", trigger: "blur" }],
  companyUrl: [{ required: true, message: "请输入公司链接", trigger: "blur" }],
  website: [{ required: true, message: "请输入官网地址", trigger: "blur" }],
  icp: [{ required: true, message: "请输入 ICP 备案号", trigger: "blur" }],
});
const result = ref("");

// 模板 ref：formValidate/ossManage 与顶层变量重名，改名避免互相覆盖
const formValidateRef = ref(null);
const ossManageRef = ref(null);

function onClickImg(item) {
  selected.value = item;
  picModelFlag.value = true;
  nextTick(() => {
    if (ossManageRef.value) {
      ossManageRef.value.selectImage = true;
    }
  });
}
function submit(name) {
  if (saving.value) return;
  handleSubmit(proxy, name)
    .then(() => {
      setupSetting();
    })
    .catch(() => {});
}
function callbackSelected(val) {
  picModelFlag.value = false;
  formValidate.value[selected.value] = val.url;
}
function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  formValidate.value.buyerSideLogo = formValidate.value.domainLogo;
  formValidate.value.storeSideLogo = formValidate.value.domainLogo;
  formValidate.value.buyerSideIcon = formValidate.value.domainIcon;
  formValidate.value.storeSideIcon = formValidate.value.domainIcon;
  setSetting(props.type, formValidate.value)
    .then((res) => {
      if (res && res.success) {
        ElMessage.success("保存成功");
        localStorage.setItem("icon", formValidate.value.domainLogo);
        window.document.title = formValidate.value.siteName + " - 运营后台";
        setStore("title", formValidate.value.siteName);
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
  result.value = parsed;
  formValidate.value = {
    buyerSideLogo: "",
    companyName: "",
    companyUrl: "",
    copyrightOwner: "",
    domainLogo: "",
    domainIcon: "",
    icp: "",
    storeSideLogo: "",
    siteName: "",
    staticPageAddress: "",
    staticPageWapAddress: "",
    website: "",
    ...parsed,
  };
}

init();
</script>
<style scoped lang="scss">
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
  margin: 0 0 20px;
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.field-desc {
  margin-top: 8px;
  color: #999;
  font-size: 12px;
  line-height: 1.4;
}

.field-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
}

.upload-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.upload-row {
  display: flex;
  align-items: flex-end;
  img {
    margin-right: 10px;
    width: 100px;
    height: 100px;
    object-fit: contain;
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    background: #fafafa;
    padding: 4px;
    box-sizing: border-box;
  }
  // Logo 按建议比例 17:6 展示
  img.img-logo {
    width: 170px;
    height: 60px;
  }
}

// 覆盖共享样式里 :deep(.el-input) 的 200px !important，统一输入框宽度
:deep(.el-input) {
  width: 400px !important;
  max-width: 100%;
}

.submit-bar {
  padding-left: 174px;
  margin: 24px 0 8px;
}
</style>

<style lang="scss">
.base-setting-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
