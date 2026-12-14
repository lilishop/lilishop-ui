<template>
  <div class="shop-operation-page">
    <el-card shadow="never" class="header-card">
      <div class="page-header-row">
        <div class="header-left">
          <h1 class="page-header-title">{{ shopId ? "编辑店铺" : "添加店铺" }}</h1>
          <el-tag
            v-if="shopForm.storeDisable === 'APPLYING'"
            size="small"
            effect="light"
            type="warning"
          >
            待审核
          </el-tag>
          <span v-if="shopId" class="header-id mgmt-tabular">ID: {{ shopId }}</span>
        </div>
        <div class="header-actions">
          <el-button v-if="shopForm.storeDisable === 'APPLYING'" type="primary" @click="auditHandler">
            审核店铺
          </el-button>
          <el-button @click="back">返回</el-button>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <el-form
        ref="shopFormRef"
        :model="shopForm"
        label-width="130px"
        label-position="right"
        :rules="shopValidate"
        scroll-to-error
        class="shop-form"
        @submit.prevent
      >
        <el-tabs v-model="tabName" class="operation-tabs" style="overflow: visible">
          <el-tab-pane label="基本信息" class="tab" name="base">
            <div v-if="isRead" class="mask">只读不可修改</div>
            <div class="section-header">
              <span class="section-indicator" aria-hidden="true"></span>
              <span class="section-title">基本信息</span>
            </div>

            <el-form-item label="会员名称" prop="memberName">
              <div class="item">
                <el-input
                  v-model="shopForm.memberName"
                  name="memberName"
                  autocomplete="off"
                  spellcheck="false"
                  disabled
                  placeholder="请选择开店会员"
                />
                <el-button v-if="!$route.query.shopId" :loading="memberCheckLoading" @click="selectMember()">
                  选择会员
                </el-button>
              </div>
            </el-form-item>

            <el-form-item label="店铺名称" prop="storeName">
              <el-input
                v-model="shopForm.storeName"
                name="storeName"
                autocomplete="off"
                placeholder="请输入店铺名称"
                clearable
                class="field-md"
              />
            </el-form-item>

            <el-form-item label="是否自营" prop="selfOperated">
              <el-radio-group v-model="shopForm.selfOperated">
                <el-radio-button value="true">自营</el-radio-button>
                <el-radio-button value="false">非自营</el-radio-button>
              </el-radio-group>
            </el-form-item>

            <el-form-item label="店铺所在地" prop="storeAddressPath">
              <div class="address-inline">
                <span class="address-text">{{ shopForm.storeAddressPath || "暂无地址" }}</span>
                <el-button @click="handleClickAddress('storeAddressPath')">选择</el-button>
              </div>
            </el-form-item>

            <el-form-item label="店铺详细地址" prop="storeAddressDetail">
              <el-input
                v-model="shopForm.storeAddressDetail"
                name="storeAddressDetail"
                autocomplete="street-address"
                placeholder="请输入店铺详细地址"
                clearable
                class="field-md"
              />
            </el-form-item>

            <el-form-item label="店铺logo" class="storeLogo">
              <div class="store-logo-block">
                <el-avatar
                  shape="square"
                  :size="96"
                  :src="shopForm.storeLogo"
                  :alt="shopForm.storeName ? `${shopForm.storeName} Logo` : '店铺 Logo'"
                />
                <el-button type="primary" plain size="small" @click="handleCLickImg('storeLogo')">
                  选择图片
                </el-button>
              </div>
            </el-form-item>

            <el-form-item label="店铺简介" prop="storeDesc">
              <el-input
                v-model="shopForm.storeDesc"
                name="storeDesc"
                type="textarea"
                :rows="4"
                maxlength="200"
                show-word-limit
                placeholder="请输入店铺简介"
                clearable
                class="field-lg"
              />
            </el-form-item>

            <div class="section-header section-header-spaced">
              <span class="section-indicator" aria-hidden="true"></span>
              <span class="section-title">退货收件地址</span>
            </div>

            <el-form-item label="收件人姓名" prop="salesConsigneeName">
              <el-input
                v-model="shopForm.salesConsigneeName"
                name="salesConsigneeName"
                autocomplete="name"
                placeholder="请输入收件人姓名"
                clearable
                class="field-md"
              />
            </el-form-item>
            <el-form-item label="收件人手机" prop="salesConsigneeMobile">
              <el-input
                v-model="shopForm.salesConsigneeMobile"
                name="salesConsigneeMobile"
                type="tel"
                inputmode="tel"
                autocomplete="tel"
                spellcheck="false"
                placeholder="请输入收件人手机号"
                clearable
                maxlength="11"
                class="field-md"
              />
            </el-form-item>
            <el-form-item label="地址信息">
              <div class="address-inline">
                <span class="address-text">{{ shopForm.salesConsigneeAddressPath || "暂无地址" }}</span>
                <el-button @click="handleClickAddress('salesConsigneeAddressPath')">选择</el-button>
              </div>
            </el-form-item>
            <el-form-item label="详细地址">
              <el-input
                v-model="shopForm.salesConsigneeDetail"
                name="salesConsigneeDetail"
                autocomplete="street-address"
                placeholder="请输入退货详细地址"
                clearable
                class="field-md"
              />
            </el-form-item>
          </el-tab-pane>

          <!-- 入驻信息 -->
          <el-tab-pane label="入驻信息" class="tab" name="entry">
            <div v-if="isRead" class="mask">只读不可修改</div>
            <div v-loading="loading">
              <div class="section-header">
                <span class="section-indicator" aria-hidden="true"></span>
                <span class="section-title">公司信息</span>
              </div>

              <el-form-item label="公司名称" prop="companyName">
                <el-input
                  v-model="shopForm.companyName"
                  name="companyName"
                  autocomplete="organization"
                  placeholder="请输入公司名称"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="公司电话" prop="companyPhone">
                <el-input
                  v-model="shopForm.companyPhone"
                  name="companyPhone"
                  type="tel"
                  inputmode="tel"
                  autocomplete="tel"
                  spellcheck="false"
                  placeholder="请输入公司电话"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="公司所在地" prop="companyAddressIdPath">
                <div class="address-inline">
                  <span class="address-text">{{ shopForm.companyAddressPath || "暂无地址" }}</span>
                  <el-button @click="handleClickAddress('companyAddressPath')">选择</el-button>
                </div>
              </el-form-item>
              <el-form-item label="公司详细地址" prop="companyAddress">
                <el-input
                  v-model="shopForm.companyAddress"
                  name="companyAddress"
                  autocomplete="street-address"
                  placeholder="请输入公司详细地址"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="员工总数" prop="employeeNum">
                <el-input-number
                  v-model="shopForm.employeeNum"
                  style="width: 180px; max-width: 100%"
                  :min="1"
                  :max="9999999"
                />
              </el-form-item>
              <el-form-item label="注册资金" prop="registeredCapital">
                <el-input-number
                  v-model="shopForm.registeredCapital"
                  style="width: 180px; max-width: 100%"
                  :min="1"
                  :max="9999999"
                />
                <span class="unit-label">万</span>
              </el-form-item>
              <el-form-item label="联系人姓名" prop="linkName">
                <el-input
                  v-model="shopForm.linkName"
                  name="linkName"
                  autocomplete="name"
                  placeholder="请输入联系人姓名"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="联系人手机" prop="linkPhone">
                <el-input
                  v-model="shopForm.linkPhone"
                  name="linkPhone"
                  type="tel"
                  inputmode="tel"
                  autocomplete="tel"
                  spellcheck="false"
                  maxlength="11"
                  placeholder="请输入联系人手机号"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="电子邮箱" prop="companyEmail">
                <el-input
                  v-model="shopForm.companyEmail"
                  name="companyEmail"
                  type="email"
                  autocomplete="email"
                  spellcheck="false"
                  placeholder="请输入电子邮箱"
                  clearable
                  class="field-md"
                />
              </el-form-item>

              <div class="section-header section-header-spaced">
                <span class="section-indicator" aria-hidden="true"></span>
                <span class="section-title">营业执照信息</span>
              </div>

              <el-form-item label="营业执照号" prop="licenseNum">
                <el-input
                  v-model="shopForm.licenseNum"
                  name="licenseNum"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="请输入营业执照号"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="法定经营范围" prop="scope">
                <el-input
                  v-model="shopForm.scope"
                  name="scope"
                  autocomplete="off"
                  placeholder="请输入法定经营范围"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="营业执照电子版" prop="licencePhoto">
                <div class="store-logo-block">
                  <el-avatar
                    shape="square"
                    :size="96"
                    :src="shopForm.licencePhoto"
                    alt="营业执照电子版"
                  />
                  <el-button type="primary" plain size="small" @click="handleCLickImg('licencePhoto')">
                    选择图片
                  </el-button>
                </div>
              </el-form-item>

              <div class="section-header section-header-spaced">
                <span class="section-indicator" aria-hidden="true"></span>
                <span class="section-title">法人信息</span>
              </div>

              <el-form-item label="法人姓名" prop="legalName">
                <el-input
                  v-model="shopForm.legalName"
                  name="legalName"
                  autocomplete="name"
                  placeholder="请输入法人姓名"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="法人证件号" prop="legalId">
                <el-input
                  v-model="shopForm.legalId"
                  name="legalId"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="请输入法人证件号"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="法人身份证照片" prop="legalPhoto">
                <div class="legal-photo-block">
                  <div class="legal-photo-list">
                    <button
                      type="button"
                      class="legal-photo-btn"
                      aria-label="上传法人身份证正面照片"
                      @click="handleCLickImg('legalPhoto', 0)"
                    >
                      <el-avatar
                        class="legal-photo"
                        shape="square"
                        :size="96"
                        :src="shopForm.legalPhoto[0]"
                        alt="法人身份证正面照片"
                      />
                    </button>
                    <button
                      type="button"
                      class="legal-photo-btn"
                      aria-label="上传法人身份证反面照片"
                      @click="handleCLickImg('legalPhoto', 1)"
                    >
                      <el-avatar
                        class="legal-photo"
                        shape="square"
                        :size="96"
                        :src="shopForm.legalPhoto[1]"
                        alt="法人身份证反面照片"
                      />
                    </button>
                  </div>
                  <div class="form-tip">点击图片上传身份证正反面，要求身份证清晰，四角无缺漏</div>
                </div>
              </el-form-item>

              <div class="section-header section-header-spaced">
                <span class="section-indicator" aria-hidden="true"></span>
                <span class="section-title">结算银行信息</span>
              </div>

              <el-form-item label="银行开户名" prop="settlementBankAccountName">
                <el-input
                  v-model="shopForm.settlementBankAccountName"
                  name="settlementBankAccountName"
                  autocomplete="off"
                  placeholder="请输入银行开户名"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="银行账号" prop="settlementBankAccountNum">
                <el-input
                  v-model="shopForm.settlementBankAccountNum"
                  name="settlementBankAccountNum"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="请输入银行账号"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="银行支行名称" prop="settlementBankBranchName">
                <el-input
                  v-model="shopForm.settlementBankBranchName"
                  name="settlementBankBranchName"
                  autocomplete="off"
                  placeholder="请输入银行支行名称"
                  clearable
                  class="field-md"
                />
              </el-form-item>
              <el-form-item label="支行联行号" prop="settlementBankJointName">
                <el-input
                  v-model="shopForm.settlementBankJointName"
                  name="settlementBankJointName"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="请输入支行联行号"
                  clearable
                  class="field-md"
                />
              </el-form-item>
            </div>
          </el-tab-pane>

          <el-tab-pane label="经营范围" class="tab" name="category">
            <div v-if="isRead" class="mask">只读不可修改</div>
            <el-form-item label="经营类目" prop="goodsManagementCategory">
              <div class="category-panel">
                <div class="category-toolbar">
                  <el-checkbox
                    v-model="checkAll"
                    :indeterminate="indeterminate"
                    @change="handleCheckAll"
                  >
                    全选
                  </el-checkbox>
                  <span class="category-count mgmt-tabular" aria-live="polite">
                    已选 {{ checkAllGroup.length }} / {{ categories.length }} 项
                  </span>
                </div>
                <el-checkbox-group
                  v-model="checkAllGroup"
                  class="category-grid"
                  @change="checkAllGroupChange"
                >
                  <el-checkbox
                    v-for="(item, i) in categories"
                    :key="i + 1"
                    :value="String(item.id)"
                  >
                    {{ item.name }}
                  </el-checkbox>
                </el-checkbox-group>
              </div>
            </el-form-item>
          </el-tab-pane>

          <el-tab-pane label="结算信息" class="tab" name="settlement">
            <div v-if="isRead" class="mask">只读不可修改</div>
            <el-alert type="info" :closable="false" show-icon class="settlement-alert">
              已添加 <span class="theme_color mgmt-tabular">{{ settlementCycle.length }}</span>
              个结算日，最多可添加 5 个结算日，当月不包含所设日期时，将会顺延到下一个结算日
            </el-alert>
            <el-form-item label="结算日期">
              <div class="settlement-panel">
                <div class="settlement-tags">
                  <el-tag
                    v-for="item in settlementCycle"
                    :key="item"
                    closable
                    effect="light"
                    class="settlement-tag mgmt-tabular"
                    @close="removesettlementCycle(item)"
                  >
                    每月 {{ item }} 日
                  </el-tag>
                  <span v-if="!settlementCycle.length" class="settlement-empty">暂未添加结算日</span>
                </div>
                <div class="settlement-actions">
                  <template v-if="settlementShow">
                    <el-input-number
                      v-model="day"
                      size="small"
                      :max="31"
                      :min="1"
                      aria-label="结算日期（每月 1 至 31 日）"
                    />
                    <el-button
                      v-if="addSettlementConfirmBtn"
                      type="primary"
                      size="small"
                      @click="addsettlementCycleConfirm"
                    >
                      确认
                    </el-button>
                    <el-button size="small" @click="cancelSettlementCycle">取消</el-button>
                  </template>
                  <el-button
                    v-if="addSettlementBtn && settlementCycle.length < 5"
                    type="primary"
                    plain
                    size="small"
                    @click="addsettlementCycle"
                  >
                    + 添加结算日期
                  </el-button>
                </div>
              </div>
            </el-form-item>

            <el-form-item label="佣金收取方式" prop="commissionMode">
              <div class="commission-config-field">
                <el-radio-group
                  v-model="shopForm.commissionMode"
                  @change="handleCommissionModeChange"
                >
                  <el-radio value="CATEGORY">按商品分类</el-radio>
                  <el-radio value="STORE">按店铺统一比例</el-radio>
                </el-radio-group>
                <div class="commission-field-tip">
                  默认按商品末级分类佣金比例收取；修改规则仅对新创建订单生效，不影响已下单及历史流水。
                </div>
              </div>
            </el-form-item>

            <el-form-item
              v-if="shopForm.commissionMode === 'STORE'"
              label="店铺佣金比例"
              prop="commissionRate"
            >
              <div class="commission-rate-row">
                <el-input-number
                  v-model="shopForm.commissionRate"
                  :min="0"
                  :max="100"
                  :precision="2"
                  :controls="false"
                  placeholder="请输入 0-100 的佣金比例"
                  class="commission-rate-input"
                />
                <span class="commission-rate-unit">%</span>
                <span class="commission-field-tip">填 0 表示该店铺免平台交易佣金</span>
              </div>
            </el-form-item>
          </el-tab-pane>
        </el-tabs>
      </el-form>

      <div class="step-footer-actions">
        <el-button v-show="tabNameList.indexOf(tabName) > 0" @click="prev">上一步</el-button>
        <el-button
          v-show="tabNameList.indexOf(tabName) < tabNameList.length - 1"
          type="primary"
          @click="next"
        >
          下一步
        </el-button>
        <el-button
          v-if="!isRead"
          v-show="tabNameList.indexOf(tabName) === tabNameList.length - 1"
          type="primary"
          :loading="submitLoading"
          @click="save"
        >
          {{ shopId ? "保存修改" : "确认添加" }}
        </el-button>
      </div>
    </el-card>

    <el-dialog
      v-model="picModelFlag"
      title="选择图片"
      width="min(1200px, 92vw)"
      class="shop-op-dialog"
      append-to-body
      align-center
      destroy-on-close
      :show-close="true"
    >
      <ossManage
        ref="ossManageRef"
        :isComponent="true"
        :initialize="picModelFlag"
        @callback="callbackSelected"
      />
    </el-dialog>

    <el-dialog
      v-model="memberModalFlag"
      title="选择会员"
      width="min(1200px, 92vw)"
      class="shop-op-dialog"
      append-to-body
      align-center
      destroy-on-close
      :show-close="true"
    >
      <memberLayout
        v-if="memberModalFlag"
        ref="memberLayoutRef"
        :selectedMember="true"
        @callback="callbackMember"
      />
    </el-dialog>

    <el-dialog
      v-model="auditModel"
      title="审核店铺"
      width="min(380px, 92vw)"
      class="shop-op-dialog"
      append-to-body
      align-center
      :show-close="true"
    >
      <div class="audit-dialog-body">
        <p>您确认要审核通过该店铺吗？</p>
      </div>
      <template #footer>
        <el-button type="danger" :loading="auditModalLoading" @click="audit('REFUSED')">驳回</el-button>
        <el-button type="primary" :loading="auditModalLoading" @click="audit('PASS')">通过</el-button>
      </template>
    </el-dialog>

    <multipleMap ref="map" @callback="getAddress" />
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router";
import { ElMessageBox } from "element-plus";
import memberLayout from "@/views/member/list/index";
import ossManage from "@/views/sys/oss-manage/ossManage";
import { getCategoryTree } from "@/api/goods";
import { shopDetail, shopAdd, shopEdit, getShopByMemberId, shopAudit } from "@/api/shops";
import multipleMap from "@/components/map/multiple-map";
import { Message } from "@/utils/message";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "shop-operation" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const shopFormRef = ref(null);
const ossManageRef = ref(null);
const memberLayoutRef = ref(null);
const map = ref(null);

