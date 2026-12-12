<template>
  <div class="apply-after-sale">
    <UserCenterLayout>
      <div class="page-top">
        <button type="button" class="back-link" @click="router.back()">‹ 返回订单</button>
      </div>

      <el-skeleton v-if="pageLoading" :rows="6" animated class="page-skeleton" />

      <div v-else-if="loadError" class="state-box">
        <p class="state-text">售后商品信息加载失败，请稍后重试</p>
        <el-button type="primary" size="small" @click="getInfo">重新加载</el-button>
      </div>

      <template v-else>
        <!-- 商品摘要卡片 -->
        <div class="goods-card" v-for="(goods, index) in goodsData" :key="index">
          <img class="goods-img" :src="goods.image" width="64" height="64" loading="lazy" decoding="async" alt="" />
          <div class="goods-info">
            <div class="goods-name">{{ goods.goodsName }}</div>
            <div class="goods-meta">
              <span class="goods-price">{{ $filters.unitPrice(goods.applyRefundPrice, "¥") }}</span>
              <span class="goods-num">可申请数量：{{ goods.num }} 件</span>
            </div>
          </div>
        </div>

        <el-form
          :model="form"
          ref="formRef"
          class="after-sale-form"
          :rules="rules"
          label-position="left"
          label-width="96px"
        >
          <el-form-item label="售后类别">
            <el-radio-group v-model="form.serviceType" @change="changeReason">
              <el-radio v-if="info.returnGoods" value="RETURN_GOODS">退货退款</el-radio>
              <el-radio v-if="info.returnMoney" value="RETURN_MONEY">仅退款</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="提交数量" prop="num">
            <el-input-number
              v-model="form.num"
              :min="1"
              :max="maxApplyNum"
              :precision="0"
              aria-label="提交数量"
            />
          </el-form-item>

          <el-form-item label="提交原因" prop="reason">
            <el-select
              v-model="form.reason"
              :key="form.serviceType"
              class="form-control"
              placeholder="请选择提交原因"
            >
              <el-option
                v-for="item in reasonList"
                :key="item.id"
                :label="item.reason"
                :value="item.id"
              />
            </el-select>
          </el-form-item>

          <el-form-item label="问题描述" prop="problemDesc">
            <el-input
              type="textarea"
              :rows="4"
              maxlength="500"
              show-word-limit
              class="form-control-wide"
              placeholder="请详细描述商品问题或退款原因"
              v-model="form.problemDesc"
            />
          </el-form-item>

          <el-form-item label="凭证图片">
            <div class="upload-section">
              <div class="upload-row">
                <div class="demo-upload-list" v-for="(img, index) in uploadList" :key="index">
                  <img :src="img" width="64" height="64" loading="lazy" decoding="async" alt="" />
                  <div class="demo-upload-list-cover">
                    <button type="button" class="cover-action-btn" aria-label="预览凭证图片" @click="handleView(img)">
                      <el-icon aria-hidden="true"><View /></el-icon>
                    </button>
                    <button type="button" class="cover-action-btn" aria-label="删除凭证图片" @click="handleRemove(index)">
                      <el-icon aria-hidden="true"><Delete /></el-icon>
                    </button>
                  </div>
                </div>
                <el-upload
                  v-if="uploadList.length < MAX_IMAGES"
                  class="upload-trigger"
                  :show-file-list="false"
                  :on-success="handleSuccess"
                  :before-upload="handleBeforeUpload"
                  accept=".jpg,.jpeg,.png"
                  :action="action"
                  :headers="accessToken"
                >
                  <button type="button" class="icon-upload" aria-label="上传售后凭证图片">
                    <el-icon :size="20" aria-hidden="true"><Camera /></el-icon>
                  </button>
                </el-upload>
              </div>
              <div class="describe">上传售后凭证，最多 {{ MAX_IMAGES }} 张（支持 jpg / png）</div>
            </div>
          </el-form-item>

          <el-form-item label="退款方式">
            <div class="static-value">{{ info.refundWay === "ORIGINAL" ? "原路退回" : "账号退款" }}</div>
          </el-form-item>

          <template v-if="info.accountType === 'BANK_TRANSFER' && info.applyRefundPrice != 0">
            <el-form-item label="开户行" prop="bankDepositName">
              <el-input v-model="form.bankDepositName" class="form-control" placeholder="请输入银行开户行" />
            </el-form-item>
            <el-form-item label="开户名" prop="bankAccountName">
              <el-input v-model="form.bankAccountName" class="form-control" placeholder="请输入银行开户名" />
            </el-form-item>
            <el-form-item label="银行账号" prop="bankAccountNumber">
              <el-input v-model="form.bankAccountNumber" class="form-control" inputmode="numeric" placeholder="请输入银行账号" />
            </el-form-item>
          </template>

          <el-form-item label="返回方式" v-if="form.serviceType === 'RETURN_GOODS'">
            <div class="static-value">快递至第三方卖家</div>
          </el-form-item>

          <el-form-item class="submit-item">
            <el-button type="primary" :loading="submitting" @click="apply">提交申请</el-button>
            <el-button @click="router.back()">取消</el-button>
          </el-form-item>
        </el-form>
      </template>

      <el-dialog title="图片预览" v-model="visible" width="640px" align-center>
        <img :src="previewImage" loading="lazy" decoding="async" alt="售后凭证图片预览" v-if="visible" style="width: 100%; display: block; border-radius: 6px" />
      </el-dialog>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Notice } from "@/utils/message";
