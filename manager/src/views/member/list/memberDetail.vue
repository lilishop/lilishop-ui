<template>
  <div class="member-detail-page">
    <el-card shadow="never" class="base-info-card">
      <div class="base-info-header">
        <h2 class="head-title">基本信息</h2>
        <el-button size="small" @click="back">返回</el-button>
      </div>
      <div class="detail-body">
        <div class="member-banner-col">
          <div class="head-info">
            <el-avatar
              :size="60"
              :src="memberInfo.face"
              :alt="memberInfo.nickName || memberInfo.username || '会员头像'"
              class="banner-avatar"
            >
              {{ avatarText }}
            </el-avatar>
            <div class="banner-text">
              <div class="name" :title="memberInfo.username">
                {{ memberInfo.username || "—" }}
              </div>
              <div class="phone mgmt-tabular">
                {{ memberInfo.mobile || "未绑定手机号" }}
              </div>
            </div>
          </div>
          <div class="bottom-info">
            <span class="login-time mgmt-tabular" :title="`上次登录 ${memberInfo.lastLoginDate || '—'}`">
              上次登录 {{ memberInfo.lastLoginDate || "—" }}
            </span>
            <el-switch
              v-model="memberInfo.disabled"
              :active-value="true"
              :inactive-value="false"
              :loading="statusSwitchLoading"
              :before-change="beforeMemberStatusChange"
              aria-label="切换会员启用状态"
              inline-prompt
              active-text="启用"
              inactive-text="禁用"
            />
          </div>
        </div>

        <div class="member-fields-col">
          <div class="field-item">
            <span class="field-label">昵称：</span>
            <span class="field-value">{{ memberInfo.nickName || "—" }}</span>
          </div>
          <div class="field-item">
            <span class="field-label">会员名称：</span>
            <span class="field-value mgmt-tabular" :title="memberInfo.username">
              {{ memberInfo.username || "—" }}
            </span>
          </div>
          <div class="field-item">
            <span class="field-label">性别：</span>
            <span class="field-value">{{ formatSex(memberInfo.sex) }}</span>
          </div>
          <div class="field-item">
            <span class="field-label">生日：</span>
            <span class="field-value mgmt-tabular">{{ formatField(memberInfo.birthday, "暂未完善") }}</span>
          </div>
          <div class="field-item">
            <span class="field-label">地区：</span>
            <span class="field-value" :title="memberInfo.region">{{ formatField(memberInfo.region, "暂未完善") }}</span>
          </div>
          <div class="field-item">
            <span class="field-label">注册时间：</span>
            <span class="field-value mgmt-tabular">{{ formatField(memberInfo.createTime) }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <el-card v-if="id" shadow="never" class="mt_10"><MemberClassificationPanel :member-id="id" /></el-card>
    <!-- 明细 Tabs 卡片 -->
    <el-card shadow="never" class="tabs-card mt_10">
      <div class="tabs-header-bar">
        <el-tabs v-model="activeTab" class="member-tabs" @tab-change="memberInfoChange">
          <el-tab-pane label="积分明细" name="point" />
          <el-tab-pane label="订单记录" name="order" />
          <el-tab-pane label="收货地址" name="address" />
          <el-tab-pane label="余额流水" name="wallet" />
          <el-tab-pane label="发票记录" name="receipt" />
        </el-tabs>
        <span class="mgmt-total-count" aria-live="polite">
          共 <span class="mgmt-total-num">{{ formatInteger(currentTabTotal) }}</span> {{ currentTabUnit }}
        </span>
      </div>

      <!-- 积分明细 -->
      <div v-show="activeTab === 'point'" class="tab-content">
        <div class="pointsTitle" style="justify-content: flex-start; text-align: left">
          <div style="width: 120px">
            <div class="points-top-title">剩余积分</div>
            <div class="points-top-text mgmt-tabular">
              {{ formatInteger(memberInfo.point ?? 0) }}
            </div>
          </div>
        </div>
        <el-table
          v-loading="pointLoading"
          border
          stripe
          :data="pointData"
          empty-text="暂无积分变动记录"
          style="width: 100%"
        >
          <el-table-column prop="content" label="操作内容" min-width="260" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-cell-primary">{{ row.content || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="变动前" width="120" align="right">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ formatInteger(row.beforePoint) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="变动积分" width="120" align="right">
            <template #default="{ row }">
              <span
                v-if="row"
                class="mgmt-tabular delta-value"
                :class="row.pointType === 'INCREASE' ? 'is-positive' : 'is-negative'"
              >
                {{ row.pointType === "INCREASE" ? "+" : "-" }}{{ formatInteger(row.variablePoint) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="变动后" width="120" align="right">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular mgmt-cell-primary">{{ formatInteger(row.point) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="操作时间" width="196" align="center">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
            </template>
          </el-table-column>
        </el-table>

        <div class="mgmt-pagination-wrap mt_12">
          <el-pagination
            v-model:current-page="pointSearchForm.pageNumber"
            v-model:page-size="pointSearchForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="pointTotal"
            layout="total, sizes, prev, pager, next, jumper"
            size="small"
            @current-change="pointChangePage"
            @size-change="pointChangePageSize"
          />
        </div>
      </div>

      <!-- 订单记录 -->
      <div v-show="activeTab === 'order'" class="tab-content">
        <div class="tab-filter-box">
          <el-form
            ref="orderSearchFormRef"
            :model="orderSearchForm"
            label-width="70px"
            @submit.prevent="handleOrderSearch"
          >
            <el-row :gutter="12">
              <el-col :xs="24" :sm="12" :lg="8">
                <el-form-item label="订单号" prop="orderSn">
                  <el-input
                    v-model="orderSearchForm.orderSn"
                    name="member-order-sn"
                    autocomplete="off"
                    :spellcheck="false"
                    placeholder="请输入订单号"
                    clearable
                    @keyup.enter="handleOrderSearch"
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8">
                <el-form-item label="订单状态" prop="orderStatus">
                  <el-select v-model="orderSearchForm.orderStatus" placeholder="全部状态" clearable>
                    <el-option label="未付款" value="UNPAID" />
                    <el-option label="已付款" value="PAID" />
                    <el-option label="待发货" value="UNDELIVERED" />
                    <el-option label="已发货" value="DELIVERED" />
                    <el-option label="已完成" value="COMPLETED" />
                    <el-option label="待核验" value="TAKE" />
                    <el-option label="已关闭" value="CANCELLED" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="8">
                <el-form-item label="支付状态" prop="payStatus">
                  <el-select v-model="orderSearchForm.payStatus" placeholder="全部支付状态" clearable>
                    <el-option label="未付款" value="UNPAID" />
                    <el-option label="已付款" value="PAID" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="12" class="mt_10">
              <el-col :xs="24" :sm="12" :lg="5">
                <el-form-item label="订单类型" prop="orderType">
                  <el-select v-model="orderSearchForm.orderType" placeholder="全部类型" clearable>
                    <el-option label="普通订单" value="NORMAL" />
                    <el-option label="虚拟订单" value="VIRTUAL" />
                    <el-option label="赠品订单" value="GIFT" />
                    <el-option label="拼团订单" value="PINTUAN" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="5">
                <el-form-item label="订单来源" prop="clientType">
                  <el-select v-model="orderSearchForm.clientType" placeholder="全部来源" clearable>
                    <el-option label="移动端" value="H5" />
                    <el-option label="PC端" value="PC" />
                    <el-option label="小程序" value="WECHAT_MP" />
                    <el-option label="移动应用端" value="APP" />
                    <el-option label="未知" value="UNKNOWN" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="16" :lg="9">
                <el-form-item label="下单时间">
                  <el-date-picker
                    v-model="selectDate"
                    type="datetimerange"
                    value-format="YYYY-MM-DD HH:mm:ss"
                    clearable
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    style="width: 100%"
                    @change="selectDateRange"
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="8" :lg="5" class="mgmt-filter-actions">
                <el-button type="primary" :loading="orderLoading" @click="handleOrderSearch">搜索</el-button>
                <el-button @click="handleOrderReset">重置</el-button>
              </el-col>
            </el-row>
          </el-form>
        </div>

        <el-table
          v-loading="orderLoading"
          border
          stripe
          :data="orderData"
          empty-text="暂无订单记录"
          style="width: 100%"
        >
          <el-table-column label="订单信息" min-width="220">
            <template #default="{ row }">
              <div v-if="row" class="order-info-cell">
                <router-link
                  class="detail-router-link mgmt-tabular order-sn-link"
                  :to="{ name: 'order-detail', query: { sn: row.sn } }"
                >
                  {{ row.sn }}
                </router-link>
                <div class="order-meta-row">
                  <span v-if="row.storeName" class="mgmt-cell-sub store-name" :title="row.storeName">
                    {{ row.storeName }}
                  </span>
                  <el-tag size="small" effect="plain" type="info">{{ orderTypeText(row.orderType) }}</el-tag>
                  <el-tag size="small" effect="plain" type="info">{{ clientTypeText(row.clientType) }}</el-tag>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="订单金额" width="118" align="right">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                ¥{{ formatMoney(row.flowPrice) }}
              </span>
            </template>
          </el-table-column>

          <el-table-column label="订单状态" width="96" align="center">
            <template #default="{ row }">
              <el-tag
                v-if="row"
                size="small"
                effect="light"
                :type="orderStatusTag(row.orderStatus)"
              >
                {{ orderStatusText(row.orderStatus) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column label="支付状态" width="90" align="center">
            <template #default="{ row }">
              <el-tag
                v-if="row"
                size="small"
                effect="light"
                :type="row.payStatus === 'PAID' ? 'success' : 'warning'"
              >
                {{ payStatusText(row.payStatus) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column label="售后 / 投诉" width="136">
            <template #default="{ row }">
              <div v-if="row" class="status-stack">
                <span class="mgmt-cell-sub">售后：{{ groupAfterSaleStatusText(row.groupAfterSaleStatus) }}</span>
                <span class="mgmt-cell-sub">投诉：{{ groupComplainStatusText(row.groupComplainStatus) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="createTime" label="下单时间" width="176" align="center">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
            </template>
          </el-table-column>

          <el-table-column label="操作" width="76" align="right" fixed="right">
            <template #default="{ row }">
              <div v-if="row" class="mgmt-row-actions">
                <router-link
                  class="detail-router-link"
                  :to="{ name: 'order-detail', query: { sn: row.sn } }"
                >
                  查看
                </router-link>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <div class="mgmt-pagination-wrap mt_12">
          <el-pagination
            v-model:current-page="orderSearchForm.pageNumber"
            v-model:page-size="orderSearchForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="orderTotal"
            layout="total, sizes, prev, pager, next, jumper"
            size="small"
            @current-change="orderChangePage"
            @size-change="orderChangePageSize"
          />
        </div>
      </div>

      <!-- 收货地址 -->
      <div v-show="activeTab === 'address'" class="tab-content">
        <el-table
          v-loading="addressLoading"
          border
          stripe
          :data="addressData"
          empty-text="暂无收货地址"
          style="width: 100%"
        >
          <el-table-column label="收货人" min-width="160">
            <template #default="{ row }">
              <div v-if="row" class="receiver-cell">
                <div class="receiver-top">
                  <span class="mgmt-cell-primary">{{ row.name || "—" }}</span>
                  <el-tag v-if="row.alias" size="small" effect="plain" type="info">
                    {{ row.alias }}
                  </el-tag>
                </div>
                <span class="mgmt-cell-sub mgmt-tabular">{{ row.mobile || "—" }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="consigneeAddressPath" label="所在地区" min-width="200" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row">{{ row.consigneeAddressPath || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="detail" label="详细地址" min-width="240" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row">{{ row.detail || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="默认地址" width="96" align="center">
            <template #default="{ row }">
              <el-tag
                v-if="row"
                size="small"
                effect="light"
                :type="row.isDefault ? 'success' : 'info'"
              >
                {{ row.isDefault ? "默认" : "否" }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>

        <div class="mgmt-pagination-wrap mt_12">
          <el-pagination
            v-model:current-page="addressSearchForm.pageNumber"
            v-model:page-size="addressSearchForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="addressTotal"
            layout="total, sizes, prev, pager, next, jumper"
            size="small"
            @current-change="addressChangePage"
            @size-change="addressChangePageSize"
          />
        </div>
      </div>

      <!-- 余额流水 -->
      <div v-show="activeTab === 'wallet'" class="tab-content">
        <div class="pointsTitle" style="justify-content: flex-start; text-align: left">
          <div style="min-width: 120px; margin-right: 20px">
            <div class="points-top-title">余额</div>
            <div class="points-top-text mgmt-tabular">¥{{ formatMoney(memberWalletInfo.memberWallet) }}</div>
          </div>
          <div style="min-width: 120px">
            <div class="points-top-title">冻结余额</div>
            <div class="points-top-text mgmt-tabular">¥{{ formatMoney(memberWalletInfo.memberFrozenWallet) }}</div>
          </div>
        </div>
        <el-table
          v-loading="walletLoading"
          border
          stripe
          :data="walletData"
          empty-text="暂无余额变动记录"
          style="width: 100%"
        >
          <el-table-column label="业务类型" width="130" align="center">
            <template #default="{ row }">
              <el-tag v-if="row" size="small" effect="plain" type="info">
                {{ walletServiceTypeText(row.serviceType) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="变动金额" width="140" align="right">
            <template #default="{ row }">
              <span
                v-if="row"
                class="mgmt-tabular delta-value"
                :class="Number(row.money) > 0 ? 'is-positive' : Number(row.money) < 0 ? 'is-negative' : ''"
              >
                {{ Number(row.money) > 0 ? `+¥${formatMoney(row.money)}` : Number(row.money) < 0 ? `-¥${formatMoney(Math.abs(row.money))}` : "¥0.00" }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="变动时间" width="186" align="center">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="detail" label="变动明细" min-width="260" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row">{{ row.detail || "—" }}</span>
            </template>
          </el-table-column>
        </el-table>

        <div class="mgmt-pagination-wrap mt_12">
          <el-pagination
            v-model:current-page="walletSearchForm.pageNumber"
            v-model:page-size="walletSearchForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="walletTotal"
            layout="total, sizes, prev, pager, next, jumper"
            size="small"
            @current-change="walletChangePage"
            @size-change="walletChangePageSize"
          />
        </div>
      </div>

      <!-- 发票记录 -->
      <div v-show="activeTab === 'receipt'" class="tab-content">
        <div class="tab-filter-box">
          <el-form
            ref="receiptSearchFormRef"
            :model="receiptRecordSearchForm"
            label-width="70px"
            @submit.prevent="handleReceiptSearch"
          >
            <el-row :gutter="12">
              <el-col :xs="24" :sm="12" :lg="8">
                <el-form-item label="订单号" prop="orderSn">
                  <el-input
                    v-model="receiptRecordSearchForm.orderSn"
                    name="member-receipt-order-sn"
                    autocomplete="off"
                    :spellcheck="false"
                    placeholder="请输入订单号"
                    clearable
                    @keyup.enter="handleReceiptSearch"
                  />
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :lg="16" class="mgmt-filter-actions">
                <el-button type="primary" :loading="receiptLoading" @click="handleReceiptSearch">搜索</el-button>
                <el-button @click="handleReceiptReset">重置</el-button>
              </el-col>
            </el-row>
          </el-form>
        </div>

        <el-table
          v-loading="receiptLoading"
          border
          stripe
          :data="receiptRecordData"
          empty-text="暂无发票记录"
          style="width: 100%"
        >
          <el-table-column label="订单编号" width="210">
            <template #default="{ row }">
              <router-link
                v-if="row"
                class="detail-router-link mgmt-tabular"
                :to="{ name: 'order-detail', query: { sn: row.orderSn } }"
              >
                {{ row.orderSn }}
              </router-link>
            </template>
          </el-table-column>
          <el-table-column prop="receiptTitle" label="发票抬头" min-width="160" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-cell-primary">{{ row.receiptTitle || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="taxpayerId" label="纳税人识别号" min-width="160" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular">{{ row.taxpayerId || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发票金额" width="130" align="right">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                ¥{{ formatMoney(row.receiptPrice == null ? 0 : row.receiptPrice) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="receiptContent" label="发票内容" min-width="140" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row">{{ row.receiptContent || "—" }}</span>
            </template>
          </el-table-column>
        </el-table>

        <div class="mgmt-pagination-wrap mt_12">
          <el-pagination
            v-model:current-page="receiptRecordSearchForm.pageNumber"
            v-model:page-size="receiptRecordSearchForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="receiptRecordTotal"
            layout="total, sizes, prev, pager, next, jumper"
            size="small"
            @current-change="receiptChangePage"
            @size-change="receiptChangePageSize"
          />
        </div>
      </div>
    </el-card>

    <el-dialog
      v-model="addressModalVisible"
      :title="addressModalTitle"
      width="min(500px, 95vw)"
      append-to-body
      align-center
      :close-on-click-modal="false"
      :before-close="handleAddressDialogBeforeClose"
      class="member-detail-dialog"
    >
      <el-form
        ref="addressFormRef"
        :model="addressForm"
        label-width="100px"
        :rules="addressFormValidate"
        scroll-to-error
        @submit.prevent="addressSubmit"
      >
        <el-form-item label="收货人姓名" prop="name">
          <el-input v-model="addressForm.name" name="address-name" autocomplete="name" maxlength="8" clearable />
        </el-form-item>
        <el-form-item label="收货人手机" prop="mobile">
          <el-input
            v-model="addressForm.mobile"
            name="address-mobile"
            type="tel"
            inputmode="tel"
            autocomplete="tel"
            clearable
            maxlength="11"
          />
        </el-form-item>
        <el-form-item label="收货人地址" prop="consigneeAddressPath">
          <span>{{ addressForm.consigneeAddressPath || "暂无地址" }}</span>
          <el-button style="margin-left: 10px" @click="map.open()">选择地区</el-button>
        </el-form-item>
        <el-form-item label="详细地址" prop="detail">
          <el-input v-model="addressForm.detail" name="address-detail" autocomplete="street-address" maxlength="35" clearable />
        </el-form-item>
        <el-form-item label="地址别名" prop="alias">
          <el-input v-model="addressForm.alias" name="address-alias" autocomplete="off" clearable maxlength="8" />
        </el-form-item>
        <el-form-item label="默认" prop="isDefault">
          <el-radio-group v-model="addressForm.isDefault">
            <el-radio-button :value="1">是</el-radio-button>
            <el-radio-button :value="0">否</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="submitLoading" @click="requestCloseAddressDialog">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="addressSubmit">保存</el-button>
      </template>
    </el-dialog>
    <multipleMap ref="map" @callback="getAddress"></multipleMap>
  </div>
</template>

<script setup>
import MemberClassificationPanel from "@/views/member/classification/MemberClassificationPanel.vue";
import { computed, ref, reactive, nextTick, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_Member from "@/api/member.js";
import multipleMap from "@/components/map/multiple-map";
import * as RegExp from "@/libs/RegExp.js";
import * as API_Order from "@/api/order.js";
import { ElMessage, ElMessageBox } from "element-plus";
import { useAppStore } from "@/stores/app";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "memberDetail" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

// 模板 el-form 的 ref（原 ref="addressForm"，与 data 同名会互相覆盖，改名为 addressFormRef）
const addressFormRef = ref(null);
const orderSearchFormRef = ref(null);
const receiptSearchFormRef = ref(null);
// 模板 multipleMap 的 ref（ref="map"）
const map = ref(null);

const id = ref("");
const activeTab = ref("point");
const infoLoading = ref(false);
const statusSwitchLoading = ref(false);
const pointLoading = ref(false);
const orderLoading = ref(false);
const addressLoading = ref(false);
const walletLoading = ref(false);
const receiptLoading = ref(false);

const memberInfo = ref({});
const memberWalletInfo = ref({});
const addressModalTitle = ref("");
const addressModalVisible = ref(false);
const addressForm = reactive({
  id: "",
  isDefault: 0,
  consigneeAddressPath: "",
  consigneeAddressIdPath: "",
});
const selectDate = ref(null);
const submitLoading = ref(false);
const addressFormValidate = reactive({
  name: [{ required: true, message: "收货人姓名不能为空" }],
  mobile: [
    { required: true, message: "请输入收货人手机号码" },
    {
      pattern: RegExp.mobile,
      message: "请输入正确的手机号",
    },
  ],
  consigneeAddressPath: [{ required: true, message: "收货人地址不能为空" }],
  detail: [{ required: true, message: "收货人详细地址不能为空" }],
});

const pointData = ref([]);
const pointTotal = ref(0);
const pointSearchForm = ref({
  pageNumber: 1,
  pageSize: 20,
});
const orderData = ref([]);
const orderTotal = ref(0);
const orderSearchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  orderSn: "",
  orderStatus: "",
  payStatus: "",
  orderType: "",
  clientType: "",
});
const addressData = ref([]);
const addressTotal = ref(0);
const addressSearchForm = ref({
  pageNumber: 1,
  pageSize: 20,
});
const walletSearchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
});
const walletData = ref([]);
const walletTotal = ref(0);
const receiptRecordSearchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  orderSn: "",
  sort: "createTime",
  order: "desc",
});
const receiptRecordData = ref([]);
const receiptRecordTotal = ref(0);

const avatarText = computed(() => {
  const name = memberInfo.value.nickName || memberInfo.value.username || "会";
  return String(name).trim().slice(0, 1).toUpperCase();
});

const currentTabTotal = computed(() => {
  if (activeTab.value === "point") return pointTotal.value;
  if (activeTab.value === "order") return orderTotal.value;
  if (activeTab.value === "address") return addressTotal.value;
  if (activeTab.value === "wallet") return walletTotal.value;
  if (activeTab.value === "receipt") return receiptRecordTotal.value;
  return 0;
});

const currentTabUnit = computed(() => {
  if (activeTab.value === "order") return "笔订单";
  if (activeTab.value === "address") return "个收货地址";
  if (activeTab.value === "wallet") return "条流水";
  if (activeTab.value === "receipt") return "条发票记录";
  return "条记录";
});

function formatField(val, emptyText = "—") {
  if (val === null || val === undefined || val === "" || val === "undefined") {
    return emptyText;
  }
  return val;
}

function formatSex(sex) {
  if (sex === 1) return "男";
  if (sex === 0) return "女";
  return "暂未完善";
}

function orderTypeText(v) {
  const map = {
    NORMAL: "普通订单",
    VIRTUAL: "虚拟订单",
    GIFT: "赠品订单",
    PINTUAN: "拼团订单",
  };
  return map[v] || v || "—";
}

function clientTypeText(v) {
  const map = {
    H5: "移动端",
    PC: "PC端",
    WECHAT_MP: "小程序端",
    APP: "移动应用端",
    UNKNOWN: "未知",
  };
  return map[v] || v || "—";
}

function orderStatusText(v) {
  const map = {
    UNPAID: "未付款",
    PAID: "已付款",
    UNDELIVERED: "待发货",
    DELIVERED: "已发货",
    COMPLETED: "已完成",
    TAKE: "待核验",
    CANCELLED: "已关闭",
  };
  return map[v] || v || "—";
}

function orderStatusTag(v) {
  if (v === "COMPLETED") return "success";
  if (v === "UNPAID") return "warning";
  if (v === "CANCELLED") return "info";
  return "primary";
}

function payStatusText(v) {
  const map = {
    UNPAID: "未付款",
    PAID: "已付款",
  };
  return map[v] || v || "—";
}

function groupAfterSaleStatusText(v) {
  const map = {
    NEW: "未申请",
    NOT_APPLIED: "未申请",
    ALREADY_APPLIED: "已申请",
    EXPIRED: "已失效",
  };
  return map[v] || v || "—";
}

function groupComplainStatusText(v) {
  const map = {
    NEW: "未申请",
    NO_APPLY: "未申请",
    APPLYING: "申请中",
    COMPLETE: "已完成",
    EXPIRED: "已失效",
    CANCEL: "取消投诉",
  };
  return map[v] || v || "—";
}

function walletServiceTypeText(type) {
  if (type === "WALLET_WITHDRAWAL") return "余额提现";
  if (type === "WALLET_PAY") return "余额支付";
  if (type === "WALLET_REFUND") return "余额退款";
  if (type === "WALLET_RECHARGE") return "余额充值";
  return "佣金提成";
}

function back() {
  appStore.removeTag("member-detail");
  router.go(-1);
}

function init() {
  getMemberInfo();
  getMemberWalletData();
  getPointData();
}

function memberInfoChange(v) {
  if (v === "point") {
    getPointData();
  } else if (v === "address") {
    nextTick(() => {
      getAddressData();
    });
  } else if (v === "order") {
    getOrderData();
  } else if (v === "wallet") {
    getMemberWalletData();
    getDepositLogData();
  } else if (v === "receipt") {
    getReceiptRecordData();
  }
}

function getMemberInfo() {
  infoLoading.value = true;
  API_Member.getMemberInfoData(id.value)
    .then((res) => {
      if (res && res.result) {
        memberInfo.value = res.result;
      }
    })
    .finally(() => {
      infoLoading.value = false;
    });
}

/** 切换会员启用/禁用状态前先二次确认，确认且接口成功后才变更开关状态。 */
function beforeMemberStatusChange() {
  const nextStatus = !memberInfo.value.disabled;
  const action = nextStatus ? "启用" : "禁用";
  return ElMessageBox.confirm(`确认${action}此会员账号？`, "提示", {
    type: "warning",
    confirmButtonText: `确定${action}`,
    cancelButtonText: "取消",
  })
    .then(() => {
      statusSwitchLoading.value = true;
      return API_Member.updateMemberStatus({
        memberIds: [id.value],
        disabled: nextStatus,
      })
        .then((res) => {
          if (res && res.success) {
            ElMessage.success(nextStatus ? "已启用会员账号" : "已禁用会员账号");
            return true;
          }
          return false;
        })
        .catch(() => false)
        .finally(() => {
          statusSwitchLoading.value = false;
        });
    })
    .catch(() => false);
}

function handleAddressDialogBeforeClose(done) {
  if (submitLoading.value) return;
  const hasContent = Boolean(
    addressForm.name || addressForm.mobile || addressForm.consigneeAddressPath || addressForm.detail || addressForm.alias
  );
  if (!hasContent) {
    done();
    return;
  }
  ElMessageBox.confirm("当前表单有未保存的内容，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseAddressDialog() {
  handleAddressDialogBeforeClose(() => {
    addressModalVisible.value = false;
  });
}

function getMemberWalletData() {
  const params = {
    memberId: id.value,
  };
  API_Member.getMemberWallet(params).then((res) => {
    if (res && res.success && res.result) {
      memberWalletInfo.value = res.result;
    }
  });
}

function getDepositLogData() {
  walletLoading.value = true;
  walletSearchForm.value.memberId = id.value;
  API_Member.getUserWallet(walletSearchForm.value)
    .then((res) => {
      if (res && res.success) {
        walletData.value = res.result.records || [];
        walletTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      walletLoading.value = false;
    });
}

function handleReceiptSearch() {
  receiptRecordSearchForm.value.pageNumber = 1;
  getReceiptRecordData();
}

/** 重置发票筛选条件并重新查询第 1 页。 */
function handleReceiptReset() {
  receiptRecordSearchForm.value.orderSn = "";
  receiptRecordSearchForm.value.pageNumber = 1;
  getReceiptRecordData();
}

function getReceiptRecordData() {
  receiptLoading.value = true;
  receiptRecordSearchForm.value.memberId = id.value;
  API_Order.getReceiptPage(receiptRecordSearchForm.value)
    .then((res) => {
      if (res && res.success) {
        receiptRecordData.value = res.result.records || [];
        receiptRecordTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      receiptLoading.value = false;
    });
}

function handleOrderSearch() {
  orderSearchForm.value.pageNumber = 1;
  getOrderData();
}

/** 重置会员订单筛选条件并重新查询第 1 页。 */
function handleOrderReset() {
  orderSearchForm.value.orderSn = "";
  orderSearchForm.value.orderStatus = "";
  orderSearchForm.value.payStatus = "";
  orderSearchForm.value.orderType = "";
  orderSearchForm.value.clientType = "";
  delete orderSearchForm.value.startDate;
  delete orderSearchForm.value.endDate;
  selectDate.value = null;
  orderSearchForm.value.pageNumber = 1;
  getOrderData();
}

function getOrderData() {
  orderLoading.value = true;
  orderSearchForm.value.memberId = id.value;
  API_Order.getOrderList(orderSearchForm.value)
    .then((res) => {
      if (res && res.success) {
        orderData.value = res.result.records || [];
        orderTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      orderLoading.value = false;
    });
}

function orderDetail(v) {
  router.push({
    name: "order-detail",
    query: { sn: v },
  });
}

function getPointData() {
  pointLoading.value = true;
  pointSearchForm.value.memberId = id.value;
  API_Member.getHistoryPointData(pointSearchForm.value)
    .then((res) => {
      if (res && res.success) {
        pointData.value = res.result.records || [];
        pointTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      pointLoading.value = false;
    });
}

function addressSubmit() {
  addressForm.memberId = id.value;
  addressFormRef.value.validate((valid) => {
    if (valid) {
      submitLoading.value = true;
      const submit = JSON.parse(JSON.stringify(addressForm));
      submit.isDefault = Boolean(submit.isDefault);
      const req =
        submit.id !== ""
          ? API_Member.editMemberAddress(submit)
          : API_Member.addMemberAddress(submit);
      req
        .then((res) => {
          if (res && res.success) {
            ElMessage.success(submit.id !== "" ? "修改成功" : "添加成功");
            addressModalVisible.value = false;
            getAddressData();
          }
        })
        .finally(() => {
          submitLoading.value = false;
        });
    }
  });
}

function getAddress(val) {
  if (val.type === "select") {
    const paths = val.data.map((item) => item.name).join(",");
    const ids = val.data.map((item) => item.id).join(",");

    addressForm.consigneeAddressPath = paths;
    addressForm.consigneeAddressIdPath = ids;

    const coord = val.data[val.data.length - 1].center.split(",");
    addressForm.lat = coord[1];
    addressForm.lon = coord[0];
  } else {
    addressForm.consigneeAddressPath = val.data.addr;
    addressForm.consigneeAddressIdPath = val.data.addrId;
    addressForm.lat = val.data.position.lat;
    addressForm.lon = val.data.position.lng;
  }
}

function memberAddressRemove(v) {
  ElMessageBox.confirm("确定要删除此收货地址？", "删除", { type: "warning" })
    .then(() => {
      API_Member.removeMemberAddress(v.id).then((res) => {
        if (res.success) {
          ElMessage.success("删除成功");
          getAddressData();
        }
      });
    })
    .catch(() => {});
}

function getAddressData() {
  addressLoading.value = true;
  API_Member.getMemberAddressData(id.value, addressSearchForm.value)
    .then((res) => {
      if (res && res.success) {
        addressData.value = res.result.records || [];
        addressTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      addressLoading.value = false;
    });
}

function pointChangePage(v) {
  pointSearchForm.value.pageNumber = v;
  getPointData();
}

function pointChangePageSize(v) {
  pointSearchForm.value.pageNumber = 1;
  pointSearchForm.value.pageSize = v;
  getPointData();
}

function addressChangePage(v) {
  addressSearchForm.value.pageNumber = v;
  getAddressData();
}

function addressChangePageSize(v) {
  addressSearchForm.value.pageNumber = 1;
  addressSearchForm.value.pageSize = v;
  getAddressData();
}

function walletChangePage(v) {
  walletSearchForm.value.pageNumber = v;
  getDepositLogData();
}

function walletChangePageSize(v) {
  walletSearchForm.value.pageNumber = 1;
  walletSearchForm.value.pageSize = v;
  getDepositLogData();
}

function orderChangePage(v) {
  orderSearchForm.value.pageNumber = v;
  getOrderData();
}

function orderChangePageSize(v) {
  orderSearchForm.value.pageNumber = 1;
  orderSearchForm.value.pageSize = v;
  getOrderData();
}

function receiptChangePage(v) {
  receiptRecordSearchForm.value.pageNumber = v;
  getReceiptRecordData();
}

function receiptChangePageSize(v) {
  receiptRecordSearchForm.value.pageNumber = 1;
  receiptRecordSearchForm.value.pageSize = v;
  getReceiptRecordData();
}

function selectDateRange(v) {
  if (v && v.length === 2) {
    orderSearchForm.value.startDate = v[0];
    orderSearchForm.value.endDate = v[1];
  } else {
    delete orderSearchForm.value.startDate;
    delete orderSearchForm.value.endDate;
  }
}

onMounted(() => {
  id.value = route.query.id;
  init();
});
</script>

<style lang="scss" scoped>
@import "memberDetail.scss";

.member-detail-page {
  padding-bottom: 20px;
}

.base-info-card {
  :deep(.el-card__body) {
    padding: 18px 20px;
  }

  .base-info-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .head-title {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
    color: rgba(0, 0, 0, 0.85);
    text-wrap: balance;
  }

  .detail-body {
    margin-top: 14px;
    display: flex;
    flex-wrap: wrap;
    align-items: stretch;
    gap: 28px;
  }

  .member-banner-col {
    width: min(340px, 100%);
    flex-shrink: 0;
  }

  .head-info {
    display: flex;
    align-items: center;
    gap: 14px;
    height: 96px;
    padding: 0 18px;
    background: #f56c1d;
    border-radius: 6px;
  }

  .banner-avatar {
    flex-shrink: 0;
  }

  .banner-text {
    min-width: 0;
    flex: 1;
  }

  .name {
    margin-left: 0;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.4;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .phone {
    margin-left: 0;
    margin-top: 4px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 13px;
  }

  .bottom-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 0 14px;
    margin-top: 8px;
    height: 38px;
    background: #f5f5f5;
    border-radius: 6px;
  }

  .login-time {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 12px;
    color: var(--el-text-color-regular);
    white-space: nowrap;
  }

  .member-fields-col {
    flex: 1;
    min-width: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-content: center;
    column-gap: 24px;
    row-gap: 14px;
  }

  .field-item {
    display: flex;
    align-items: baseline;
    min-width: 0;
    line-height: 22px;
  }

  .field-label {
    width: 78px;
    flex-shrink: 0;
    text-align: right;
    color: rgba(0, 0, 0, 0.45);
    font-size: 13px;
  }

  .field-value {
    flex: 1;
    min-width: 0;
    color: var(--el-text-color-primary);
    font-size: 13px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.mt_12 {
  margin-top: 12px;
}

.tabs-card {
  :deep(.el-card__body) {
    padding: 8px 20px 20px;
  }
}

.tabs-header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 16px;
}

.member-tabs {
  flex: 1;
  min-width: 0;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item) {
    height: 44px;
    font-size: 14px;
  }

  :deep(.el-tabs__item:focus-visible) {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: -2px;
    border-radius: 4px;
  }
}

.tab-filter-box {
  padding: 12px 14px;
  margin-bottom: 14px;
  background-color: #f8fafc;
  border: 1px solid #eef2f7;
  border-radius: 6px;

  :deep(.el-form-item) {
    margin-bottom: 0;
  }
}

.delta-value {
  font-weight: 600;

  &.is-positive {
    color: var(--el-color-success);
  }

  &.is-negative {
    color: var(--el-color-danger);
  }
}

.order-info-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  gap: 4px;
}

.detail-router-link {
  color: var(--el-color-primary, #409eff);
  text-decoration: none;
  line-height: 1.4;

  &:hover {
    color: var(--el-color-primary-light-3, #79bbff);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}

.order-sn-link {
  padding: 0;
  height: auto;
  font-weight: 500;
}

.order-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.store-name {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.receiver-cell {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 4px;
}

.receiver-top {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 6px;
}
</style>

<style lang="scss">
.member-detail-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