const shopId = ref(route.query.shopId); // 店铺id
const isRead = ref(false); // 是否只读，只有在店铺通过审核才可修改
const selectedFormBtnName = ref(""); // 点击图片绑定form
const loading = ref(false);
const memberCheckLoading = ref(false);
const auditModel = ref(false);
const auditModalLoading = ref(false);
const picModelFlag = ref(false); // 图片选择器
const address = ref(""); // 地址
const returnAddress = ref(""); // 退货地址
const memberModalFlag = ref(false); // 商家账号
const settlementShow = ref(false); // 是否展示结算日输入框
const addSettlementConfirmBtn = ref(false); // 添加结算日确认按钮
const addSettlementBtn = ref(true); // 添加结算日按钮
const day = ref(1); // 结算日
const tabName = ref("base"); // tab栏name值
const tabNameList = ref(["base", "entry", "category", "settlement"]); // tab栏name值数组
const shopValidate = reactive({
  // 表单验证规则
  memberName: [{ required: true, message: "会员不能为空" }],
  storeAddressPath: [{ required: true, message: "店铺地址不能为空" }],
  storeName: [{ required: true, message: "店铺名称不能为空" }],
  companyAddress: [{ required: true, message: "公司地址不能为空" }],
  storeAddressDetail: [{ required: true, message: "店铺详细地址不能为空" }],
  storeDesc: [{ required: true, message: "店铺简介不能为空" }],
  companyName: [{ required: true, message: "公司名称不能为空" }],
  companyPhone: [{ required: true, message: "公司电话不能为空" }],
  employeeNum: [
    {
      required: true,
      type: "number",
      message: "员工总数不能为空",
      trigger: "blur",
    },
  ],
  companyAddressIdPath: [{ required: true, message: "请选择公司地址" }],
  registeredCapital: [
    {
      required: true,
      type: "number",
      message: "注册资金不能为空",
      trigger: "blur",
    },
  ],
  linkName: [{ required: true, message: "联系人姓名不能为空" }],
  linkPhone: [
    { required: true, message: "联系人手机号不能为空" },
    {
      type: "string",
      pattern: /^1[3-9]\d{9}$/,
      message: "手机号格式出错",
      trigger: "blur",
    },
  ],
  companyEmail: [
    { required: true, message: "邮箱不能为空" },
    { type: "email", message: "邮箱格式错误" },
  ],
  licenseNum: [{ required: true, message: "营业执照号不能为空" }],
  scope: [{ required: true, message: "法定经营范围不能为空" }],
  licencePhoto: [{ required: true, message: "营业执照电子版不能为空" }],
  legalName: [{ required: true, message: "法人姓名不能为空" }],
  legalId: [{ required: true, message: "法人证件号不能为空" }],
  settlementBankAccountName: [{ required: true, message: "银行开户名不能为空" }],
  settlementBankAccountNum: [{ required: true, message: "银行账号不能为空" }],
  settlementBankBranchName: [{ required: true, message: "银行支行名称不能为空" }],
  settlementBankJointName: [{ required: true, message: "支行联行号不能为空" }],
  salesConsigneeMobile: [
    {
      type: "string",
      pattern: /^1[3-9]\d{9}$/,
      message: "手机号格式出错",
      trigger: "blur",
    },
  ],
  commissionRate: [
    {
      validator: (_rule, value, callback) => {
        if (shopForm.value.commissionMode !== "STORE") {
          callback();
          return;
        }
        if (value === null || value === undefined || value === "") {
          callback(new Error("按店铺收取佣金时请填写店铺佣金比例"));
          return;
        }
        const num = Number(value);
        if (Number.isNaN(num) || num < 0 || num > 100) {
          callback(new Error("店铺佣金比例需在 0 至 100 之间"));
          return;
        }
        callback();
      },
      trigger: ["blur", "change"],
    },
  ],
});

