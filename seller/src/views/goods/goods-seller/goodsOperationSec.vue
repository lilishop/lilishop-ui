<template>
  <div ref="rootEl">
    <el-dialog v-model="visible" title="预览图片">
      <img alt="预览图片" v-if="visible" :src="previewPicture" decoding="async" style="width: 100%">
    </el-dialog>
    <div class="goods-publish-page">
      <nav ref="sectionNav" class="goods-section-nav" aria-label="商品发布分区导航">
        <button
          v-for="(tab, index) in sectionTabs"
          :key="tab.name"
          type="button"
          class="goods-section-nav-item"
          :class="{ active: activeTab === tab.name }"
          :aria-current="activeTab === tab.name ? 'step' : undefined"
          @click="jumpToTab(tab.name)"
        >
          <span class="goods-section-nav-index" aria-hidden="true">{{ index + 1 }}</span>
          {{ tab.label }}
        </button>
      </nav>
      <el-form ref="baseInfoFormRef" label-width="120px" :model="baseInfoForm" :rules="baseInfoFormRule">
        <div class="base-info-item">
          <div id="goods-section-basic" class="goods-section" data-section="basic">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("basic") }}</span>
              <div class="goods-section-hd-text">
                <h3>基础信息</h3>
                <p>类目、标题、品牌与计量单位</p>
              </div>
            </div>
            <div class="goods-section-bd">
          <div class="form-item-view">
            <el-form-item label="商品分类">
              <span class="goods-category-name">{{
                baseInfoForm.categoryName[0]
                }}</span>
              <span> &gt; {{ baseInfoForm.categoryName[1] }}</span>
              <span> &gt; {{ baseInfoForm.categoryName[2] }}</span>
            </el-form-item>
            <el-form-item label="SPU编码">
              <el-input :model-value="baseInfoForm.spuSn || ($route.query.id && !$route.query.copyId ? '—' : '保存后自动生成')" class="goods-field" disabled type="text" />
            </el-form-item>
            <el-form-item label="商品名称" prop="goodsName">
              <el-input v-model="baseInfoForm.goodsName" class="goods-field" clearable placeholder="商品名称" type="text" />
            </el-form-item>

            <el-form-item label="商品卖点" prop="sellingPoint">
              <el-input v-model="baseInfoForm.sellingPoint" class="goods-field" clearable placeholder="商品卖点" type="text" />
            </el-form-item>
            <el-form-item class="goods-field-with-refresh" label="商品品牌" prop="brandId">
              <el-select
                v-model="baseInfoForm.brandId"
                class="goods-field"
                filterable
                clearable
                placeholder="请选择品牌"
              >
                <el-option v-for="item in brandList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
              <el-button class="refresh-icon" circle link aria-label="刷新商品品牌" @click="refresh('brand')">
                <el-icon aria-hidden="true"><Refresh /></el-icon>
              </el-button>
            </el-form-item>
             
              <el-form-item class="form-item-view-el goods-field-with-refresh" label="计量单位" prop="goodsUnit">
              <el-select v-model="baseInfoForm.goodsUnit" class="goods-field">
                <el-option v-for="(item, index) in goodsUnitList" :key="index" :label="item" :value="item" />
              </el-select>
              <el-button class="refresh-icon" circle link aria-label="刷新计量单位" @click="refresh('goodsUnit')">
                <el-icon aria-hidden="true"><Refresh /></el-icon>
              </el-button>
            </el-form-item>
          </div>
          <div class="goods-submodule">
            <div class="goods-submodule-hd">商品参数</div>
          <div class="form-item-view">
            <el-form-item v-for="(paramsItem, paramsIndex) in goodsParams" :key="paramsItem.id || paramsIndex"
              :label="`${paramsItem.paramName}：`"
              :prop="`goodsParams.${paramsIndex}.paramValue`"
              :rules="paramsItem.required ? { required: true, message: `${paramsItem.paramName}不能为空`, trigger: 'change' } : {}">
              <el-select v-model="baseInfoForm.goodsParams[paramsIndex].paramValue" class="goods-field" clearable placeholder="请选择"
                @change="(val) => selectParams(paramsItem, val, paramsIndex)">
                <el-option
                  v-for="option in getParamOptions(paramsItem.options)"
                  :key="option"
                  :label="option"
                  :value="option"
                />
              </el-select>
            </el-form-item>
          </div>
          </div>
            </div>
          </div>
          <div id="goods-section-specs" class="goods-section" data-section="specs">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("specs") }}</span>
              <div class="goods-section-hd-text">
                <h3>图文信息</h3>
                <p>主图、视频与商品详情描述</p>
              </div>
            </div>
            <div class="goods-section-bd">
          <div class="form-item-view">
            <el-form-item class="form-item-view-el required media-form-item" label="商品图片:" prop="goodsGalleryFiles">
              <div class="media-upload-wrapper">
                <div class="media-list-container">
                  <vuedraggable
                    v-if="(baseInfoForm.goodsGalleryFiles || []).length > 0"
                    v-model="baseInfoForm.goodsGalleryFiles"
                    :animation="200"
                    :item-key="draggableItemKey"
                    class="media-draggable-list"
                  >
                    <template #item="{ element, index }">
                      <div class="media-card-item">
                        <img
                          alt="商品图片"
                          width="98"
                          height="98"
                          loading="lazy"
                          decoding="async"
                          data-no-fallback
                          :src="element"
                          @error="handleGoodsPictureError($event, element)"
                        />
                        <span v-if="index === 0" class="media-card-badge">主图</span>
                        <div class="media-card-cover">
                          <button
                            type="button"
                            class="cover-icon-btn"
                            title="预览"
                            aria-label="预览商品图片"
                            @click.stop="handleViewGoodsPicture(element)"
                          >
                            <el-icon class="cover-icon" aria-hidden="true"><ZoomIn /></el-icon>
                          </button>
                          <button
                            type="button"
                            class="cover-icon-btn is-danger"
                            title="删除"
                            aria-label="删除商品图片"
                            @click.stop="handleRemoveGoodsPicture(element)"
                          >
                            <el-icon class="cover-icon" aria-hidden="true"><Delete /></el-icon>
                          </button>
                        </div>
                      </div>
                    </template>
                  </vuedraggable>
                  <button
                    v-if="(baseInfoForm.goodsGalleryFiles || []).length < 5"
                    type="button"
                    class="media-upload-card"
                    title="上传图片"
                    aria-label="上传商品图片"
                    @click="handleCLickImg('goodsGalleryFiles')"
                  >
                    <el-icon class="uploader-plus-icon" aria-hidden="true"><Plus /></el-icon>
                  </button>
                </div>
                <div class="media-uploader-tip">
                  <el-icon class="tip-icon" aria-hidden="true"><InfoFilled /></el-icon>
                  <span>建议尺寸:800*800px,单张大小不超过2M,最多可上传5张</span>
                </div>
              </div>
              <el-dialog v-model="goodsPictureVisible" title="图片预览" width="600px" append-to-body destroy-on-close>
                <img alt="商品图片预览" v-if="goodsPictureVisible" :src="previewGoodsPicture" decoding="async" style="width: 100%; display: block;" />
              </el-dialog>
            </el-form-item>

            <el-form-item class="form-item-view-el media-form-item" label="商品视频:" prop="goodsVideo">
              <div class="media-upload-wrapper">
                <div class="media-list-container">
                  <div v-if="baseInfoForm.goodsVideo" class="media-card-item video-card-item">
                    <video :src="baseInfoForm.goodsVideo" class="card-video-thumb" preload="metadata" />
                    <div class="media-card-cover">
                      <button
                        type="button"
                        class="cover-icon-btn"
                        title="播放预览"
                        aria-label="播放预览商品视频"
                        @click.stop="videoPreviewVisible = true"
                      >
                        <el-icon class="cover-icon" aria-hidden="true"><VideoPlay /></el-icon>
                      </button>
                      <button
                        type="button"
                        class="cover-icon-btn is-danger"
                        title="删除"
                        aria-label="删除商品视频"
                        @click.stop="handleRemoveGoodsVideo"
                      >
                        <el-icon class="cover-icon" aria-hidden="true"><Delete /></el-icon>
                      </button>
                    </div>
                  </div>
                  <el-upload
                    v-else
                    :action="uploadFileUrl"
                    :headers="{ ...accessToken }"
                    accept=".mp4,.avi,.wmv,.mpeg,.mov"
                    :show-file-list="false"
                    :before-upload="beforeVideoUpload"
                    :on-success="handleSuccessGoodsVideo"
                    :on-error="() => { loadingVideo = false }"
                    class="media-uploader-action"
                  >
                    <div class="media-upload-card" :class="{ 'is-loading': loadingVideo }" title="上传视频">
                      <el-icon v-if="loadingVideo" class="is-loading uploader-plus-icon"><Loading /></el-icon>
                      <el-icon v-else class="uploader-plus-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                </div>
                <div class="media-uploader-tip">
                  <el-icon class="tip-icon"><InfoFilled /></el-icon>
                  <span>商品视频最大限制30M，支持文件类型：mp4，推荐时长小于等于90s，大于等于6s，推荐视频比例7:9</span>
                </div>
              </div>
              <el-dialog v-model="videoPreviewVisible" title="视频预览" width="640px" append-to-body destroy-on-close>
                <video v-if="videoPreviewVisible" :src="baseInfoForm.goodsVideo" controls autoplay style="width: 100%; max-height: 480px; display: block; margin: 0 auto;" />
              </el-dialog>
            </el-form-item>
          </div>
          <div v-if="showContent" class="goods-submodule">
            <div class="goods-submodule-hd">规格描述内容</div>
          <div class="form-item-view">
            <div>
              <el-form-item :label="contentImage" class="form-item-view-el">
                <!-- {{item.url}} -->
                <div v-for="(item, index) in listImages.images" :key="index" style="width:100%;display:flex;">
                  <img alt="图片" :src="item.url" style="width:100px;flex:1;margin-top:10px;cursor:pointer;"
                    @click="handleView(item.url)" />
                </div>
              </el-form-item>
            </div>
          </div>
          </div>
          <div class="goods-submodule">
            <div class="goods-submodule-hd">商品详情</div>
          <div class="form-item-view">
            <el-form-item class="form-item-view-el" label="PC商品描述" prop="intro" style="width: 100%">
              <div class="intro-editor-field">
                <editor ref="editorRef" v-model="baseInfoForm.intro" height="800px" openXss></editor>
                <div class="promise-intro-btn">
                  <el-button type="primary" @click="promiseIntroEditor">将PC商品描述同步到移动端描述
                  </el-button>
                </div>
              </div>
            </el-form-item>

            <el-form-item class="form-item-view-el" label="移动端描述" prop="skuList" style="width: 100%">
              <div class="intro-editor-field">
                <editor ref="introEditorRef" v-model="baseInfoForm.mobileIntro" height="800px" openXss></editor>
              </div>
            </el-form-item>
          </div>
          </div>
            </div>
          </div>
          <div
            v-if="isAppointmentGoods"
            id="goods-section-appointment"
            class="goods-section"
            data-section="appointment"
          >
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("appointment") }}</span>
              <div class="goods-section-hd-text">
                <h3>预约规则</h3>
                <p>服务模式、可约日期、时段与预约政策</p>
              </div>
            </div>
            <div class="goods-section-bd">
              <appointment-publish-panel
                ref="appointmentPanel"
                v-model:settings="appointmentSettings"
                v-model:division="appointmentDivision"
                v-model:skuCapacities="skuSlotCapacities"
                :sku-info="skuInfo"
                division-target="#appointment-slot-mount"
              />
              <div class="goods-submodule">
                <div class="goods-submodule-hd">时段划分</div>
                <div id="appointment-slot-mount"></div>
              </div>
            </div>
          </div>
          <div id="goods-section-price" class="goods-section" data-section="price">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("price") }}</span>
              <div class="goods-section-hd-text">
                <h3>{{ priceSectionTitle }}</h3>
                <p>{{ priceSectionDesc }}</p>
              </div>
            </div>
            <div class="goods-section-bd">
          <div class="form-item-view">
            <el-alert
              v-if="isECouponGoods"
              class="mb_10"
              type="info"
              show-icon
              :closable="false"
              title="卡密库存不在这里填写。商品保存后，到商品列表的「卡池管理」导入卡密。"
            />
            <!-- 规格模式切换栏（对齐单/多规格设置） -->
            <div class="spec-mode-switch-bar">
              <el-checkbox v-model="isMultiSpec" size="large" @change="handleMultiSpecChange">
                <span class="spec-checkbox-label">设置商品多规格</span>
              </el-checkbox>
            </div>

            <!-- 单规格模式 -->
            <div v-if="!isMultiSpec" class="single-spec-table-wrapper">
              <el-table :data="[singleSku]" border class="mt_10" style="width: 100%">
                <el-table-column label="图片" width="100" align="center">
                  <template #default="{ row }">
                    <div class="spec-sku-image-cell">
                      <div v-if="row.images && row.images.length > 0" class="spec-sku-image-preview">
                        <img :src="row.images[0]" width="52" height="52" loading="lazy" decoding="async" alt="商品图片" />
                        <button
                          type="button"
                          class="spec-sku-image-mask"
                          aria-label="删除商品图片"
                          @click="row.images = []"
                        >
                          <el-icon aria-hidden="true"><Delete /></el-icon>
                        </button>
                      </div>
                      <button
                        v-else
                        type="button"
                        class="spec-sku-image-uploader"
                        title="点击选择图片，未选则默认取主图"
                        aria-label="选择商品规格图片"
                        @click="handleCLickImg('selectedSingleSkuImage')"
                      >
                        <el-icon aria-hidden="true"><Plus /></el-icon>
                      </button>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="SKU编码" min-width="160">
                  <template #default="{ row }">
                    <span>{{ row.sn || '保存后自动生成' }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="价格" min-width="160">
                  <template #default="{ row }">
                    <el-input v-model="row.price" inputmode="decimal" aria-label="商品价格" placeholder="请输入价格" type="number" clearable>
                      <template #append>元</template>
                    </el-input>
                  </template>
                </el-table-column>
                <el-table-column v-if="needsLogistics" label="物流重量" min-width="150">
                  <template #default="{ row }">
                    <el-input v-model="row.weight" inputmode="decimal" aria-label="物流重量" placeholder="请输入重量" type="number" clearable>
                      <template #append>kg</template>
                    </el-input>
                  </template>
                </el-table-column>
                <el-table-column v-if="!isECouponGoods && !isAppointmentGoods" label="库存" min-width="150">
                  <template #default="{ row }">
                    <el-input v-model="row.quantity" inputmode="numeric" aria-label="商品库存" placeholder="请输入库存" type="number" clearable>
                      <template #append>{{ baseInfoForm.goodsUnit || "" }}</template>
                    </el-input>
                  </template>
                </el-table-column>
                <el-table-column v-if="isAppointmentGoods" label="预约设置" min-width="160" align="center">
                  <template #default="{ row }">
                    <el-button link type="primary" @click="openAppointmentCapacity(row)">设置可预约数量</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>

            <!-- 多规格模式（对齐参考截图3） -->
            <div v-else class="multi-spec-container">
              <!-- 规格项设置区 -->
              <div class="spec-builder-list">
                <div v-for="(item, $index) in skuInfo" :key="$index" class="spec-builder-row">
                  <div class="spec-builder-left">
                    <span class="spec-star">*</span>
                    <el-input
                      v-model="item.name"
                      placeholder="规格项名称"
                      class="spec-name-input"
                      @blur="handleSpecNameChange(item, $index)"
                    />
                    <el-button
                      v-if="skuInfo.length > 1"
                      link
                      type="danger"
                      class="spec-del-link"
                      @click="handleRemoveSpecItem($index, item)"
                    >
                      删除
                    </el-button>
                    <span v-else class="spec-del-disabled">删除</span>
                  </div>

                  <div class="spec-builder-right">
                    <!-- 已添加的规格值标签流 -->
                    <div
                      v-for="(val, vIndex) in item.spec_values"
                      :key="vIndex"
                      class="spec-val-tag-wrap"
                    >
                      <el-tag
                        closable
                        size="large"
                        class="spec-val-tag"
                        @close="handleRemoveSpecValue(item, vIndex)"
                      >
                        {{ val.value }}
                      </el-tag>
                      <!-- 若开启规格图片（仅首个规格项生效） -->
                      <div v-if="$index === 0 && openImage" class="spec-val-img-box">
                        <div v-if="val.images && val.images.length > 0" class="spec-val-img-preview">
                          <img :src="val.images[0]" width="32" height="32" loading="lazy" decoding="async" alt="规格图" />
                          <button
                            type="button"
                            class="spec-val-img-mask"
                            aria-label="删除规格图片"
                            @click="val.images = []"
                          >
                            <el-icon aria-hidden="true"><Delete /></el-icon>
                          </button>
                        </div>
                        <button
                          v-else
                          type="button"
                          class="spec-val-img-uploader"
                          title="上传规格图片"
                          aria-label="上传规格图片"
                          @click="handleCLickSpecValueImg(val)"
                        >
                          <el-icon aria-hidden="true"><Camera /></el-icon>
                        </button>
                      </div>
                    </div>

                    <!-- 输入新规格值 -->
                    <div class="spec-val-input-group">
                      <el-input
                        v-model="newSkuValues[$index]"
                        placeholder="请输入规格值"
                        class="spec-val-input"
                        maxlength="30"
                        clearable
                        @keyup.enter="handleAddSpecValue($index, item)"
                      />
                      <el-button
                        type="primary"
                        plain
                        class="spec-val-add-btn"
                        @click="handleAddSpecValue($index, item)"
                      >
                        添加规格值
                      </el-button>
                    </div>

                    <!-- 首个规格项可开启规格图片 -->
                    <div v-if="$index === 0" class="spec-image-checkbox">
                      <el-checkbox v-model="openImage" @change="changeSkuOpenImage">
                        添加规格图片
                      </el-checkbox>
                    </div>
                  </div>
                </div>

                <!-- 添加规格项按钮 -->
                <div v-if="skuInfo.length < 5" class="spec-add-btn-row">
                  <el-button class="add-spec-item-btn" @click="addSkuItem">
                    <el-icon><Plus /></el-icon>
                    <span>添加规格项</span>
                  </el-button>
                </div>
              </div>

              <!-- 规格详细表格（平铺展示，无多余折叠条） -->
              <div class="multi-spec-table-section">
                <div class="spec-detail-hd">
                  <div class="spec-detail-title">规格详细</div>
                  <!-- 批量填充快捷工具（仅当有多行且非占位行时展示） -->
                  <div v-if="skuTableData.length > 1 && !skuTableData[0]._isPlaceholder" class="spec-batch-fill-bar">
                    <span class="batch-title">批量设置：</span>
                    <el-input
                      v-model="batchFillPrice"
                      inputmode="decimal"
                      aria-label="批量设置价格"
                      placeholder="价格"
                      clearable
                      class="batch-fill-input"
                    >
                      <template #append>元</template>
                    </el-input>
                    <el-input
                      v-if="needsLogistics"
                      v-model="batchFillWeight"
                      inputmode="decimal"
                      aria-label="批量设置重量"
                      placeholder="重量"
                      clearable
                      class="batch-fill-input"
                    >
                      <template #append>kg</template>
                    </el-input>
                    <el-input
                      v-if="!isECouponGoods && !isAppointmentGoods"
                      v-model="batchFillQuantity"
                      inputmode="numeric"
                      aria-label="批量设置库存"
                      placeholder="库存"
                      clearable
                      class="batch-fill-input"
                    >
                      <template #append>{{ baseInfoForm.goodsUnit || "件" }}</template>
                    </el-input>
                    <el-button type="primary" class="batch-apply-btn" @click="handleBatchApply">
                      应用
                    </el-button>
                  </div>
                </div>

                <el-table :data="skuTableData" border style="width: 100%">
                  <el-table-column
                    v-for="(col, colIndex) in skuTableColumn"
                    :key="colIndex"
                    :label="col.title"
                    :prop="col.key"
                    :min-width="col.minWidth || 120"
                  >
                    <template #default="{ row, $index }">
                      <span v-if="col.key && !col.slot">{{ row[col.key] }}</span>
                      <span v-else-if="col.slot === 'sn'">{{ row.sn || '保存后自动生成' }}</span>
                      <el-input
                        v-else-if="col.slot === 'weight' && needsLogistics"
                        v-model="row.weight"
                        inputmode="decimal"
                        aria-label="规格重量"
                        clearable
                        placeholder="请输入重量"
                        @change="updateSkuTable(row, 'weight', $index)"
                      >
                        <template #append>kg</template>
                      </el-input>
                      <el-button
                        v-else-if="col.slot === 'appointmentCapacity' && isAppointmentGoods"
                        link
                        type="primary"
                        @click="openAppointmentCapacity(row)"
                      >
                        设置可预约数量
                      </el-button>
                      <el-input
                        v-else-if="col.slot === 'quantity' && isECouponGoods"
                        :model-value="row.quantity ?? 0"
                        aria-label="卡密库存"
                        disabled
                        placeholder="库存"
                      >
                        <template #append>{{ baseInfoForm.goodsUnit || "" }}</template>
                      </el-input>
                      <el-input
                        v-else-if="col.slot === 'quantity'"
                        v-model="row.quantity"
                        inputmode="numeric"
                        aria-label="规格库存"
                        clearable
                        placeholder="请输入库存"
                        @change="updateSkuTable(row, 'quantity', $index)"
                      >
                        <template #append>{{ baseInfoForm.goodsUnit || "" }}</template>
                      </el-input>
                      <el-input
                        v-else-if="col.slot === 'price'"
                        v-model="row.price"
                        inputmode="decimal"
                        aria-label="规格价格"
                        clearable
                        placeholder="请输入价格"
                        @change="updateSkuTable(row, 'price', $index)"
                      >
                        <template #append>元</template>
                      </el-input>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </div>
          </div>
            </div>
          </div>
          <div id="goods-section-other" class="goods-section" data-section="other">
            <div class="goods-section-hd">
              <span class="goods-section-index">{{ sectionNo("other") }}</span>
              <div class="goods-section-hd-text">
                <h3>其他信息</h3>
                <p>{{ otherSectionDesc }}</p>
              </div>
            </div>
            <div class="goods-section-bd">
          <div class="form-item-view">
            <el-form-item class="form-item-view-el" label="上下架" prop="release">
              <el-radio-group v-model="baseInfoForm.release">
                <el-radio-button :value="1">上架</el-radio-button>
                <el-radio-button :value="0">下架</el-radio-button>
                <el-radio-button :value="2">定时上架</el-radio-button>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="baseInfoForm.release === 2" class="form-item-view-el" label="上架时间">
              <el-date-picker
                v-model="baseInfoForm.scheduledUpperTime"
                type="datetime"
                placeholder="请选择定时上架时间"
                format="YYYY-MM-DD HH:mm"
                value-format="YYYY-MM-DD HH:mm:ss"
                :disabled-date="disabledPastDate"
                style="width: 240px"
              />
            </el-form-item>
            <el-form-item v-if="needsLogistics" class="form-item-view-el goods-field-with-refresh" label="运费模板" prop="templateId">
              <el-select v-model="baseInfoForm.templateId" class="goods-field">
                <el-option v-for="item in logisticsTemplate" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
              <el-button class="refresh-icon" circle link aria-label="刷新运费模板" @click="refresh('template')">
                <el-icon aria-hidden="true"><Refresh /></el-icon>
              </el-button>
            </el-form-item>
            <div class="tree-bar" :class="{ 'is-empty': !shopCategory.length }">
              <el-form-item class="form-item-view-el" label="店内分类" prop="shopCategory">
                <el-tree
                  ref="tree"
                  :data="shopCategory"
                  show-checkbox
                  node-key="id"
                  :props="{ label: 'title', children: 'children' }"
                  style="text-align: left"
                  @node-click="(data) => selectTree([data])"
                  @check="(_, ctx) => changeSelect(ctx.checkedNodes)"
                >
                  <template #empty>
                    <span class="shop-category-empty">暂无分类</span>
                  </template>
                </el-tree>
              </el-form-item>
            </div>
          </div>
            </div>
          </div>
        </div>
      </el-form>
    </div>
    <!-- 底部按钮 -->
    <div class="footer">
      <div class="footer-btns">
        <el-button type="primary" @click="pre">上一步</el-button>
        <el-button :loading="submitLoading" type="primary" @click="save">
          {{ $route.query.id ? "保存" : "保存商品" }}
        </el-button>
      </div>
    </div>

    <el-dialog v-model="showGoodsVideo" title="查看视频">
      <div id="dplayer">

      </div>
    </el-dialog>

    <!--<el-dialog width="1200px" v-model="picModelFlag">-->
    <!--<ossManage @callback="callbackSelected" ref="ossManage" />-->
    <!--</el-dialog>-->
    <el-dialog v-model="picModelFlag" width="1200px" title="选择图片" append-to-body destroy-on-close>
      <ossManage
        ref="ossManageRef"
        :isComponent="true"
        :initialize="picModelFlag"
        :max-select="selectedFormBtnName === 'goodsGalleryFiles' ? Math.max(0, 5 - ((baseInfoForm.goodsGalleryFiles && baseInfoForm.goodsGalleryFiles.length) || 0)) : 0"
        :hide-select-footer="true"
        @callback="callbackSelected"
        @selected="(list) => { selectedImage = list }"
      />
      <template #footer>
        <el-button @click="picModelFlag = false; selectedImage = []">取消</el-button>
        <el-button type="primary" @click="confirmUrls">确定</el-button>
      </template>
    </el-dialog>

  </div>
</template>
<script setup>
import {
  computed,
  getCurrentInstance,
  nextTick,
  onMounted,
  ref,
} from "vue";
import { useRoute, useRouter } from "vue-router";
import * as API_GOODS from "@/api/goods";
import { Camera, Delete, InfoFilled, Loading, Plus, Refresh, VideoPlay, ZoomIn } from "@element-plus/icons-vue";
import vuedraggable from "vuedraggable";
import editor from "@/views/lili-components/editor/index.vue";
import { uploadFile } from "@/libs/axios";
import { regular } from "@/utils";
import ossManage from "@/views/sys/oss-manage/ossManage";
import AppointmentPublishPanel from "./components/AppointmentPublishPanel.vue";
import {
  defaultAppointmentSettings,
  defaultSlotDivision,
} from "@/constants/appointment";
import { getStore } from "@/libs/storage";
import { Message } from "@/utils/message";
import {
  generateSkuCode,
  generateSpuCode,
} from "./helpers/goodsSkuHelper.mjs";
import {
  buildMultiSkuPayload,
  buildSingleSkuPayload,
  findMissingRequiredParams,
  getParamOptions,
  normalizeBrandId,
  resolveGoodsMinPrice,
  tabForInvalidFields,
  validateScheduledUpperTime,
} from "./helpers/goodsFormHelper.mjs";
import { useGoodsScrollNav } from "./composables/useGoodsScrollNav";
import { useGoodsDicts } from "./composables/useGoodsDicts";
import { useGoodsSku } from "./composables/useGoodsSku";
import { useGoodsMedia } from "./composables/useGoodsMedia";

defineOptions({ name: "goodsOperationSec" });

const props = defineProps({
  firstData: {
    default: () => ({}),
    type: Object,
  },
});

const route = useRoute();
const router = useRouter();
const { proxy } = getCurrentInstance();

const baseInfoFormRule = {
  goodsName: [regular.REQUIRED, regular.WHITE_SPACE, regular.VARCHAR60],
  sellingPoint: [regular.REQUIRED, regular.VARCHAR60],
  goodsUnit: [{ required: true, message: "请选择计量单位" }],
  name: [regular.REQUIRED, regular.VARCHAR5],
  value: [regular.REQUIRED, regular.VARCHAR60],
  templateId: [regular.REQUIRED],
  weight: [regular.REQUIRED],
};

const showContent = ref(false);
const listImages = ref([]);
const contentImage = ref("");
const accessToken = ref("");
const categoryId = ref("");
const submitLoading = ref(false);
const uploadFileUrl = uploadFile;

/** 发布商品基本参数 */
const baseInfoForm = ref({
  salesModel: "RETAIL",
  spuSn: "",
  goodsGalleryFiles: [],
  /** 是否立即发布 1 立即上架 0 立即下架 2 定时上架 */
  release: 1,
  scheduledUpperTime: "",
  recommend: 1,
  storeCategoryPath: "",
  brandId: "",
  goodsUnit: "",
  goodsType: "",
  categoryPath: "",
  sellingPoint: "",
  intro: "",
  mobileIntro: "",
  updateSku: true,
  regeneratorSkuFlag: false,
  templateId: "",
  goodsParamsDTOList: [],
  categoryName: [],
  goodsVideo: "",
  goodsParams: [],
});

let goodsId;
let createdGoodsId;

const appointmentSettings = ref(defaultAppointmentSettings());
const appointmentDivision = ref(defaultSlotDivision());
const skuSlotCapacities = ref({});

const baseInfoFormRef = ref(null);
const editorRef = ref(null);
const introEditorRef = ref(null);
const appointmentPanel = ref(null);
const tree = ref(null);

/** 卡密商品：库存只读展示 quantity，提交时 quantity 传 0 */
const isECouponGoods = computed(() => baseInfoForm.value.goodsType === "E_COUPON");
/** 预约商品：规则区 + 时段库存，SKU 数量列隐藏 */
const isAppointmentGoods = computed(() => baseInfoForm.value.goodsType === "APPOINTMENT_GOODS");
const hideSkuQuantity = computed(() => isECouponGoods.value || isAppointmentGoods.value);
/** 仅实物需要运费模板；E_COUPON 强制 templateId=0 */
const needsLogistics = computed(() => baseInfoForm.value.goodsType === "PHYSICAL_GOODS");

const priceSectionTitle = computed(() => {
  if (isAppointmentGoods.value) return "规格与可约数量";
  if (isECouponGoods.value) return "规格价格";
  return "价格库存";
});
const priceSectionDesc = computed(() => {
  if (isAppointmentGoods.value) return "规格、售价与各时段可预约数量";
  if (isECouponGoods.value) return "规格与售价，库存由卡池管理";
  return "商品规格、售价与库存";
});
const otherSectionDesc = computed(() =>
  needsLogistics.value ? "上架状态、运费模板与店内分类" : "上架状态与店内分类",
);
const sectionTabs = computed(() => {
  const tabs = [
    { name: "basic", label: "基础信息" },
    { name: "specs", label: "图文信息" },
  ];
  if (isAppointmentGoods.value) {
    tabs.push({ name: "appointment", label: "预约规则" });
  }
  tabs.push(
    { name: "price", label: "价格库存" },
    { name: "other", label: "其他信息" },
  );
  return tabs;
});

const {
  activeTab,
  rootEl,
  sectionNav,
  sectionNo,
  handleTabChange,
  jumpToTab,
  bindPublishScroll,
} = useGoodsScrollNav({
  sectionTabs,
  editorRef,
  introEditorRef,
});

const {
  goodsParams,
  brandList,
  shopCategory,
  goodsUnitList,
  logisticsTemplate,
  getGoodsBrandList,
  GET_GoodsUnit,
  GET_ShopGoodsLabel,
  GET_GoodsParams,
  GET_ShipTemplate,
  refresh,
  selectParams,
  selectTree,
  changeSelect,
} = useGoodsDicts({
  baseInfoForm,
  categoryId,
  baseInfoFormRef,
  tree,
});

const {
  openImage,
  newSkuValues,
  selectedSku,
  skuTableColumn,
  skuTableData,
  isMultiSpec,
  singleSku,
  skuInfo,
  containsSameSkuItem,
  containsSameSkuValue,
  batchFillPrice,
  batchFillQuantity,
  batchFillWeight,
  changeSkuOpenImage,
  renderGoodsDetailSku,
  handleBatchApply,
  handleMultiSpecChange,
  addSkuItem,
  handleRemoveSpecItem,
  handleSpecNameChange,
  handleAddSpecValue,
  handleRemoveSpecValue,
  updateSkuTable,
} = useGoodsSku({
  baseInfoForm,
  isECouponGoods,
  isAppointmentGoods,
  hideSkuQuantity,
  needsLogistics,
  forceUpdate: () => proxy?.$forceUpdate?.(),
});

const {
  loadingVideo,
  showGoodsVideo,
  previewPicture,
  previewGoodsPicture,
  visible,
  goodsPictureVisible,
  videoPreviewVisible,
  invalidGoodsGalleryFiles,
  picModelFlag,
  selectedFormBtnName,
  selectedImage,
  ossManageRef,
  handleCLickImg,
  handleCLickSpecValueImg,
  callbackSelected,
  confirmUrls,
  handleView,
  handleViewGoodsPicture,
  handleGoodsPictureError,
  handleRemoveGoodsPicture,
  beforeVideoUpload,
  handleSuccessGoodsVideo,
  handleRemoveGoodsVideo,
} = useGoodsMedia({
  baseInfoForm,
  selectedSku,
  singleSku,
});

function openAppointmentCapacity(row) {
  appointmentPanel.value?.openSkuCapacityDialog(row);
}

function draggableItemKey(item) {
  return item;
}

function pre() {
  proxy.$parent.activestep--;
}

/** TinyMCE 的 v-model 可能滞后，提交前从编辑器实例取最新 HTML */
function syncIntroFromEditors() {
  const pcEditor = editorRef.value;
  const mobileEditor = introEditorRef.value;
  if (pcEditor?.getContent) {
    baseInfoForm.value.intro = pcEditor.getContent() ?? "";
  }
  if (mobileEditor?.getContent) {
    baseInfoForm.value.mobileIntro = mobileEditor.getContent() ?? "";
  }
}

/** 将 PC 商品描述同步给移动端 */
function promiseIntroEditor() {
  syncIntroFromEditors();
  const pcContent = baseInfoForm.value.intro ?? "";
  baseInfoForm.value.mobileIntro = pcContent;
  nextTick(() => {
    introEditorRef.value?.setContent?.(pcContent);
  });
}

/** 编辑/复制/模板场景加载并回显商品详情 */
async function GET_GoodData(id, draftId) {
  let response = {};
  if (draftId) {
    response = await API_GOODS.getDraftGoodsDetail(draftId);
  } else {
    response = await API_GOODS.getGoods(id);
    goodsId = response.result.id;
  }

  response.result.recommend = response.result.recommend ? 1 : 0;
  invalidGoodsGalleryFiles.value = [];
  baseInfoForm.value = { ...baseInfoForm.value, ...response.result };
  baseInfoForm.value.salesModel = "RETAIL";
  baseInfoForm.value.release =
    !draftId && !route.query.copyId && response.result.marketEnable === "DOWN" ? 0 : 1;
  if (!draftId && !route.query.copyId && response.result.scheduledUpperTime) {
    baseInfoForm.value.release = 2;
    baseInfoForm.value.scheduledUpperTime = response.result.scheduledUpperTime;
  }
  baseInfoForm.value.brandId = normalizeBrandId(baseInfoForm.value.brandId);
  categoryId.value = response.result.categoryPath.split(",")[2];

  if (route.query.copyId) {
    baseInfoForm.value.id = "";
    baseInfoForm.value.spuSn = "";
  }

  if (response.result.goodsGalleryList && response.result.goodsGalleryList.length > 0) {
    baseInfoForm.value.goodsGalleryFiles = response.result.goodsGalleryList.map((i) => i);
  }

  if (isECouponGoods.value || isAppointmentGoods.value) {
    baseInfoForm.value.salesModel = "RETAIL";
  }
  renderGoodsDetailSku(response.result.skuList);
  nextTick(() => {
    if (isAppointmentGoods.value) {
      appointmentPanel.value?.hydrateFromGoods(response.result);
    }
  });

  getGoodsBrandList();
  GET_ShopGoodsLabel();
  GET_GoodsUnit();

  if (props.firstData.category) {
    const cateId = [];
    baseInfoForm.value.categoryName = [];
    props.firstData.category.forEach((cate) => {
      baseInfoForm.value.categoryName.push(cate.name);
      cateId.push(cate.id);
    });
    categoryId.value = cateId[2];
    baseInfoForm.value.categoryPath = cateId.toString();
  }
  if (props.firstData.goodsType) {
    baseInfoForm.value.goodsType = props.firstData.goodsType;
  }

  GET_GoodsParams();

  if (!baseInfoForm.value.spuSn && (!route.query.id || route.query.copyId)) {
    baseInfoForm.value.spuSn = generateSpuCode();
  }

  nextTick(() => {
    editorRef.value?.setContent?.(baseInfoForm.value.intro);
    introEditorRef.value?.setContent?.(baseInfoForm.value.mobileIntro);
  });
}

function disabledPastDate(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date.getTime() < today.getTime();
}

/** 设置定时上架；失败时给出明确提示（商品已保存，仅定时未生效），不阻断保存流程 */
async function scheduleUpper(id, time) {
  try {
    await API_GOODS.scheduleGoodsMarket({
      goodsIds: [id],
      status: "UPPER",
      triggerTime: time,
      reason: "商家定时上架",
    });
  } catch {
    Message.warning("商品已保存，但定时上架设置失败，请在商品编辑页重新设置");
  }
}

/** 保存/发布商品（表单校验、SKU 组装与接口提交全流程） */
function save() {
  if (submitLoading.value) return;

  if (containsSameSkuItem.value) {
    jumpToTab("price");
    Message.error("存在重复规格项！");
    return;
  }
  if (containsSameSkuValue.value) {
    jumpToTab("price");
    Message.error("存在重复规格值！");
    return;
  }

  const missingParams = findMissingRequiredParams(
    goodsParams.value,
    baseInfoForm.value.goodsParamsDTOList,
  );
  if (missingParams.length > 0) {
    jumpToTab("basic");
    Message.error(`以下参数为必填项：${missingParams.join("、")}`);
    return;
  }

  baseInfoFormRef.value.validate(async (valid, fields) => {
    try {
      if (!valid) {
        jumpToTab(tabForInvalidFields(fields));
        Message.error("还有必填项未做处理，请检查表单");
        return;
      }

      baseInfoForm.value.salesModel = "RETAIL";
      if (!route.query.copyId) {
        baseInfoForm.value.goodsId = goodsId;
      }

      syncIntroFromEditors();
      const submit = JSON.parse(JSON.stringify(baseInfoForm.value));
      submit.salesModel = "RETAIL";

      if (submit.goodsGalleryFiles && submit.goodsGalleryFiles.length <= 0) {
        jumpToTab("specs");
        Message.error("请上传商品图片");
        return;
      }
      const invalidGalleryFiles = (submit.goodsGalleryFiles || []).filter((url) =>
        invalidGoodsGalleryFiles.value.includes(url),
      );
      if (invalidGalleryFiles.length > 0) {
        jumpToTab("specs");
        Message.error("存在已失效的商品主图，请删除后重新上传");
        return;
      }

      if (submit.templateId === "") submit.templateId = 0;
      if (submit.brandId === "" || submit.brandId == null) submit.brandId = 0;

      if (isECouponGoods.value) {
        submit.templateId = 0;
        submit.salesModel = "RETAIL";
      }

      if (isAppointmentGoods.value) {
        submit.templateId = 0;
        submit.salesModel = "RETAIL";
        if (!appointmentPanel.value?.validateRules()) {
          jumpToTab("appointment");
          return;
        }
        if (!appointmentPanel.value?.validateDivision()) {
          jumpToTab("appointment");
          return;
        }
        Object.assign(submit, appointmentPanel.value.buildSubmitPayload());
      }

      if (goodsUnitList.value && !goodsUnitList.value.find((i) => i === baseInfoForm.value.goodsUnit)) {
        submit.goodsUnit = "";
        Message.error("商品单位不存在");
        jumpToTab("basic");
        return;
      }

      if (!isMultiSpec.value) {
        const singleResult = buildSingleSkuPayload({
          singleSku: singleSku.value,
          goodsGalleryFiles: submit.goodsGalleryFiles,
          needsLogistics: needsLogistics.value,
          isECouponGoods: isECouponGoods.value,
          isAppointmentGoods: isAppointmentGoods.value,
          slotCapacities:
            isAppointmentGoods.value && appointmentPanel.value
              ? appointmentPanel.value.buildSkuSlotCapacities(singleSku.value)
              : undefined,
        });
        if (!singleResult.ok) {
          jumpToTab(singleResult.tab || "price");
          Message.error(singleResult.message);
          return;
        }
        submit.skuList = [singleResult.sku];
      } else {
        const multiResult = buildMultiSkuPayload({
          skuTableData: skuTableData.value,
          skuInfo: skuInfo.value,
          openImage: openImage.value,
          baseWeight: baseInfoForm.value.weight,
          isECouponGoods: isECouponGoods.value,
          isAppointmentGoods: isAppointmentGoods.value,
          buildSlotCapacities:
            isAppointmentGoods.value && appointmentPanel.value
              ? (sku) => appointmentPanel.value.buildSkuSlotCapacities(sku)
              : undefined,
        });
        if (!multiResult.ok) {
          jumpToTab(multiResult.tab || "price");
          Message.error(multiResult.message);
          return;
        }
        submit.skuList = multiResult.skuList;
      }

      submit.price = resolveGoodsMinPrice(submit.skuList);
      baseInfoForm.value.price = submit.price;

      if (submit.goodsGalleryFiles && submit.goodsGalleryFiles.length > 0) {
        submit.goodsGalleryList = submit.goodsGalleryFiles.map((i) => i);
      }

      const scheduledUpper = submit.release === 2;
      const scheduledUpperTime = submit.scheduledUpperTime;
      delete submit.scheduledUpperTime;
      if (scheduledUpper) {
        const timeCheck = validateScheduledUpperTime(scheduledUpperTime);
        if (!timeCheck.ok) {
          Message.error(timeCheck.message);
          return;
        }
      }
      submit.release = submit.release === 1;
      submit.recommend = Boolean(submit.recommend);

      submitLoading.value = true;
      try {
        const editId = goodsId && !route.query.copyId ? goodsId : createdGoodsId;
        if (editId) {
          const res = await API_GOODS.editGoods(editId, submit);
          if (res && res.success) {
            if (scheduledUpper) {
              await scheduleUpper(editId, scheduledUpperTime);
            }
            router.go(-1);
          }
        } else {
          const res = await API_GOODS.createGoods(submit);
          if (res && res.success) {
            if (res.result) {
              createdGoodsId = res.result;
            }
            if (scheduledUpper && res.result) {
              await scheduleUpper(res.result, scheduledUpperTime);
            }
            proxy.$parent.activestep = 2;
            window.scrollTo(0, 0);
          }
        }
      } catch (err) {
        console.error("保存商品请求异常:", err);
      } finally {
        submitLoading.value = false;
      }
    } catch (e) {
      submitLoading.value = false;
      console.error("表单处理异常:", e);
    }
  });
}

onMounted(() => {
  accessToken.value = {
    accessToken: getStore("accessToken"),
  };
  GET_ShipTemplate();
  if (route.query.id || route.query.draftId) {
    GET_GoodData(route.query.id, route.query.draftId);
  } else if (route.query.copyId) {
    GET_GoodData(route.query.copyId);
  } else if (props.firstData.tempId) {
    GET_GoodData("", props.firstData.tempId);
  } else {
    const cateId = [];
    (props.firstData.category || []).forEach((cate) => {
      baseInfoForm.value.categoryName.push(cate.name);
      cateId.push(cate.id);
    });
    categoryId.value = cateId[2];
    baseInfoForm.value.categoryPath = cateId.toString();
    baseInfoForm.value.goodsType = props.firstData.goodsType;
    baseInfoForm.value.spuSn = generateSpuCode();
    singleSku.value.sn = generateSkuCode();

    GET_GoodsParams();
    getGoodsBrandList();
    GET_GoodsUnit();
    GET_ShopGoodsLabel();
  }
  nextTick(() => {
    bindPublishScroll();
    handleTabChange("specs");
  });
});
</script>
<style lang="scss" scoped>
/* 规格值内联错误提示样式 */
.sku-inline-error {
  font-size: 12px;
  line-height: 16px;
  color: #ed4014; /* 与 iview 错误色系一致 */
  margin-left: 4px;
  margin-top: 4px;
  white-space: nowrap;
}
@import "./addGoods.scss";

.goods-publish-page {
  .base-info-item {
    > div {
      padding-left: 0;
    }

    h4 {
      margin: 20px 0 16px;
      padding: 0 0 0 8px;
      border: none;
      border-left: 3px solid var(--el-color-primary);
      background: transparent;
      line-height: 16px;
      font-size: 14px;
      font-weight: 600;
      color: #252931;
    }
  }
}

.tree-bar.is-empty {
  min-height: auto !important;
}

.tree-bar :deep(.el-tree__empty-block) {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: 32px;
  height: auto;
  width: auto;
}

.tree-bar :deep(.el-tree__empty-text),
.shop-category-empty {
  position: static;
  left: auto;
  top: auto;
  transform: none;
  white-space: nowrap;
  writing-mode: horizontal-tb;
}
</style>

<style scoped>
.el-select .el-select-dropdown {
  overflow: hidden !important;
}

.editor-alert {
  text-align: left;
}

.intro-editor-field {
  width: calc(100% - 400px);
}

.promise-intro-btn {
  margin-top: 12px;
  text-align: left;
}

.footer {
  display: flex;
  justify-content: center;
}

.footer-btns {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.goods-publish-page {
  padding: 0;
  background: transparent;
  box-shadow: none;
  border-radius: 0;
  text-align: left;
  overflow: visible;
}

.goods-publish-page :deep(.base-info-item > div) {
  padding-left: 0;
}

.goods-publish-page :deep(.base-info-item h4) {
  margin: 20px 0 16px;
  padding: 0 0 0 8px;
  border: none;
  border-left: 3px solid var(--el-color-primary);
  background: transparent;
  line-height: 16px;
  font-size: 14px;
  font-weight: 600;
  color: #252931;
}

.goods-section-nav {
  position: sticky;
  top: -10px;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 56px;
  margin: -10px -10px 12px -10px;
  padding: 0 16px;
  background: #fff;
  border-radius: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.goods-section-nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 56px;
  padding: 0 18px;
  border: none;
  background: transparent;
  color: #555;
  font-size: 14px;
  cursor: pointer;
}

.goods-section-nav-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-right: 8px;
  border: 1px solid #c9cdd4;
  border-radius: 50%;
  color: #85878a;
  font-size: 12px;
  line-height: 18px;
}

.goods-section-nav-item.active {
  color: var(--el-color-primary);
  font-weight: 600;
}

.goods-section-nav-item.active .goods-section-nav-index {
  border-color: var(--el-color-primary);
  background: var(--el-color-primary);
  color: #fff;
}

.goods-section-nav-item.active::after {
  content: "";
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 0;
  height: 2px;
  background: var(--el-color-primary);
}

.goods-section-nav-item:hover {
  color: var(--el-color-primary);
}

.goods-section-nav-item:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -3px;
  border-radius: 4px;
}

