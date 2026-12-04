<template>
  <el-card>
    <div class="step-list" role="group" aria-label="批量发货步骤">
      <button
        v-for="(item, index) in stepList"
        :key="index"
        type="button"
        class="step-item"
        :class="{ active: item.checked }"
        :aria-current="item.checked ? 'step' : undefined"
        :disabled="index === 2"
        @click="handleCheckStep(item)"
      >
        <img class="img" :src="item.img" width="100" height="100" alt="" />
        <span class="step-title">{{ item.title }}</span>
      </button>
    </div>

    <div v-for="(item, index) in stepList" :key="'step-' + index">
      <div v-if="item.checked && index === 0" class="tpl">
        <el-button @click="downLoad">下载导入模板</el-button>
      </div>
      <div v-if="item.checked && index === 1" class="tpl">
        <el-upload
          drag
          name="files"
          style="width: 50%; height: 400px"
          accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          :action="action"
          :headers="accessToken"
          :before-upload="handleUpload"
          :show-file-list="false"
        >
          <el-icon :size="102" style="color: #3399ff"><UploadFilled /></el-icon>
          <h2>选择或拖拽文件上传</h2>
        </el-upload>
      </div>
      <div v-if="item.checked && index === 2" class="tpl success">
        <h2>发货完成</h2>
        <div>
          <el-button class="btn" @click="close">关闭页面</el-button>
          <el-button class="btn" type="primary" @click="navigationToGoodsOrder">商品订单</el-button>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { UploadFilled } from "@element-plus/icons-vue";
import { downLoadDeliverExcel, uploadDeliverExcel } from "@/api/order.js";
import { baseUrl } from "@/libs/axios.js";
import { getStore } from "@/libs/storage";
import { useAppStore } from "@/stores/app";
import downloadImg from "@/assets/download.png";
import uploadImg from "@/assets/upload.png";
import successImg from "@/assets/success.png";

const appStore = useAppStore();
const router = useRouter();

const file = ref("");
const action = baseUrl + "/order/order/batchDeliver";
const accessToken = ref({});
const stepList = ref([
  {
    img: downloadImg,
    title: "1.下载批量发货导入模板",
    checked: true,
  },
  {
    img: uploadImg,
    title: "2.上传数据",
    checked: false,
  },
  {
    img: successImg,
    title: "3.完成",
    checked: false,
  },
]);

onMounted(() => {
  accessToken.value.accessToken = getStore("accessToken");
});

function handleCheckStep(val) {
  if (val.title.search("3") === -1) {
    stepList.value.forEach((item) => {
      item.checked = false;
    });
    val.checked = true;
  }
}

function handleUpload(uploadFile) {
  file.value = uploadFile;
  upload();
  return false;
}

function navigationToGoodsOrder() {
  router.push({ path: "/order/orderList" });
}

function close() {
  appStore.removeTag("export-order-deliver");
  localStorage.storeOpenedList = JSON.stringify(appStore.storeOpenedList);
  router.go(-1);
}

async function upload() {
  const fd = new FormData();
  fd.append("files", file.value);
  const res = await uploadDeliverExcel(fd);
  if (res.success) {
    stepList.value.forEach((item) => {
      item.checked = false;
    });
    stepList.value[2].checked = true;
  }
}

function downLoad() {
  downLoadDeliverExcel()
    .then((res) => {
      const blob = new Blob([res], {
        type: "application/vnd.ms-excel;charset=utf-8",
      });
      if ("download" in document.createElement("a")) {
        const link = document.createElement("a");
        link.download = "批量发货导入模板.xls";
        link.style.display = "none";
        link.href = URL.createObjectURL(blob);
        document.body.appendChild(link);
        link.click();
        URL.revokeObjectURL(link.href);
        document.body.removeChild(link);
      } else {
        navigator.msSaveBlob(blob, "批量发货导入模板.xls");
      }
    })
    .catch((err) => {});
}
</script>

<style lang="scss" scoped>
.step-list {
  width: 80%;
  min-width: 500px;
  max-width: 1160px;
  margin: 0 auto;
  display: flex;
  padding: 40px;
  justify-content: space-between;
}
h2,
.step-title {
  text-align: center;
  margin: 10px 0;
}
.step-title {
  font-size: 1.5em;
  font-weight: 600;
}
.tpl {
  margin: 50px 0;
  display: flex;
  justify-content: center;
}
.active {
  background: #efefef;
  border-radius: 0.8em;
}
.step-item {
  width: 100%;
  padding: 12px 20px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  transition: background-color 0.25s ease;
  cursor: pointer;

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 0.8em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .step-item {
    transition: none;
  }
}
img {
  width: 100px;
  height: 100px;
}
.success {
  align-items: center;
  flex-direction: column;
  > h2 {
    font-size: 28px;
    margin: 10px;
  }
  :deep(.btn) {
    margin: 10px;
  }
}
</style>