/** 表单字段到所属 Tab 的映射，用于跨 Tab 校验失败时自动定位。 */
const fieldTabMap = {
  memberName: "base",
  storeName: "base",
  selfOperated: "base",
  storeAddressPath: "base",
  storeAddressDetail: "base",
  storeDesc: "base",
  salesConsigneeName: "base",
  salesConsigneeMobile: "base",
  companyName: "entry",
  companyPhone: "entry",
  companyAddressIdPath: "entry",
  companyAddress: "entry",
  employeeNum: "entry",
  registeredCapital: "entry",
  linkName: "entry",
  linkPhone: "entry",
  companyEmail: "entry",
  licenseNum: "entry",
  scope: "entry",
  licencePhoto: "entry",
  legalName: "entry",
  legalId: "entry",
  legalPhoto: "entry",
  settlementBankAccountName: "entry",
  settlementBankAccountNum: "entry",
  settlementBankBranchName: "entry",
  settlementBankJointName: "entry",
  goodsManagementCategory: "category",
  commissionMode: "settlement",
  commissionRate: "settlement",
};
const indeterminate = ref(true); // 复选框全选样式
const checkAll = ref(false); // 全选
const checkAllGroup = ref([]); // 全选数组
const submitLoading = ref(false); // 添加或编辑提交状态
const settlementCycle = ref([]); // 结算日
const shopForm = ref({
  storeAddressPath: "",
  settlementCycle: "",
  selfOperated: "false",
  memberName: "",
  companyName: "",
  addressPath: "",
  addressIdPath: "",
  companyAddressPath: "",
  companyAddressIdPath: "",
  companyAddress: "",
  companyEmail: "",
  employeeNum: 1,
  registeredCapital: 1,
  linkName: "",
  linkPhone: "",
  licenseNum: "",
  scope: "",
  licencePhoto: "",
  legalName: "",
  legalId: "",
  legalPhoto: ["", ""],
  companyPhone: "",
  settlementBankAccountName: "",
  settlementBankAccountNum: "",
  settlementBankBranchName: "",
  settlementBankJointName: "",
  businesses: "",
  storeName: "",
  storeLogo: "",
  storeDesc: "",
  ddCode: "",
  commissionMode: "CATEGORY",
  commissionRate: null,
});
const categories = ref([]); // 分类
const infoResult = ref({}); // 店铺详情
const picIndex = ref(""); // 存储身份证图片下标，方便赋值
const currentAddress = ref(""); // 当前选中的地址
const initialSnapshot = ref("");
const bypassLeaveGuard = ref(false);