.goods-section {
  scroll-margin-top: 68px;
  margin-bottom: 12px;
  padding-left: 0 !important;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.goods-section-hd {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.goods-section-index {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 24px;
  flex-shrink: 0;
}

.goods-section-hd-text h3 {
  margin: 0;
  color: #252931;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.goods-section-hd-text p {
  margin: 2px 0 0;
  color: #606266;
  font-size: 12px;
  line-height: 18px;
}

.goods-section-bd {
  padding: 20px 24px 24px;
}

.goods-section .form-item-view {
  padding-left: 0;
}

.goods-submodule {
  margin-top: 8px;
  padding-top: 20px;
  border-top: 1px dashed #eee;
}

.goods-submodule-hd {
  margin: 0 0 16px;
  padding-left: 8px;
  border-left: 3px solid var(--el-color-primary);
  color: #252931;
  font-size: 14px;
  font-weight: 600;
  line-height: 16px;
}

.goods-field {
  width: 260px;
}

/* 图文信息 - 卡片式上传样式 */
.media-form-item {
  margin-bottom: 22px;

  :deep(.el-form-item__label) {
    font-size: 14px;
    color: #303133;
    padding-top: 6px;
    font-weight: 500;
  }

  :deep(.el-form-item__content) {
    line-height: normal;
  }
}

.media-upload-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.media-list-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 0;
}

.media-draggable-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 0;

  &:empty {
    display: none !important;
  }
}

