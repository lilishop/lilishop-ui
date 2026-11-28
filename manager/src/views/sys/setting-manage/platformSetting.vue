<template>
  <div>
    <el-card>
      <el-tabs v-model="tabName" style="overflow: visible">
        <el-tab-pane label="基础设置" name="base">
          <div v-loading="loading" style="display:flex;position:relative">
            <el-form
              ref="baseForm"
              :model="base"
              label-width="140px"
              label-position="right"
              :rules="baseValidate"
              scroll-to-error
              @submit.prevent="saveBase"
            >
              <el-form-item label="网站名称" prop="siteName">
                <el-input v-model="base.siteName" name="siteName" autocomplete="off" placeholder="请输入网站名称" class="field-md" />
              </el-form-item>
              <el-form-item label="ICP证书号" prop="icp">
                <el-input v-model="base.icp" name="icp" autocomplete="off" spellcheck="false" placeholder="请输入ICP证书号" class="field-md" />
              </el-form-item>
              <el-form-item label="Logo" prop="logo">
                <upload-pic-input v-model="base.logo" class="field-md" />
              </el-form-item>
              <el-form-item label="商家中心Logo" prop="sellerLogo">
                <upload-pic-input v-model="base.sellerLogo" class="field-md" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" native-type="submit" style="width: 100px;margin-right:5px" :loading="saveLoading">
                  保存
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
        <el-tab-pane label="积分设置" name="point">
          <div v-loading="loading" style="display:flex;position:relative">
            <el-form
              ref="pointForm"
              :model="point"
              label-width="140px"
              label-position="right"
              :rules="pointValidate"
              scroll-to-error
              @submit.prevent="savePoint"
            >
              <el-form-item label="注册" prop="register">
                <el-input v-model="point.register" name="register" type="number" inputmode="numeric" autocomplete="off" placeholder="请输入注册赠送积分" class="field-md" />
              </el-form-item>
              <el-form-item label="登录" prop="login">
                <el-input v-model="point.login" name="login" type="number" inputmode="numeric" autocomplete="off" placeholder="请输入登录赠送积分" class="field-md" />
              </el-form-item>
              <el-form-item label="消费一元" prop="money">
                <el-input v-model="point.money" name="money" type="number" inputmode="numeric" autocomplete="off" placeholder="请输入积分" class="field-md" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" native-type="submit" style="width: 100px;margin-right:5px" :loading="saveLoading">
                  保存
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
        <el-tab-pane label="订单设置" name="order">
          <div v-loading="loading" style="display:flex;position:relative">
            <el-form
              ref="orderForm"
              :model="order"
              label-width="140px"
              label-position="right"
              :rules="orderValidate"
              scroll-to-error
              @submit.prevent="saveOrder"
            >
              <el-form-item label="自动取消 分钟" prop="autoCancel">
                <el-input v-model="order.autoCancel" name="autoCancel" type="number" inputmode="numeric" autocomplete="off" placeholder="请输入自动取消分钟" class="field-md" />
              </el-form-item>
              <el-form-item label="自动收货 天" prop="autoReceive">
                <el-input v-model="order.autoReceive" name="autoReceive" type="number" inputmode="numeric" autocomplete="off" placeholder="请输入自动收货天数" class="field-md" />
              </el-form-item>
              <el-form-item label="自动完成 天" prop="autoComplete">
                <el-input v-model="order.autoComplete" name="autoComplete" type="number" inputmode="numeric" autocomplete="off" placeholder="请输入自动完成天数" class="field-md" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" native-type="submit" style="width: 100px;margin-right:5px" :loading="saveLoading">
                  保存
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
        <el-tab-pane label="商品设置" name="goods">
          <div v-loading="loading" style="display:flex;position:relative">
            <el-form
              ref="goodsForm"
              :model="goods"
              label-width="140px"
              label-position="right"
              :rules="goodsValidate"
              @submit.prevent="saveGoods"
            >
              <el-form-item label="是否开启商品审核" prop="goodsCheck">
                <el-radio-group v-model="goods.goodsCheck">
                  <el-radio-button value="OPEN">开启</el-radio-button>
                  <el-radio-button value="CLOSE">关闭</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="自营店商品审核" prop="selfOperatedGoodsCheck">
                <el-radio-group v-model="goods.selfOperatedGoodsCheck">
                  <el-radio-button value="OPEN">需要审核</el-radio-button>
                  <el-radio-button value="CLOSE">无需审核</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" native-type="submit" style="width: 100px;margin-right:5px" :loading="saveLoading">
                  保存
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { ElMessage } from "element-plus";
import { getParams, editParams } from "@/api/platform.js";
import uploadPicInput from "@/components/lili/upload-pic-input";
import { regular } from "@/utils";