function buildFormSnapshot() {
  return JSON.stringify({
    form: shopForm.value,
    categories: checkAllGroup.value,
    settlementCycle: settlementCycle.value,
  });
}

function markFormClean() {
  initialSnapshot.value = buildFormSnapshot();
}

function hasUnsavedChanges() {
  if (isRead.value || bypassLeaveGuard.value || !initialSnapshot.value) return false;
  return buildFormSnapshot() !== initialSnapshot.value;
}

function handleBeforeUnload(e) {
  if (!hasUnsavedChanges()) return;
  e.preventDefault();
  e.returnValue = "";
}

onBeforeRouteLeave(async () => {
  if (!hasUnsavedChanges()) return true;
  try {
    await ElMessageBox.confirm("当前表单有未保存的修改，确定要离开吗？", "提示", {
      confirmButtonText: "离开",
      cancelButtonText: "继续编辑",
      type: "warning",
    });
    return true;
  } catch {
    return false;
  }
});

onMounted(() => {
  window.addEventListener("beforeunload", handleBeforeUnload);
});

onBeforeUnmount(() => {
  window.removeEventListener("beforeunload", handleBeforeUnload);
});

function back() {
  appStore.removeTag("shop-operation");
  if (window.history.length > 1) {
    router.go(-1);
  } else {
    router.push({ path: "/shopList" });
  }
}