/* 虚线加号卡片 */
.media-upload-card {
  width: 98px;
  height: 98px;
  padding: 0;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background-color: #fafafa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 0.25s ease, background-color 0.25s ease, color 0.25s ease;

  &:hover {
    border-color: var(--el-color-primary, #409eff);
    background-color: #f5f9ff;

    .uploader-plus-icon {
      color: var(--el-color-primary, #409eff);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
  }

  .uploader-plus-icon {
    font-size: 32px;
    color: #606266;
    transition: color 0.25s ease;
  }

  &.is-loading {
    cursor: not-allowed;
    background-color: #f5f7fa;
  }
}

.media-uploader-action {
  display: inline-block;
  line-height: 0;
  margin: 0;
  padding: 0;

  :deep(.el-upload) {
    display: block;
    line-height: 0;
    margin: 0;
    padding: 0;
  }
}

/* 已上传卡片（图片 / 视频） */
.media-card-item {
  position: relative;
  width: 98px;
  height: 98px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fff;
  overflow: hidden;
  box-sizing: border-box;
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }

  img,
  .card-video-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .media-card-badge {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 2;
    padding: 0 6px;
    height: 18px;
    line-height: 18px;
    background: rgba(64, 158, 255, 0.9);
    color: #fff;
    font-size: 11px;
    border-bottom-right-radius: 4px;
    pointer-events: none;
  }

  .media-card-cover {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: rgba(0, 0, 0, 0.6);
    opacity: 0;
    transition: opacity 0.2s ease;

    .cover-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
      border: 0;
      background: transparent;
      color: #fff;
      cursor: pointer;
      border-radius: 3px;
      transition: transform 0.2s ease, color 0.2s ease;

      &:hover {
        transform: scale(1.2);
        color: var(--el-color-primary, #409eff);
      }

      &.is-danger:hover {
        color: #f56c6c;
      }

      &:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
    }

    .cover-icon {
      color: inherit;
      font-size: 18px;
    }
  }

  &:hover .media-card-cover,
  &:focus-within .media-card-cover {
    opacity: 1;
  }

  &.video-card-item {
    cursor: default;
  }
}

/* 下方提示文字 */
.media-uploader-tip {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 8px;
  font-size: 12px;
  color: #606266;
  line-height: 18px;

  .tip-icon {
    font-size: 13px;
    color: #606266;
    flex-shrink: 0;
  }
}

.mb-10 {
  margin-bottom: 10px;
}

.view-video {
  margin: 0 10px;
}

.refresh-icon {
  margin-left: 10px;
}

/* 单/多规格切换与单规格表格样式 */
.spec-mode-switch-bar {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  padding: 8px 16px;
  background: #f8f9fb;
  border-radius: 4px;
  border: 1px solid #ebeef5;

  .spec-checkbox-label {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }
}

.single-spec-table-wrapper {
  width: 100%;
  margin-bottom: 16px;

  :deep(.el-table) {
    font-variant-numeric: tabular-nums;
  }
}

.spec-sku-image-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.spec-sku-image-preview {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #dcdfe6;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .spec-sku-image-mask {
    position: absolute;
    inset: 0;
    padding: 0;
    border: 0;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;
    color: #fff;
    cursor: pointer;
    font-size: 16px;

    &:hover {
      color: #f56c6c;
    }

    &:focus-visible {
      opacity: 1;
      outline: 2px solid #fff;
      outline-offset: -3px;
    }
  }

  &:hover .spec-sku-image-mask,
  &:focus-within .spec-sku-image-mask {
    opacity: 1;
  }
}

.spec-sku-image-uploader {
  width: 52px;
  height: 52px;
  padding: 0;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #606266;
  background: #fafafa;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;

  &:hover {
    border-color: var(--el-color-primary, #409eff);
    color: var(--el-color-primary, #409eff);
    background: #f5f9ff;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
  }
}

.sku-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .sku-card-title {
    font-weight: 600;
    color: #303133;
  }

  .sku-card-tip {
    font-size: 12px;
    color: #909399;
  }
}

/* 多规格构建器全新样式（对齐规范布局） */
.multi-spec-container {
  width: 100%;
  margin-top: 12px;

  .spec-builder-list {
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .spec-builder-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    padding: 12px 16px;
    background: #fbfbfb;
    border: 1px solid #ebeef5;
    border-radius: 6px;
  }

  .spec-builder-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;

    .spec-star {
      color: #f56c6c;
      font-weight: bold;
      font-size: 14px;
    }

    .spec-name-input {
      width: 140px;
    }

    .spec-del-link {
      font-size: 13px;
      padding: 0 4px;
    }

    .spec-del-disabled {
      font-size: 13px;
      color: #c0c4cc;
      cursor: not-allowed;
      padding: 0 4px;
    }
  }

  .spec-builder-right {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    flex: 1;

    .spec-val-tag-wrap {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .spec-val-tag {
      font-size: 13px;
      height: 32px;
      line-height: 30px;
      border-radius: 4px;
    }

    .spec-val-img-box {
      width: 32px;
      height: 32px;

      .spec-val-img-preview {
        position: relative;
        width: 32px;
        height: 32px;
        border-radius: 4px;
        overflow: hidden;
        border: 1px solid #dcdfe6;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .spec-val-img-mask {
          position: absolute;
          inset: 0;
          padding: 0;
          border: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          opacity: 0;
          cursor: pointer;
          font-size: 14px;
          transition: opacity 0.2s;

          &:hover {
            color: #f56c6c;
          }

          &:focus-visible {
            opacity: 1;
            outline: 2px solid #fff;
            outline-offset: -2px;
          }
        }

        &:hover .spec-val-img-mask,
        &:focus-within .spec-val-img-mask {
          opacity: 1;
        }
      }

      .spec-val-img-uploader {
        width: 32px;
        height: 32px;
        padding: 0;
        border: 1px dashed #c0c4cc;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #606266;
        font-size: 14px;
        background: #fff;
        transition: border-color 0.2s, color 0.2s;

        &:hover {
          border-color: var(--el-color-primary, #409eff);
          color: var(--el-color-primary, #409eff);
        }

        &:focus-visible {
          outline: 2px solid var(--el-color-primary, #409eff);
          outline-offset: 2px;
        }
      }
    }

    .spec-val-input-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;

      .spec-val-input {
        width: 140px;
      }

      .spec-val-add-btn {
        height: 32px;
      }
    }

    .spec-image-checkbox {
      margin-left: 8px;
    }
  }

  .spec-add-btn-row {
    display: flex;
    align-items: center;

    .add-spec-item-btn {
      border-style: dashed;
      color: var(--el-color-primary, #409eff);
      border-color: var(--el-color-primary, #409eff);
      background: #fdfdfd;

      &:hover {
        background: #ecf5ff;
      }
    }
  }

  .multi-spec-table-section {
    margin-top: 16px;

    :deep(.el-table) {
      font-variant-numeric: tabular-nums;
    }

    .spec-detail-hd {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;

      .spec-detail-title {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
      }

      .spec-batch-fill-bar {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        background: #f8f9fa;
        padding: 6px 12px;
        border-radius: 6px;
        border: 1px solid #ebeef5;

        .batch-title {
          font-size: 13px;
          font-weight: 500;
          color: #606266;
          white-space: nowrap;
        }

        .batch-fill-input {
          width: 140px;

          :deep(.el-input__inner) {
            text-align: left;
          }

          :deep(.el-input-group__append) {
            padding: 0 10px;
            background-color: #f5f7fa;
            color: #606266;
            font-size: 12px;
          }
        }

        .batch-apply-btn {
          margin-left: 4px;
        }
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .media-upload-card,
  .media-upload-card .uploader-plus-icon,
  .media-card-item .media-card-cover,
  .media-card-item .media-card-cover .cover-icon-btn,
  .spec-sku-image-preview .spec-sku-image-mask,
  .spec-sku-image-uploader,
  .multi-spec-container .spec-builder-right .spec-val-img-box .spec-val-img-preview .spec-val-img-mask,
  .multi-spec-container .spec-builder-right .spec-val-img-box .spec-val-img-uploader {
    transition: none;
  }
}
</style>