import { Camera, Delete, View } from "@element-plus/icons-vue";
import { afterSaleReason, afterSaleInfo, applyAfterSale } from "@/api/member.js";
import { buyerUrl } from "@/plugins/request.js";
import storage from "@/plugins/storage";
import * as RegExp from "@/plugins/RegExp";

defineOptions({ name: "ApplyAfterSale" });

const MAX_IMAGES = 5;

const route = useRoute();
const router = useRouter();

const formRef = ref(null);
const pageLoading = ref(false);
const loadError = ref(false);
const submitting = ref(false);
const goodsData = ref([]);
const reasonList = ref([]);
const info = ref({});
const form = reactive({
  serviceType: "RETURN_GOODS",
  num: 1,
  reason: "",
  problemDesc: "",
  bankDepositName: "",
  bankAccountName: "",
  bankAccountNumber: "",
});
const uploadList = ref([]);
const action = buyerUrl + "/buyer/common/upload/file";
const accessToken = reactive({});
const visible = ref(false);
const previewImage = ref("");

const maxApplyNum = computed(() => Math.max(1, Number(info.value.num) || 1));

const checkNum = (rule, value, callback) => {
  const num = Number(value);
  if (value === "" || value === null || value === undefined) {
    callback(new Error("请填写提交数量"));
  } else if (num > maxApplyNum.value) {
    callback(new Error("提交数量不能大于可申请数量"));
  } else if (!RegExp.integer.test(String(num))) {
    callback(new Error("提交数量必须为正整数"));
  } else {
    callback();
  }
};

const rules = {
  num: [{ validator: checkNum, trigger: "change" }],
  reason: [{ required: true, message: "请选择提交原因", trigger: "change" }],
  problemDesc: [{ required: true, message: "请输入问题描述", trigger: "blur" }],
  bankAccountNumber: [
    { required: true, message: "请输入银行卡号", trigger: "blur" },
    {
      type: "string",
      pattern: /^[0-9]\d*$/,
      message: "请输入正确的银行卡号",
      trigger: "blur",
    },
  ],
  bankAccountName: [{ required: true, message: "请输入银行开户名", trigger: "blur" }],
  bankDepositName: [{ required: true, message: "请输入银行开户行", trigger: "blur" }],
};

/** 拉取可申请售后的商品项信息与对应售后原因 */
function getInfo() {
  pageLoading.value = true;
  loadError.value = false;
  afterSaleInfo(route.query.sn)
    .then((res) => {
      if (res && res.success && res.result) {
        info.value = res.result;
        goodsData.value = [res.result];
        form.num = Math.min(form.num || 1, maxApplyNum.value);
        if (!info.value.returnGoods && info.value.returnMoney) {
          form.serviceType = "RETURN_MONEY";
        }
        getReason(form.serviceType);
      } else {
        loadError.value = true;
      }
    })
    .catch(() => {
      loadError.value = true;
    })
    .finally(() => {
      pageLoading.value = false;
    });
}