// 选择地址
function handleClickAddress(val) {
  currentAddress.value = val;
  map.value.open();
}

// 选择会员的回调
function callbackMember(val) {
  if (!val || memberCheckLoading.value) return;
  memberCheckLoading.value = true;
  getShopByMemberId(val.id)
    .then((res) => {
      if (res && res.success) {
        if (res.result != null) {
          Message.error("当前会员已经拥有店铺");
        } else {
          shopForm.value.memberId = val.id;
          shopForm.value.memberName = val.username;
        }
        memberModalFlag.value = false;
      }
    })
    .catch(() => {
      Message.error("校验会员店铺状态失败，请稍后重试");
    })
    .finally(() => {
      memberCheckLoading.value = false;
    });
}

// 选择会员
function selectMember() {
  memberModalFlag.value = true;
}

// 删除所选择的结算日
function removesettlementCycle(name) {
  settlementCycle.value = settlementCycle.value.filter((i) => i !== name);
}

// 确认添加方法
function addsettlementCycle() {
  settlementShow.value = true;
  addSettlementConfirmBtn.value = true;
  addSettlementBtn.value = false;
}

// 添加结算日
function addsettlementCycleConfirm() {
  if (!day.value) {
    Message.warning("请输入正确的结算日，1-31的整数");
    return;
  }
  if (settlementCycle.value.map(String).includes(String(day.value))) {
    Message.warning("已有该结算日，不能重复输入");
    return;
  }
  settlementCycle.value.push(day.value);
  addSettlementConfirmBtn.value = false;
  addSettlementBtn.value = true;
  settlementShow.value = false;
  day.value = 1;
}

