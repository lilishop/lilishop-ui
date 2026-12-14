<template>
  <div class="shop-detail">
    <!-- 店铺名片头 -->
    <el-card v-loading="storeInfoLoading" class="shop-header-card" :body-style="{ padding: 0 }" shadow="never">
      <div class="shop-banner">
        <div class="banner-left">
          <el-avatar
            :size="72"
            :src="storeInfo.storeLogo"
            :alt="storeInfo.storeName ? `${storeInfo.storeName} Logo` : '店铺 Logo'"
            class="shop-avatar"
          />
          <div class="shop-title">
            <div class="name-row">
              <h1 class="shop-name" :title="storeInfo.storeName">{{ storeInfo.storeName }}</h1>
              <el-tag v-if="storeInfo.selfOperated == 1" type="success" size="small" effect="dark">自营</el-tag>
              <el-tag v-else type="danger" size="small" effect="dark">非自营</el-tag>
              <el-tag :type="storeEnabled ? 'success' : 'info'" size="small" effect="plain" class="status-tag">
                {{ storeEnabled ? "营业中" : "已禁用" }}
              </el-tag>
            </div>
            <div class="shop-meta mgmt-tabular">
              <span>商家账号：{{ storeInfo.memberName || "—" }}</span>
              <span v-if="storeInfo.createTime">开店时间：{{ storeInfo.createTime }}</span>
            </div>
          </div>
        </div>
        <div class="banner-right">
          <div class="status-pill">
            <label for="shop-status-switch" class="switch-label">
              {{ storeEnabled ? "店铺启用中" : "店铺已禁用" }}
            </label>
            <el-switch
              id="shop-status-switch"
              v-model="storeEnabled"
              :active-value="true"
              :inactive-value="false"
              :loading="storeStatusChanging"
              :label="storeEnabled ? '禁用店铺' : '启用店铺'"
              :aria-label="storeEnabled ? '禁用店铺' : '启用店铺'"
              :before-change="beforeShopStatusChange"
            />
          </div>
          <el-button class="banner-back-btn" @click="back">返回</el-button>
        </div>
      </div>
    </el-card>

    <!-- 详情页签 -->
    <el-card class="mt_10" shadow="never">
      <el-tabs v-model="activeTab" class="shop-detail-tabs" @tab-change="storeInfoChange">
        <el-tab-pane label="基本信息" name="basic">
          <el-descriptions :column="2" border class="shop-desc">
            <el-descriptions-item label="店铺名称">
              <span class="mgmt-cell-primary">{{ storeInfo.storeName || "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="商家账号">{{ storeInfo.memberName || "—" }}</el-descriptions-item>
            <el-descriptions-item label="联系人姓名">{{ storeInfo.linkName || "—" }}</el-descriptions-item>
            <el-descriptions-item label="联系人电话">
              <span class="mgmt-tabular">{{ storeInfo.linkPhone || "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="店铺定位">
              <span class="mgmt-tabular">{{ storeInfo.storeCenter || "未定位" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="店铺所在地">{{ storeAddress }}</el-descriptions-item>
            <el-descriptions-item label="退货地址" :span="2">{{ returnAddress }}</el-descriptions-item>
            <el-descriptions-item label="店铺简介" :span="2">
              {{ storeInfo.storeDesc || "暂未完善" }}
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>

        <el-tab-pane label="工商信息" name="business">
          <el-descriptions :column="2" border class="shop-desc">
            <el-descriptions-item label="公司名称">{{ storeInfo.companyName || "—" }}</el-descriptions-item>
            <el-descriptions-item label="公司电话">
              <span class="mgmt-tabular">{{ storeInfo.companyPhone || "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="电子邮箱">{{ storeInfo.companyEmail || "—" }}</el-descriptions-item>
            <el-descriptions-item label="员工总数">
              <span class="mgmt-tabular">{{ storeInfo.employeeNum ? `${formatInteger(storeInfo.employeeNum)} 人` : "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="注册资金">
              <span class="mgmt-tabular">{{ storeInfo.registeredCapital ? `${formatInteger(storeInfo.registeredCapital)} 万` : "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="公司地址">{{ companyAddress }}</el-descriptions-item>
            <el-descriptions-item label="法人姓名">{{ storeInfo.legalName || "—" }}</el-descriptions-item>
            <el-descriptions-item label="法人身份证">
              <span class="mgmt-tabular">{{ storeInfo.legalId || "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="营业执照号">
              <span class="mgmt-tabular">{{ storeInfo.licenseNum || "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="法定经营范围">{{ storeInfo.scope || "—" }}</el-descriptions-item>
            <el-descriptions-item label="身份证照片">
              <template v-if="storeInfo.legalPhoto && storeInfo.legalPhoto.length">
                <el-image
                  v-for="(item, idx) in storeInfo.legalPhoto"
                  :key="item"
                  :src="item"
                  :alt="`法人身份证照片 ${idx + 1}`"
                  loading="lazy"
                  :preview-src-list="storeInfo.legalPhoto"
                  fit="cover"
                  preview-teleported
                  class="cert-img"
                />
              </template>
              <span v-else class="mgmt-cell-sub">暂未上传</span>
            </el-descriptions-item>
            <el-descriptions-item label="营业执照电子版">
              <el-image
                v-if="storeInfo.licencePhoto"
                :src="storeInfo.licencePhoto"
                alt="营业执照电子版"
                loading="lazy"
                :preview-src-list="[storeInfo.licencePhoto]"
                fit="cover"
                preview-teleported
                class="cert-img"
              />
              <span v-else class="mgmt-cell-sub">暂未上传</span>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>

        <el-tab-pane label="财务信息" name="finance">
          <el-descriptions :column="2" border class="shop-desc">
            <el-descriptions-item label="银行名称">{{ blankFilter(storeInfo.settlementBankAccountName) }}</el-descriptions-item>
            <el-descriptions-item label="银行账号">
              <span class="mgmt-tabular">{{ blankFilter(storeInfo.settlementBankAccountNum) }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="银行开户支行名称">{{ blankFilter(storeInfo.settlementBankBranchName) }}</el-descriptions-item>
            <el-descriptions-item label="银行支行联行号">
              <span class="mgmt-tabular">{{ blankFilter(storeInfo.settlementBankJointName) }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="结算日">
              <span v-if="settlementCycles.length" class="mgmt-tabular">
                每月 {{ settlementCycles.join("、") }} 日
              </span>
              <span v-else class="mgmt-empty-dash">—</span>
            </el-descriptions-item>
            <el-descriptions-item label="佣金规则">
              <template v-if="storeInfo.commissionMode === 'STORE'">
                <el-tag size="small" effect="light" type="warning">按店铺比例</el-tag>
                <span class="mgmt-tabular" style="margin-left: 8px">{{ formatCommissionRate(storeInfo.commissionRate) }}%</span>
              </template>
              <el-tag v-else size="small" effect="light" type="info">按商品分类</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>

        <el-tab-pane label="签约信息" name="contract">
          <el-descriptions :column="2" border class="shop-desc">
            <el-descriptions-item label="店铺类型">
              <el-tag v-if="storeInfo.selfOperated == 1" type="success" size="small" effect="light">自营</el-tag>
              <el-tag v-else type="info" size="small" effect="plain">非自营</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="开店时间">
              <span class="mgmt-tabular">{{ storeInfo.createTime || "—" }}</span>
            </el-descriptions-item>
            <el-descriptions-item label="经营类目" :span="2">
              <span v-if="displayCategories.length">
                {{ displayCategories.map((item) => item.name).join("、") }}
              </span>
              <span v-else class="mgmt-cell-sub">暂未签约经营类目</span>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>

        <el-tab-pane label="店员列表" name="clerk">
          <div class="tab-filter-box">
            <el-form
              ref="clerkSearchFormRef"
              :model="clerkSearchForm"
              label-width="72px"
              @submit.prevent="handleClerkSearch"
            >
              <el-row :gutter="12">
                <el-col :xs="24" :sm="12" :md="7">
                  <el-form-item label="店员名称" prop="clerkName">
                    <el-input
                      v-model="clerkSearchForm.clerkName"
                      name="clerkName"
                      autocomplete="off"
                      placeholder="请输入店员名称"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="7">
                  <el-form-item label="手机号" prop="mobile">
                    <el-input
                      v-model="clerkSearchForm.mobile"
                      name="mobile"
                      type="tel"
                      inputmode="tel"
                      autocomplete="off"
                      spellcheck="false"
                      placeholder="请输入手机号"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="10" class="mgmt-filter-actions">
                  <el-button type="primary" native-type="submit">搜索</el-button>
                  <el-button @click="handleClerkReset">重置</el-button>
                </el-col>
              </el-row>
            </el-form>
          </div>

          <div class="tab-table-bar">
            <span class="mgmt-total-count" aria-live="polite">
              共 <span class="mgmt-total-num">{{ formatInteger(clerkTotal) }}</span> 位店员
            </span>
          </div>

          <el-table
            v-loading="clerkLoading"
            border
            stripe
            row-key="id"
            :data="clerkData"
            empty-text="暂无店员数据"
            style="width: 100%"
          >
            <el-table-column prop="clerkName" label="店员名称" min-width="150" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row" class="mgmt-cell-primary">{{ row.clerkName || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="mobile" label="手机号" width="150">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ row.mobile || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column label="角色" width="100" align="center">
              <template #default="{ row }">
                <el-tag v-if="row && row.shopkeeper" type="danger" size="small" effect="light">店主</el-tag>
                <el-tag v-else-if="row" type="info" size="small" effect="plain">店员</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="departmentTitle" label="所属部门" min-width="140" show-overflow-tooltip>
              <template #default="{ row }">
                <span v-if="row">{{ row.departmentTitle || "—" }}</span>
              </template>
            </el-table-column>
            <el-table-column label="状态" width="90" align="center">
              <template #default="{ row }">
                <el-tag v-if="row" :type="row.status ? 'success' : 'info'" size="small" effect="light">
                  {{ row.status ? "启用" : "禁用" }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="创建时间" width="172">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ row.createTime || "—" }}</span>
              </template>
            </el-table-column>
          </el-table>

          <div class="mgmt-pagination-wrap mt_10">
            <el-pagination
              v-model:current-page="clerkSearchForm.pageNumber"
              v-model:page-size="clerkSearchForm.pageSize"
              :page-sizes="[20, 50, 100]"
              :total="clerkTotal"
              layout="total, sizes, prev, pager, next, jumper"
              size="small"
              @current-change="clerkChangePage"
              @size-change="clerkChangePageSize"
            />
          </div>
        </el-tab-pane>

        <el-tab-pane label="订单列表" name="order">
          <div class="tab-filter-box">
            <el-form
              ref="searchFormRef"
              :model="orderSearchForm"
              label-width="72px"
              @submit.prevent="handleOrderSearch"
            >
              <el-row :gutter="12">
                <el-col :xs="24" :sm="12" :md="8">
                  <el-form-item label="订单号" prop="orderSn">
                    <el-input
                      v-model="orderSearchForm.orderSn"
                      name="orderSn"
                      autocomplete="off"
                      spellcheck="false"
                      placeholder="请输入订单号"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="8">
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
                <el-col :xs="24" :sm="12" :md="8">
                  <el-form-item label="支付状态" prop="payStatus">
                    <el-select v-model="orderSearchForm.payStatus" placeholder="全部支付状态" clearable>
                      <el-option label="未付款" value="UNPAID" />
                      <el-option label="已付款" value="PAID" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="12" class="mt_10">
                <el-col :xs="24" :sm="12" :md="6" :lg="5">
                  <el-form-item label="订单类型" prop="orderType">
                    <el-select v-model="orderSearchForm.orderType" placeholder="全部类型" clearable>
                      <el-option label="普通订单" value="NORMAL" />
                      <el-option label="虚拟订单" value="VIRTUAL" />
                      <el-option label="电子卡券订单" value="E_COUPON" />
                      <el-option label="预约服务订单" value="APPOINTMENT" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="6" :lg="5">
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
                <el-col :xs="24" :sm="24" :md="12" :lg="9">
                  <el-form-item label="下单时间">
                    <el-date-picker
                      v-model="orderSelectDate"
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
                <el-col :xs="24" :sm="24" :md="24" :lg="5" class="mgmt-filter-actions">
                  <el-button type="primary" native-type="submit">搜索</el-button>
                  <el-button @click="handleOrderReset">重置</el-button>
                </el-col>
              </el-row>
            </el-form>
          </div>

          <div class="tab-table-bar">
            <span class="mgmt-total-count" aria-live="polite">
              共 <span class="mgmt-total-num">{{ formatInteger(orderTotal) }}</span> 笔订单
            </span>
          </div>

          <el-table
            v-loading="orderLoading"
            border
            stripe
            row-key="sn"
            :data="orderData"
            empty-text="暂无订单记录"
            style="width: 100%"
          >
            <el-table-column label="订单信息" min-width="230">
              <template #default="{ row }">
                <div v-if="row" class="order-info-cell">
                  <router-link
                    :to="{ name: 'order-detail', query: { sn: row.sn } }"
                    class="el-link el-link--primary mgmt-action-link mgmt-tabular order-sn-link"
                  >
                    {{ row.sn }}
                  </router-link>
                  <div class="order-meta-row">
                    <el-tag size="small" effect="plain" type="info">{{ orderTypeText(row.orderType) }}</el-tag>
                    <el-tag size="small" effect="plain" type="info">{{ clientTypeText(row.clientType) }}</el-tag>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="订单金额" width="120" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                  ¥{{ formatMoney(row.flowPrice) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="订单状态" width="96" align="center">
              <template #default="{ row }">
                <el-tag v-if="row" size="small" effect="light" :type="orderStatusTag(row.orderStatus)">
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
            <el-table-column label="售后 / 投诉" width="140">
              <template #default="{ row }">
                <div v-if="row" class="status-stack">
                  <span class="mgmt-cell-sub">售后：{{ groupAfterSaleStatusText(row.groupAfterSaleStatus) }}</span>
                  <span class="mgmt-cell-sub">投诉：{{ groupComplainStatusText(row.groupComplainStatus) }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="下单时间" width="170">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ row.createTime || "—" }}</span>
              </template>
            </el-table-column>
          </el-table>

          <div class="mgmt-pagination-wrap mt_10">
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
        </el-tab-pane>

        <el-tab-pane label="售后列表" name="afterSale">
          <div class="tab-filter-box">
            <el-form
              ref="afterSaleSearchFormRef"
              :model="afterSaleSearchForm"
              label-width="72px"
              @submit.prevent="handleAfterSaleSearch"
            >
              <el-row :gutter="12">
                <el-col :xs="24" :sm="12" :md="8">
                  <el-form-item label="订单编号" prop="orderSn">
                    <el-input
                      v-model="afterSaleSearchForm.orderSn"
                      name="afterSaleOrderSn"
                      autocomplete="off"
                      spellcheck="false"
                      placeholder="请输入订单编号"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="8">
                  <el-form-item label="售后单号" prop="sn">
                    <el-input
                      v-model="afterSaleSearchForm.sn"
                      name="afterSaleSn"
                      autocomplete="off"
                      spellcheck="false"
                      placeholder="请输入售后单号"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="8">
                  <el-form-item label="会员名称" prop="memberName">
                    <el-input
                      v-model="afterSaleSearchForm.memberName"
                      name="afterSaleMemberName"
                      autocomplete="off"
                      spellcheck="false"
                      placeholder="请输入会员名称"
                      clearable
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="12" class="mt_10">
                <el-col :xs="24" :sm="12" :md="6" :lg="5">
                  <el-form-item label="售后类型">
                    <el-select v-model="afterSaleSearchForm.serviceType" placeholder="全部类型" clearable>
                      <el-option label="退款" value="RETURN_MONEY" />
                      <el-option label="退货" value="RETURN_GOODS" />
                      <el-option label="换货" value="EXCHANGE_GOODS" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :md="6" :lg="5">
                  <el-form-item label="售后状态">
                    <el-select v-model="afterSaleSearchForm.serviceStatus" placeholder="全部状态" clearable>
                      <el-option label="申请售后" value="APPLY" />
                      <el-option label="通过售后" value="PASS" />
                      <el-option label="拒绝售后" value="REFUSE" />
                      <el-option label="买家退货，待卖家收货" value="BUYER_RETURN" />
                      <el-option label="商家换货/补发" value="SELLER_RE_DELIVERY" />
                      <el-option label="卖家确认收货" value="SELLER_CONFIRM" />
                      <el-option label="卖家终止售后" value="SELLER_TERMINATION" />
                      <el-option label="买家确认收货" value="BUYER_CONFIRM" />
                      <el-option label="买家取消售后" value="BUYER_CANCEL" />
                      <el-option label="完成售后" value="COMPLETE" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="9">
                  <el-form-item label="申请时间">
                    <el-date-picker
                      v-model="afterSaleSelectDate"
                      type="datetimerange"
                      value-format="YYYY-MM-DD HH:mm:ss"
                      clearable
                      start-placeholder="开始时间"
                      end-placeholder="结束时间"
                      style="width: 100%"
                      @change="selectAfterSaleDateRange"
                    />
                  </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="5" class="mgmt-filter-actions">
                  <el-button type="primary" native-type="submit">搜索</el-button>
                  <el-button @click="handleAfterSaleReset">重置</el-button>
                </el-col>
              </el-row>
            </el-form>
          </div>

          <div class="tab-table-bar">
            <span class="mgmt-total-count" aria-live="polite">
              共 <span class="mgmt-total-num">{{ formatInteger(afterSaleTotal) }}</span> 条售后记录
            </span>
          </div>

          <el-table
            v-loading="afterSaleLoading"
            border
            stripe
            row-key="sn"
            :data="afterSaleData"
            empty-text="暂无售后记录"
            style="width: 100%"
          >
            <el-table-column label="售后 / 订单号" min-width="190">
              <template #default="{ row }">
                <div v-if="row" class="order-info-cell">
                  <router-link
                    :to="{ name: 'after-order-detail', query: { sn: row.sn } }"
                    class="el-link el-link--primary mgmt-action-link mgmt-tabular order-sn-link"
                  >
                    {{ row.sn }}
                  </router-link>
                  <router-link
                    :to="{ name: 'order-detail', query: { sn: row.orderSn } }"
                    class="el-link el-link--info mgmt-action-link mgmt-tabular order-sub-link"
                  >
                    订单：{{ row.orderSn }}
                  </router-link>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="商品信息" min-width="220">
              <template #default="{ row }">
                <div v-if="row" class="goods-cell">
                  <el-image
                    v-if="row.goodsImage"
                    :src="row.goodsImage"
                    :alt="row.goodsName || '商品图片'"
                    loading="lazy"
                    :preview-src-list="[row.goodsImage]"
                    fit="cover"
                    preview-teleported
                    class="goods-thumb"
                  />
                  <div class="goods-info">
                    <div class="mgmt-cell-primary goods-title" :title="row.goodsName">
                      {{ row.goodsName || "—" }}
                    </div>
                    <div class="mgmt-cell-sub">会员：{{ row.memberName || "—" }}</div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="售后金额" width="110" align="right">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
                  ¥{{ formatMoney(row.applyRefundPrice) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="售后类型" width="90" align="center">
              <template #default="{ row }">
                <el-tag v-if="row" size="small" effect="plain" type="info">
                  {{ serviceTypeText(row.serviceType) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="售后状态" width="136" align="center">
              <template #default="{ row }">
                <el-tag v-if="row" size="small" effect="light" :type="serviceStatusTag(row.serviceStatus)">
                  {{ serviceStatusText(row.serviceStatus) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="申请时间" width="166">
              <template #default="{ row }">
                <span v-if="row" class="mgmt-tabular">{{ row.createTime || "—" }}</span>
              </template>
            </el-table-column>
          </el-table>

          <div class="mgmt-pagination-wrap mt_10">
            <el-pagination
              v-model:current-page="afterSaleSearchForm.pageNumber"
              v-model:page-size="afterSaleSearchForm.pageSize"
              :page-sizes="[20, 50, 100]"
              :total="afterSaleTotal"
              layout="total, sizes, prev, pager, next, jumper"
              size="small"
              @current-change="afterSaleChangePage"
              @size-change="afterSaleChangePageSize"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessageBox } from "element-plus";
import { getCategoryTree } from "@/api/goods";
import * as API_Store from "@/api/shops.js";
import * as API_Order from "@/api/order.js";
import { Message } from "@/utils/message";
import { useAppStore } from "@/stores/app";
import { formatInteger, formatMoney } from "@/utils/formatters";

const isValid = (v) => v !== null && v !== undefined && v !== "" && v !== "null";

defineOptions({ name: "shop-detail" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const id = ref("");
const activeTab = ref("basic");
const categories = ref([]);
const storeInfoLoading = ref(false);
const orderLoading = ref(false);
const afterSaleLoading = ref(false);
const storeInfo = ref({});
const storeEnabled = ref(false);
const storeStatusChanging = ref(false);
const checkAllGroup = ref([]);
const orderSelectDate = ref(null);
const afterSaleSelectDate = ref(null);
const orderData = ref([]);
const orderTotal = ref(0);
const orderSearchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  orderSn: "",
  orderStatus: "",
  payStatus: "",
  orderType: "",
  clientType: "",
  startDate: "",
  endDate: "",
});
const afterSaleData = ref([]);
const afterSaleTotal = ref(0);
const afterSaleSearchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  orderSn: "",
  sn: "",
  memberName: "",
  serviceType: "",
  serviceStatus: "",
  startDate: "",
  endDate: "",
});
const clerkData = ref([]);
const clerkTotal = ref(0);
const clerkLoading = ref(false);
const clerkSearchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  clerkName: "",
  mobile: "",
});

const clerkSearchFormRef = ref(null);
const searchFormRef = ref(null);
const afterSaleSearchFormRef = ref(null);

const displayCategories = computed(() => {
  if (!categories.value?.length || !checkAllGroup.value?.length) {
    return [];
  }
  const selected = new Set(checkAllGroup.value.map(String));
  return categories.value.filter(
    (item) => item?.id != null && selected.has(String(item.id))
  );
});
const storeAddress = computed(() => {
  const path = isValid(storeInfo.value.storeAddressPath) ? storeInfo.value.storeAddressPath : "";
  const detail = isValid(storeInfo.value.storeAddressDetail) ? storeInfo.value.storeAddressDetail : "";
  return path || detail ? `${path} ${detail}`.trim() : "暂未完善";
});
const returnAddress = computed(() => {
  const s = storeInfo.value;
  const consignee = [s.salesConsigneeName, s.salesConsigneeMobile].filter(isValid).join(" ");
  const addr = [s.salesConsigneeAddressPath, s.salesConsigneeDetail].filter(isValid).join(" ");
  const text = `${consignee} ${addr}`.trim();
  return text || "暂未完善";
});
const companyAddress = computed(() => {
  const s = storeInfo.value;
  if (!isValid(s.companyAddressPath) && !isValid(s.companyAddress)) {
    return "暂未完善";
  }
  return `${isValid(s.companyAddressPath) ? s.companyAddressPath : ""} ${
    isValid(s.companyAddress) ? s.companyAddress : ""
  }`.trim();
});
const settlementCycles = computed(() => {
  if (!storeInfo.value.settlementCycle) {
    return [];
  }
  return storeInfo.value.settlementCycle.split(",").filter(Boolean);
});

function back() {
  appStore.removeTag("shop-detail");
  if (window.history.length > 1) {
    router.go(-1);
  } else {
    router.push({ path: "/shopList" });
  }
}

function blankFilter(v) {
  return isValid(v) ? v : "—";
}
function formatCommissionRate(v) {
  if (v === null || v === undefined || v === "") return "0";
  const num = Number(v);
  if (Number.isNaN(num)) return "0";
  return Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, "");
}
function orderTypeText(v) {
  const map = {
    NORMAL: "普通订单",
    VIRTUAL: "虚拟订单",
    E_COUPON: "电子卡券订单",
    APPOINTMENT: "预约服务订单",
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
function serviceTypeText(type) {
  const map = {
    RETURN_MONEY: "退款",
    RETURN_GOODS: "退货",
    EXCHANGE_GOODS: "换货",
  };
  return map[type] || type || "—";
}
function serviceStatusText(status) {
  const map = {
    APPLY: "申请中",
    PASS: "通过售后",
    REFUSE: "拒绝售后",
    BUYER_RETURN: "买家退货，待卖家收货",
    SELLER_RE_DELIVERY: "商家换货/补发",
    SELLER_CONFIRM: "卖家确认收货",
    SELLER_TERMINATION: "卖家终止售后",
    BUYER_CONFIRM: "买家确认收货",
    BUYER_CANCEL: "买家取消售后",
    COMPLETE: "完成售后",
    WAIT_REFUND: "待平台退款",
  };
  return map[status] || status || "—";
}
function serviceStatusTag(status) {
  if (status === "COMPLETE") return "success";
  if (status === "REFUSE" || status === "SELLER_TERMINATION" || status === "BUYER_CANCEL") return "info";
  if (status === "APPLY" || status === "WAIT_REFUND") return "warning";
  return "primary";
}

function init() {
  getStoreInfo();
  getCategories();
}
function storeInfoChange(v) {
  if (v === "order") {
    getOrderData();
  } else if (v === "afterSale") {
    getAfterSaleData();
  } else if (v === "clerk") {
    getClerkData();
  }
}
function getStoreInfo() {
  storeInfoLoading.value = true;
  API_Store.getShopDetailData(id.value)
    .then((res) => {
      if (res && res.result) {
        storeInfo.value = res.result;
        storeEnabled.value = storeInfo.value.storeDisable === "OPEN";
        if (storeInfo.value.goodsManagementCategory != null) {
          checkAllGroup.value = storeInfo.value.goodsManagementCategory
            .split(",")
            .filter(Boolean);
        }
        storeInfo.value.legalPhoto = (storeInfo.value.legalPhoto || "")
          .split(",")
          .filter(Boolean);
      }
    })
    .catch(() => {
      Message.error("获取店铺详情失败，请稍后重试");
    })
    .finally(() => {
      storeInfoLoading.value = false;
    });
}
/**
 * 切换店铺启用/禁用状态前弹出二次确认，确认后调用对应接口并同步状态。
 */
async function beforeShopStatusChange() {
  if (storeStatusChanging.value) return false;
  const nextEnabled = !storeEnabled.value;
  const actionText = nextEnabled ? "开启" : "禁用";
  const shopName = storeInfo.value.storeName || "该店铺";
  try {
    await ElMessageBox.confirm(
      `确认要${actionText}店铺「${shopName}」吗？`,
      `确认${actionText}`,
      {
        confirmButtonText: `确认${actionText}`,
        cancelButtonText: "取消",
        type: nextEnabled ? "info" : "warning",
      }
    );
  } catch {
    return false;
  }
  storeStatusChanging.value = true;
  try {
    const request = nextEnabled ? API_Store.enableBrand(id.value) : API_Store.disableShop(id.value);
    const res = await request;
    if (res && res.success) {
      Message.success("操作成功");
      getStoreInfo();
      return true;
    }
    return false;
  } catch {
    return false;
  } finally {
    storeStatusChanging.value = false;
  }
}
function handleClerkSearch() {
  clerkSearchForm.pageNumber = 1;
  getClerkData();
}
function handleClerkReset() {
  clerkSearchForm.clerkName = "";
  clerkSearchForm.mobile = "";
  clerkSearchForm.pageNumber = 1;
  getClerkData();
}
function handleOrderSearch() {
  orderSearchForm.pageNumber = 1;
  getOrderData();
}
function handleOrderReset() {
  orderSearchForm.orderSn = "";
  orderSearchForm.orderStatus = "";
  orderSearchForm.payStatus = "";
  orderSearchForm.orderType = "";
  orderSearchForm.clientType = "";
  orderSearchForm.startDate = "";
  orderSearchForm.endDate = "";
  orderSelectDate.value = null;
  orderSearchForm.pageNumber = 1;
  getOrderData();
}
function getOrderData() {
  orderLoading.value = true;
  orderSearchForm.storeId = id.value;
  API_Order.getOrderList(orderSearchForm)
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
function handleAfterSaleSearch() {
  afterSaleSearchForm.pageNumber = 1;
  getAfterSaleData();
}
function handleAfterSaleReset() {
  afterSaleSearchForm.orderSn = "";
  afterSaleSearchForm.sn = "";
  afterSaleSearchForm.memberName = "";
  afterSaleSearchForm.serviceType = "";
  afterSaleSearchForm.serviceStatus = "";
  afterSaleSearchForm.startDate = "";
  afterSaleSearchForm.endDate = "";
  afterSaleSelectDate.value = null;
  afterSaleSearchForm.pageNumber = 1;
  getAfterSaleData();
}
function getAfterSaleData() {
  afterSaleLoading.value = true;
  afterSaleSearchForm.storeId = id.value;
  API_Order.getAfterSaleOrderPage(afterSaleSearchForm)
    .then((res) => {
      if (res && res.success) {
        afterSaleData.value = res.result.records || [];
        afterSaleTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      afterSaleLoading.value = false;
    });
}
function getCategories() {
  getCategoryTree().then((res) => {
    if (res && res.success) {
      categories.value = res.result || [];
    }
  });
}
function afterSaleChangePage(v) {
  afterSaleSearchForm.pageNumber = v;
  getAfterSaleData();
}
function afterSaleChangePageSize(v) {
  afterSaleSearchForm.pageSize = v;
  afterSaleSearchForm.pageNumber = 1;
  getAfterSaleData();
}
function getClerkData() {
  clerkLoading.value = true;
  API_Store.getShopClerkPage(id.value, clerkSearchForm)
    .then((res) => {
      if (res && res.success) {
        clerkData.value = res.result.records || [];
        clerkTotal.value = res.result.total || 0;
      }
    })
    .finally(() => {
      clerkLoading.value = false;
    });
}
function clerkChangePage(v) {
  clerkSearchForm.pageNumber = v;
  getClerkData();
}
function clerkChangePageSize(v) {
  clerkSearchForm.pageSize = v;
  clerkSearchForm.pageNumber = 1;
  getClerkData();
}
function orderChangePage(v) {
  orderSearchForm.pageNumber = v;
  getOrderData();
}
function orderChangePageSize(v) {
  orderSearchForm.pageSize = v;
  orderSearchForm.pageNumber = 1;
  getOrderData();
}
function selectDateRange(v) {
  if (v && v.length === 2) {
    orderSearchForm.startDate = v[0];
    orderSearchForm.endDate = v[1];
  } else {
    orderSearchForm.startDate = "";
    orderSearchForm.endDate = "";
  }
}
function selectAfterSaleDateRange(v) {
  if (v && v.length === 2) {
    afterSaleSearchForm.startDate = v[0];
    afterSaleSearchForm.endDate = v[1];
  } else {
    afterSaleSearchForm.startDate = "";
    afterSaleSearchForm.endDate = "";
  }
}

onMounted(() => {
  id.value = route.query.id;
  init();
});
</script>

<style lang="scss" scoped>
@import "shopDetail.scss";

.banner-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.banner-back-btn {
  background: rgba(255, 255, 255, 0.92);
  border-color: transparent;
}

.shop-detail-tabs {
  :deep(.el-tabs__item:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
    border-radius: 4px;
  }
}

.tab-filter-box {
  padding: 12px 14px;
  margin-bottom: 12px;
  background-color: #f8fafc;
  border: 1px solid #eef2f7;
  border-radius: 6px;

  :deep(.el-form-item) {
    margin-bottom: 0;
  }
}

.tab-table-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.order-info-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.order-sn-link,
.order-sub-link {
  padding: 0;
  height: auto;
}

.order-sub-link {
  font-size: 12px;
}

.order-meta-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.goods-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.goods-thumb {
  width: 44px;
  height: 44px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid var(--el-border-color-lighter);
}

.goods-info {
  min-width: 0;
  flex: 1;
}

.goods-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