defineOptions({ name: "setting-manage" });

const route = useRoute();

const tabName = ref("base");
const loading = ref(false);
const saveLoading = ref(false);
const base = ref({
  siteName: "",
  icp: "",
  logo: "",
  sellerLogo: "",
});
const point = ref({
  register: "",
  login: "",
  money: "",
});
const order = ref({
  autoCancel: "",
  autoReceive: "",
  autoComplete: "",
});
const goods = ref({
  goodsCheck: "OPEN",
  selfOperatedGoodsCheck: "OPEN",
});
const baseValidate = {
  siteName: [{ required: true, message: "请输入网站名称", trigger: "blur" }],
  icp: [{ required: true, message: "请输入ICP证书号", trigger: "blur" }],
  logo: [{ required: true, message: "请上传网站 Logo", trigger: "change" }],
  sellerLogo: [{ required: true, message: "请上传商家中心 Logo", trigger: "change" }],
};
const positiveIntValidator = (_rule, value, callback) => {
  if (!regular.integer.test(value)) {
    callback(new Error("请输入正整数，且不为零"));
  } else {
    callback();
  }
};
const pointValidate = {
  register: [{ required: true, validator: positiveIntValidator, trigger: "blur" }],
  login: [{ required: true, validator: positiveIntValidator, trigger: "blur" }],
  money: [{ required: true, validator: positiveIntValidator, trigger: "blur" }],
};
const orderValidate = {
  autoCancel: [{ required: true, validator: positiveIntValidator, trigger: "blur" }],
  autoReceive: [{ required: true, validator: positiveIntValidator, trigger: "blur" }],
  autoComplete: [{ required: true, validator: positiveIntValidator, trigger: "blur" }],
};
const goodsValidate = {};

const baseForm = ref(null);
const pointForm = ref(null);
const orderForm = ref(null);
const goodsForm = ref(null);

function init() {
  loading.value = true;
  Promise.allSettled([
    getParams("base").then((res) => {
      if (res?.success && res.result) {
        base.value = res.result;
      }
    }),
    getParams("point").then((res) => {
      if (res?.success && res.result) {
        point.value = res.result;
      }
    }),
    getParams("order").then((res) => {
      if (res?.success && res.result) {
        order.value = res.result;
      }
    }),
    getParams("goods").then((res) => {
      if (res?.success && res.result) {
        goods.value = {
          goodsCheck: res.result.goodsCheck,
          selfOperatedGoodsCheck: res.result.selfOperatedGoodsCheck ?? res.result.goodsCheck,
        };
      }
    }),
  ]).finally(() => {
    loading.value = false;
  });
}

function saveSection(formRefInstance, dataRef, key) {
  if (saveLoading.value) return;
  formRefInstance.value?.validate((valid) => {
    if (!valid) return;
    saveLoading.value = true;
    const payload = { ...dataRef.value, id: key };
    editParams(payload, key)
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
        saveLoading.value = false;
      });
  });
}

function saveBase() {
  saveSection(baseForm, base, "base");
}
function savePoint() {
  saveSection(pointForm, point, "point");
}
function saveOrder() {
  saveSection(orderForm, order, "order");
}
function saveGoods() {
  saveSection(goodsForm, goods, "goods");
}

onMounted(() => {
  const name = route.query.name;
  if (name) {
    tabName.value = name;
  }
  init();
});
</script>

<style scoped lang="scss">
.field-md {
  width: 350px;
  max-width: 100%;
}
</style>