// 取消添加结算日
function cancelSettlementCycle() {
  addSettlementConfirmBtn.value = false;
  addSettlementBtn.value = true;
  settlementShow.value = false;
  day.value = 1;
}

// 选择图片modal
function handleCLickImg(val, index) {
  picModelFlag.value = true;
  selectedFormBtnName.value = val;
  picIndex.value = index;
  nextTick(() => {
    if (ossManageRef.value) {
      ossManageRef.value.selectImage = true;
    }
  });
}

// 图片回显
function callbackSelected(val) {
  picModelFlag.value = false;
  if (picIndex.value === 0 || picIndex.value === 1) {
    shopForm.value[selectedFormBtnName.value][picIndex.value] = val.url;
  } else {
    shopForm.value[selectedFormBtnName.value] = val.url;
  }
  picIndex.value = "";
}

// 初始化数据
function init() {
  getCategories();
  if (shopId.value) {
    getShopDetail();
  } else {
    markFormClean();
  }
}

function next() {
  const index = tabNameList.value.indexOf(tabName.value) + 1;
  tabName.value = tabNameList.value[index];
}

function prev() {
  const index = tabNameList.value.indexOf(tabName.value) - 1;
  tabName.value = tabNameList.value[index];
}

// 切换佣金收取方式
function handleCommissionModeChange(mode) {
  if (mode !== "STORE") {
    shopForm.value.commissionRate = null;
    shopFormRef.value?.clearValidate?.("commissionRate");
  }
}