/** 根据售后类型拉取可选原因列表 */
function getReason(type) {
  afterSaleReason(type).then((res) => {
    if (res && res.success) {
      reasonList.value = res.result || [];
    }
  });
}

/** 切换售后类型时清空并重新拉取原因列表 */
function changeReason(type) {
  form.reason = "";
  getReason(type);
  nextTick(() => {
    formRef.value?.clearValidate("reason");
  });
}

/**
 * 校验并提交售后申请；使用浅拷贝构建请求体，避免修改 info 原对象导致失败重试异常
 */
function apply() {
  if (submitting.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    const matchedReason = reasonList.value.find((item) => item.id == form.reason);
    const params = {
      ...info.value,
      ...form,
      problemDesc: String(form.problemDesc || "").trim(),
      images: uploadList.value.join(","),
      orderItemSn: route.query.sn,
      reason: matchedReason ? matchedReason.reason : form.reason,
    };
    submitting.value = true;
    applyAfterSale(params)
      .then((res) => {
        if (res.success) {
          Message.success("售后申请提交成功，请到售后订单查看！");
          router.push({ name: "AfterSale" });
        }
      })
      .finally(() => {
        submitting.value = false;
      });
  });
}

/** 预览凭证大图 */
function handleView(name) {
  previewImage.value = name;
  visible.value = true;
}

/** 移除指定凭证图片 */
function handleRemove(index) {
  uploadList.value.splice(index, 1);
}

/** 上传成功回调 */
function handleSuccess(res) {
  if (res && res.success && res.result) {
    if (uploadList.value.length < MAX_IMAGES) {
      uploadList.value.push(res.result);
    }
  } else {
    Message.error(res?.message || "图片上传失败，请重试");
  }
}

/** 上传前校验数量上限 */
function handleBeforeUpload() {
  const check = uploadList.value.length < MAX_IMAGES;
  if (!check) {
    Notice.warning({
      title: `最多可以上传 ${MAX_IMAGES} 张图片`,
    });
    return false;
  }
  return true;
}

onMounted(() => {
  accessToken.accessToken = storage.getItem("accessToken");
  getInfo();
});
</script>

<style lang="scss" scoped>
.page-top {
  margin-bottom: 12px;
}

.back-link {
  border: none;
  background: transparent;
  padding: 0;
  color: #6b7280;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.page-skeleton {
  padding: 12px 0;
}

.state-box {
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.state-text {
  margin: 0;
  color: #5a606c;
  font-size: 14px;
}

.goods-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border: 1px solid #eceef2;
  border-radius: 8px;
  background: #fafbfc;
  margin-bottom: 20px;
}

.goods-img {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  object-fit: cover;
  background: #fff;
}

.goods-info {
  min-width: 0;
  flex: 1;
}

.goods-name {
  color: #14171f;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
  word-break: break-word;
}

.goods-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 6px;
}

.goods-price {
  color: $theme_color;
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.goods-num {
  color: #6b7280;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.after-sale-form {
  max-width: 620px;

  :deep(.el-form-item__label) {
    color: #374151;
    font-size: 14px;
    font-weight: 500;
  }
}

.form-control {
  width: 320px;
  max-width: 100%;
}

.form-control-wide {
  width: 480px;
  max-width: 100%;
}

.static-value {
  color: #14171f;
  font-size: 14px;
}

.upload-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.describe {
  margin-top: 8px;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
}

.demo-upload-list {
  display: block;
  width: 64px;
  height: 64px;
  border: 1px solid #eceef2;
  border-radius: 6px;
  overflow: hidden;
  background: #f5f6f8;
  position: relative;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.demo-upload-list-cover {
  display: none;
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: rgba(20, 23, 31, 0.58);
}

.demo-upload-list:hover .demo-upload-list-cover,
.demo-upload-list:focus-within .demo-upload-list-cover {
  display: flex;
}

.cover-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: #fff;
  font-size: 16px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
}

.icon-upload {
  width: 64px;
  height: 64px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #d1d5db;
  border-radius: 6px;
  background: #fafbfc;
  color: #6b7280;
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    border-color: $theme_color;
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.submit-item {
  margin-top: 24px;
}
</style>