// 获取店铺详情
function getShopDetail() {
  loading.value = true;
  shopDetail(shopId.value)
    .then((res) => {
      if (res && res.success) {
        infoResult.value = res.result;
        shopForm.value = res.result;
        shopForm.value.selfOperated = shopForm.value.selfOperated ? "true" : "false";
        shopForm.value.commissionMode = shopForm.value.commissionMode || "CATEGORY";
        shopForm.value.commissionRate =
          shopForm.value.commissionMode === "STORE" &&
          shopForm.value.commissionRate !== null &&
          shopForm.value.commissionRate !== undefined &&
          shopForm.value.commissionRate !== ""
            ? Number(shopForm.value.commissionRate)
            : null;

        checkAllGroup.value = shopForm.value.goodsManagementCategory
          ? shopForm.value.goodsManagementCategory.split(",").filter(Boolean)
          : [];
        if (shopForm.value.settlementCycle) {
          settlementCycle.value = shopForm.value.settlementCycle.split(",").filter(Boolean);
        }
        shopForm.value.legalPhoto = shopForm.value.legalPhoto
          ? shopForm.value.legalPhoto.split(",")
          : ["", ""];

        address.value = shopForm.value.companyAddressIdPath;
        returnAddress.value = shopForm.value.salesConsigneeAddressId;
        markFormClean();
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

// 保存
function save() {
  if (submitLoading.value) return;
  shopFormRef.value.validate((valid, invalidFields) => {
    if (settlementShow.value) {
      Message.error("请确认当前所填结算日信息");
      tabName.value = "settlement";
      return;
    }
    if (!checkAllGroup.value || checkAllGroup.value.length === 0) {
      Message.error("请选择店铺经营类目");
      tabName.value = "category";
      return;
    }
    if (!valid) {
      const firstKey = invalidFields ? Object.keys(invalidFields)[0] : "";
      const firstMsg =
        (firstKey && invalidFields[firstKey]?.[0]?.message) || "请检查必填项后再提交";
      const targetTab = firstKey ? fieldTabMap[firstKey] : "";
      if (targetTab && targetTab !== tabName.value) {
        tabName.value = targetTab;
      }
      Message.warning(firstMsg);
      if (firstKey) {
        nextTick(() => {
          shopFormRef.value?.scrollToField?.(firstKey);
        });
      }
      return;
    }
    const params = JSON.parse(JSON.stringify(shopForm.value));
    params.goodsManagementCategory = checkAllGroup.value;
    params.settlementCycle = settlementCycle.value;
    params.commissionMode = params.commissionMode || "CATEGORY";
    if (params.commissionMode !== "STORE") {
      delete params.commissionRate;
    }
    if (shopId.value) {
      delete params.memberId;
      submitLoading.value = true;
      shopEdit(shopId.value, filterFun(params))
        .then((res) => {
          if (res && res.success) {
            bypassLeaveGuard.value = true;
            Message.success("编辑成功");
            router.push({ name: "shopList" });
          }
        })
        .catch(() => {})
        .finally(() => {
          submitLoading.value = false;
        });
    } else {
      if (!params.memberName) {
        Message.error("请选择开店的会员");
        tabName.value = "base";
        return;
      }
      submitLoading.value = true;
      shopAdd(filterFun(params))
        .then((resp) => {
          if (resp && resp.success) {
            bypassLeaveGuard.value = true;
            Message.success("添加成功");
            shopForm.value = {};
            router.push({ name: "shopList" });
          }
        })
        .catch(() => {})
        .finally(() => {
          submitLoading.value = false;
        });
    }
  });
}

// 筛选值为空的参数（保留数值 0 与布尔值 false，避免免佣比例 0% 被误删）
function filterFun(params) {
  Object.entries(params).forEach(([key, val]) => {
    if (val === undefined || val === null || val === "" || val === "null") {
      delete params[key];
    }
  });
  return params;
}

// 点击定位获取店铺地址
function getAddress(val) {
  if (val.type === "select") {
    const paths = val.data.map((item) => item.name).join(",");
    const ids = val.data.map((item) => item.id).join(",");

    if (currentAddress.value === "storeAddressPath") {
      shopForm.value.storeAddressPath = paths;
      shopForm.value.storeAddressIdPath = ids;
      shopForm.value.center = val.data[val.data.length - 1].center;
    } else if (currentAddress.value === "salesConsigneeAddressPath") {
      shopForm.value.salesConsigneeAddressPath = paths;
      shopForm.value.salesConsigneeAddressId = ids;
    } else if (currentAddress.value === "companyAddressPath") {
      shopForm.value.companyAddressPath = paths;
      shopForm.value.companyAddressIdPath = ids;
    }
  } else {
    if (currentAddress.value === "storeAddressPath") {
      shopForm.value.storeCenter = val.data.position.lng + "," + val.data.position.lat;
      shopForm.value.storeAddressPath = val.data.addr;
      shopForm.value.storeAddressIdPath = val.data.addrId;
    } else if (currentAddress.value === "salesConsigneeAddressPath") {
      shopForm.value.salesConsigneeAddressPath = val.data.addr;
      shopForm.value.salesConsigneeAddressId = val.data.addrId;
    } else if (currentAddress.value === "companyAddressPath") {
      shopForm.value.companyAddressPath = val.data.addr;
      shopForm.value.companyAddressIdPath = val.data.addrId;
    }
  }
}

// 全部选中
function handleCheckAll(checked) {
  indeterminate.value = false;
  if (checked) {
    const checkAllDate = [];
    categories.value.forEach((i) => checkAllDate.push(String(i.id)));
    checkAllGroup.value = checkAllDate;
  } else {
    checkAllGroup.value = [];
  }
}

// 经营类目的选择
function checkAllGroupChange(data) {
  if (data.length === categories.value.length) {
    indeterminate.value = false;
    checkAll.value = true;
  } else if (data.length > 0) {
    indeterminate.value = true;
    checkAll.value = false;
  } else {
    indeterminate.value = false;
    checkAll.value = false;
  }
}

// 获取所有分类
function getCategories() {
  getCategoryTree().then((res) => {
    if (res && res.success) {
      categories.value = res.result || [];
    }
  });
}

function auditHandler() {
  auditModel.value = true;
}

// 审核店铺
function audit(operation) {
  if (auditModalLoading.value) return;
  const id = route.query.shopId;
  auditModalLoading.value = true;
  shopAudit(id, operation === "PASS" ? 0 : 1)
    .then((res) => {
      auditModel.value = false;
      if (res && res.success) {
        bypassLeaveGuard.value = true;
        Message.success("操作成功");
        router.push({ name: "shopAuth" });
      }
    })
    .catch(() => {})
    .finally(() => {
      auditModalLoading.value = false;
    });
}

init();
</script>

<style lang="scss" scoped>
.shop-operation-page {
  padding-bottom: 20px;
}

.page-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.header-id {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.field-md {
  width: 360px;
  max-width: 100%;
}

.field-lg {
  width: 480px;
  max-width: 100%;
}

.operation-tabs {
  :deep(.el-tabs__header) {
    margin: 0;
  }

  :deep(.el-tabs__item:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
    border-radius: 4px;
  }
}

.tab {
  padding: 20px 8px 8px;
  position: relative;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;

  .section-indicator {
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background-color: var(--el-color-primary);
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.section-header-spaced {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.mask {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(105, 105, 105, 0.1);
  z-index: 9;
}

.address-inline {
  display: flex;
  align-items: center;
  gap: 12px;
}

.address-text {
  color: var(--el-text-color-regular);
}

.unit-label {
  margin-left: 10px;
  color: var(--el-text-color-regular);
}

.item {
  width: 360px;
  max-width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
}

.category-panel {
  width: 100%;
  max-width: 960px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}

.category-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: #f8f9fb;
  border-bottom: 1px solid #e4e7ed;

  :deep(.el-checkbox) {
    height: 32px;
  }
}

.category-count {
  font-size: 12px;
  color: #606266;
}

.settlement-alert {
  margin-bottom: 16px;
}

.settlement-panel {
  width: 100%;
  max-width: 960px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}

.settlement-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 16px;
  min-height: 60px;
}

.settlement-tag {
  margin: 0;
}

.settlement-empty {
  color: #606266;
  font-size: 13px;
}

.settlement-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border-top: 1px solid #ebeef5;
  background: #f8f9fb;
}

.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 16px;

  :deep(.el-checkbox) {
    height: auto;
    margin-right: 0;
    padding: 5px 14px;
    border: 1px solid #dcdfe6;
    border-radius: 6px;
    background: #fff;
    transition: border-color 0.2s, background-color 0.2s;

    &:hover {
      border-color: var(--el-color-primary, #409eff);
    }

    &.is-checked {
      border-color: var(--el-color-primary, #409eff);
      background-color: var(--el-color-primary-light-9, #ecf5ff);
    }

    .el-checkbox__label {
      padding-left: 6px;
    }
  }
}

.legal-photo-btn {
  padding: 0;
  border: none;
  background: transparent;
  border-radius: 4px;
  cursor: pointer;
  line-height: 0;

  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 2px;
  }
}

.legal-photo {
  width: 96px;
  height: 96px;
  cursor: pointer;
}

.store-logo-block,
.legal-photo-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.legal-photo-list {
  display: flex;
  align-items: center;
  gap: 10px;
}

.form-tip {
  color: var(--el-text-color-secondary);
  font-size: 12px;
  line-height: 1.5;
}

.commission-config-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.commission-rate-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.commission-rate-input {
  width: 180px;
}

.commission-rate-unit {
  color: var(--el-text-color-regular);
  font-size: 14px;
}

.commission-field-tip {
  color: var(--el-text-color-secondary);
  font-size: 12px;
  line-height: 1.5;
}

.step-footer-actions {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--el-border-color-lighter);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.audit-dialog-body {
  text-align: center;
  padding: 8px 0;
}

@media (prefers-reduced-motion: reduce) {
  .category-grid :deep(.el-checkbox) {
    transition: none;
  }
}
</style>

<style lang="scss">
.shop-op-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
