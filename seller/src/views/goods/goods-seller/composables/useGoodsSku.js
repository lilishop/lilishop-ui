/**
 * 商家端商品发布页（goodsOperationSec）单/多规格管理、SKU 表格渲染与批量设置 Composable。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
import { nextTick, ref } from "vue";
import { ElMessageBox } from "element-plus";
import cloneObj from "@/utils/index";
import { Message } from "@/utils/message";
import {
  IGNORE_SKU_COLUMNS,
  buildSkuTableColumns,
  buildSkuTableRows,
  getWeightedCharLength,
  parseDetailSkuList,
  truncateWeightedChars,
  validateBatchFillValues,
  validateSkuCellValue,
} from "../helpers/goodsSkuHelper.mjs";
import { resolveSubmitQuantity as resolveSkuSubmitQuantity } from "../helpers/goodsFormHelper.mjs";

export function useGoodsSku({
  baseInfoForm,
  isECouponGoods,
  isAppointmentGoods,
  hideSkuQuantity,
  needsLogistics,
  forceUpdate,
}) {
  const openImage = ref(false);
  const needToloadSku = ref(false);
  const newSkuValues = ref([]);
  const selectedSku = ref({});
  const skuTableColumn = ref([]);
  const skuTableData = ref([]);
  const skuTableDataCopy = ref([]);
  const skuInfoCopy = ref([]);
  const skuData = ref([]);
  const skuVals = ref([]);
  const skuVal = ref([]);
  const open_panel = ref(["1", "2"]);
  const isMultiSpec = ref(false);
  const singleSku = ref({
    id: "",
    sn: "",
    price: "",
    cost: 1,
    quantity: "",
    weight: "",
    images: [],
  });
  const skuInfo = ref([]);
  const validatatxt = ref("请输入0~99999999之间的数字值");
  const validateError = ref([]);
  const currentSkuVal = ref("");
  const containsSameSkuItem = ref(false);
  const containsSameSkuValue = ref(false);
  const containsSameSkuNewValue = ref(false);
  const lastEditSkuValue = ref("");
  const batchFillPrice = ref("");
  const batchFillQuantity = ref("");
  const batchFillWeight = ref("");

  let currentSkuItem = "";

  /** E_COUPON / APPOINTMENT 提交固定传 0，预约品库存走 slot_capacity */
  function resolveSubmitQuantity(sku) {
    return resolveSkuSubmitQuantity(sku, {
      isECouponGoods: isECouponGoods.value,
      isAppointmentGoods: isAppointmentGoods.value,
    });
  }

  function defaultSkuQuantity() {
    return isECouponGoods.value || isAppointmentGoods.value ? 0 : "";
  }

  function assignSkuTableIndex() {
    skuTableData.value.forEach((row, index) => {
      row._index = index;
    });
  }

  /** 渲染 SKU 表格列定义与组合数据 */
  function renderTableData(skus) {
    skuTableColumn.value = buildSkuTableColumns({
      skuInfo: skuInfo.value,
      needsLogistics: needsLogistics.value,
      isAppointmentGoods: isAppointmentGoods.value,
      isECouponGoods: isECouponGoods.value,
    });

    skuTableData.value = buildSkuTableRows({
      skuInfo: skuInfo.value,
      existingSkus: skus,
      galleryFiles: baseInfoForm.value.goodsGalleryFiles,
      hideSkuQuantity: hideSkuQuantity.value,
      defaultQuantity: defaultSkuQuantity(),
      inheritFallback: true,
      singleSku: singleSku.value,
    });
    assignSkuTableIndex();
  }

  function handleLoadingSkuData() {
    needToloadSku.value = false;
    renderTableData(skuTableData.value);
  }

  function changeSkuOpenImage() {
    skuTableData.value.forEach((item) => {
      item.images = [];
    });
    if (skuInfo.value.length > 0 && skuInfo.value[0].spec_values.length > 0) {
      skuInfo.value[0].spec_values.forEach((item) => {
        item.images = [];
      });
    }
  }

  /** 根据后端商品详情 skuList 回显单/多规格 */
  function renderGoodsDetailSku(skuList) {
    const parsed = parseDetailSkuList(skuList, { ignoreColumns: IGNORE_SKU_COLUMNS });
    openImage.value = parsed.openImage;
    if (parsed.isMultiSpec) {
      isMultiSpec.value = true;
      skuInfo.value = parsed.skuInfo;
      skuTableData.value = parsed.skuTableData;
      renderTableData(parsed.skuTableData);
    } else {
      isMultiSpec.value = false;
      skuInfo.value = [];
      skuTableData.value = [];
      skuTableColumn.value = [];
      if (parsed.singleSku) {
        singleSku.value = parsed.singleSku;
      }
    }
  }

  /** 批量填充多规格价格、库存、重量 */
  function handleBatchApply() {
    if (skuTableData.value.length === 0 || skuTableData.value[0]._isPlaceholder) return;
    const result = validateBatchFillValues({
      price: batchFillPrice.value,
      quantity: batchFillQuantity.value,
      weight: batchFillWeight.value,
    });
    if (!result.ok) {
      Message.warning(result.message);
      return;
    }
    const { price: p, quantity: q, weight: w } = result.values;
    skuTableData.value.forEach((row) => {
      if (p !== "") row.price = p;
      if (q !== "") row.quantity = q;
      if (w !== "") row.weight = w;
    });
    Message.success("批量设置成功");
  }

  /** 切换单/多规格模式 */
  function handleMultiSpecChange(val) {
    if (val) {
      if (!skuInfo.value || skuInfo.value.length === 0) {
        skuInfo.value = [{ name: "规格1", spec_values: [] }];
        newSkuValues.value = [""];
      }
      renderTableData(skuTableData.value);
      return;
    }
    const hasSpecData =
      (skuInfo.value && skuInfo.value.some((i) => i.spec_values && i.spec_values.length > 0)) ||
      (skuTableData.value && skuTableData.value.length > 0 && !skuTableData.value[0]._isPlaceholder);
    if (hasSpecData) {
      ElMessageBox.confirm("切换为单规格将清空当前已配置的多规格属性，是否继续？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          isMultiSpec.value = false;
          if (skuTableData.value && skuTableData.value[0]) {
            if (skuTableData.value[0].price !== undefined && skuTableData.value[0].price !== "") {
              singleSku.value.price = skuTableData.value[0].price;
            }
            if (skuTableData.value[0].quantity !== undefined && skuTableData.value[0].quantity !== "") {
              singleSku.value.quantity = skuTableData.value[0].quantity;
            }
            if (skuTableData.value[0].weight !== undefined && skuTableData.value[0].weight !== "") {
              singleSku.value.weight = skuTableData.value[0].weight;
            }
          }
          skuInfo.value = [];
          skuTableData.value = [];
          skuTableColumn.value = [];
        })
        .catch(() => {
          isMultiSpec.value = true;
        });
    } else {
      isMultiSpec.value = false;
      skuInfo.value = [];
      skuTableData.value = [];
      skuTableColumn.value = [];
    }
  }

  /** 添加规格项 */
  function addSkuItem() {
    if (skuInfo.value.length >= 5) {
      Message.warning("规格项不能大于5个！");
      return;
    }
    if (skuInfo.value.find((i) => !i.name || i.name.trim() === "")) {
      Message.warning("规格项名称不能为空！");
      return;
    }
    let nextNum = skuInfo.value.length + 1;
    while (skuInfo.value.some((i) => i.name === `规格${nextNum}`)) {
      nextNum++;
    }
    skuInfo.value.push({ name: `规格${nextNum}`, spec_values: [] });
    newSkuValues.value[skuInfo.value.length - 1] = "";
    renderTableData(skuTableData.value);
  }

  /** 删除规格项 */
  function handleRemoveSpecItem($index) {
    if (skuInfo.value.length <= 1) {
      Message.warning("至少保留一个规格项！");
      return;
    }
    skuInfo.value.splice($index, 1);
    newSkuValues.value.splice($index, 1);
    renderTableData(skuTableData.value);
  }

  /** 编辑规格项名称失焦检查 */
  function handleSpecNameChange(item, $index) {
    const trimmed = (item.name || "").trim();
    if (!trimmed) {
      item.name = `规格${$index + 1}`;
    }
    const hasDup = skuInfo.value.filter((i, idx) => idx !== $index && i.name === item.name).length > 0;
    if (hasDup) {
      Message.warning("已存在相同规格项名称！");
      return;
    }
    item.spec_values.forEach((v) => {
      v.name = item.name;
    });
    renderTableData(skuTableData.value);
  }

  /** 添加当前规格项的规格值 */
  function handleAddSpecValue($index, item) {
    const val = (newSkuValues.value[$index] || "").trim();
    if (!val) {
      Message.warning("请输入规格值");
      return;
    }
    if (item.spec_values.some((i) => i.value === val)) {
      Message.warning("已存在相同规格值！");
      return;
    }
    if (item.spec_values.length >= 10) {
      Message.warning("规格值不能大于10个！");
      return;
    }
    item.spec_values.push({ name: item.name, value: val, images: [] });
    newSkuValues.value[$index] = "";
    renderTableData(skuTableData.value);
  }

  /** 移除当前规格值 */
  function handleRemoveSpecValue(item, vIndex) {
    item.spec_values.splice(vIndex, 1);
    renderTableData(skuTableData.value);
  }

  function changeSkuItem(val) {
    currentSkuItem = val;
  }

  /** 编辑规格名 */
  function editSkuItem(val, index) {
    if (skuTableData.value.find((i) => i[val])) {
      Message.error("已存在相同规格项！");
      containsSameSkuItem.value = true;
      return;
    }
    containsSameSkuItem.value = false;
    if (getWeightedCharLength(val) > 20) {
      Message.error("规格值最多十个字符长度！");
      skuInfo.value[index].name = truncateWeightedChars(val, 10);
      forceUpdate?.();
    }
    skuTableData.value = skuTableData.value.map((e) => {
      e[val] = e[currentSkuItem];
      delete e[currentSkuItem];
      return e;
    });

    skuInfo.value[index].name = val;
    skuInfo.value[index].spec_values.forEach((e) => {
      e.name = val;
    });
    currentSkuItem = val;
    renderTableData(skuTableData.value);
  }

  /** 编辑规格值 */
  function skuValueChange(val, index, item) {
    if (val.value === "") {
      return;
    }
    if (skuTableData.value.find((i) => i[val.name] === val.value)) {
      Message.error("已存在相同规格值！");
      skuInfo.value = cloneObj(skuInfoCopy.value);
      skuTableData.value = cloneObj(skuTableDataCopy.value);
      return;
    }

    containsSameSkuValue.value = false;
    if (getWeightedCharLength(val.value) > 20) {
      Message.error("规格值最多十个字符长度！");
      item.spec_values[index].value = truncateWeightedChars(val.value, 10);
      forceUpdate?.();
    }
    lastEditSkuValue.value = val.value;
    const curVal = currentSkuVal.value;
    skuTableData.value = skuTableData.value.map((e) => {
      if (e[val.name] === curVal) {
        e[val.name] = val.value;
      }
      return e;
    });
    currentSkuVal.value = val.value;
    skuTableDataCopy.value = cloneObj(skuTableData.value);
    skuInfoCopy.value = cloneObj(skuInfo.value);
    renderTableData(skuTableData.value);
  }

  /** 获取焦点时同步当前规格值候选 */
  function changeSkuVals(val, name) {
    currentSkuVal.value = val.value;
    if (name) {
      skuData.value.forEach((e, index) => {
        if (e === name && skuVal.value.length !== skuVals.value[index].length) {
          skuVal.value = skuVals.value[index];
        }
      });
    }
  }

  function checkSkuVal(val, groupIndex, spec) {
    if (val.value === "") {
      val._error = "规格值不能为空！";
      if (spec && spec.name && skuInfo.value[groupIndex]) {
        skuTableData.value = skuTableData.value.filter(
          (item) => item[spec.name] !== val.value && item[spec.name] !== "",
        );
        renderTableData(skuTableData.value);
      }
    } else if (val._error) {
      delete val._error;
      if (skuInfo.value[groupIndex]) {
        skuInfo.value[groupIndex].spec_values = skuInfo.value[groupIndex].spec_values.filter(
          (i) => i.value !== "",
        );
      }
    }

    if (!skuTableData.value.find((i) => i[val.name] === val.value)) {
      skuTableDataCopy.value = cloneObj(skuTableData.value);
      skuInfoCopy.value = cloneObj(skuInfo.value);
    }
  }

  /** 移除当前规格项并同步缩减表格行 */
  function handleCloseSkuItem($index, item) {
    if ($index === 0 && skuInfo.value.length === 1) {
      skuInfo.value = [];
      skuTableData.value = [];
    } else {
      let itemIndex = 0;
      skuInfo.value.forEach((i, _index) => {
        if (i.name === item.name) {
          itemIndex = _index;
        }
      });
      if (itemIndex === skuInfo.value.length - 1) {
        const filterSkuInfo = skuInfo.value.filter((i) => i.name !== item.name);
        let index = 1;
        let totalLength = 1;
        filterSkuInfo.forEach((info) => {
          totalLength *= info.spec_values.length;
        });
        item.spec_values.splice(0, 1);
        for (let i = 0; i < totalLength; i++) {
          skuTableData.value.splice(index, item.spec_values.length);
          index++;
        }
      } else {
        let currentNum = skuInfo.value[skuInfo.value.length - 1].spec_values.length;
        for (let i = skuInfo.value.length - 2; i > itemIndex; i--) {
          currentNum *= skuInfo.value[i].spec_values.length;
        }
        let beginIndex = currentNum + 1;
        const filterSkuInfo = skuInfo.value.filter((i) => i.name !== item.name);
        let totalLength = 1;
        filterSkuInfo.forEach((info) => {
          totalLength *= info.spec_values.length;
        });
        for (let i = 0; i < totalLength; i++) {
          skuTableData.value.splice(beginIndex, currentNum * (item.spec_values.length - 1));
          beginIndex += currentNum;
        }
      }
      skuInfo.value.splice($index, 1);
      skuTableData.value = skuTableData.value.map((e) => {
        delete e[item.name];
        return e;
      });
    }
    renderTableData(skuTableData.value);
  }

  function validateEmpty(params) {
    let flag = true;
    params.forEach((item) => {
      for (const key in item) {
        if (item[key] !== "0" && !item.value) {
          Message.error("请必填规格项");
          flag = false;
          return false;
        }
      }
    });
    return flag;
  }

  /** 添加当前规格项的规格值（兼容旧交互入口） */
  function addSpec($index, item) {
    if (!newSkuValues.value[$index]) {
      Message.error("请输入规格值");
      return;
    }
    if (containsSameSkuItem.value) {
      Message.error("存在重复规格项！");
      return;
    }
    if (item.spec_values.find((i) => i.value === newSkuValues.value[$index])) {
      newSkuValues.value[$index] = "";
      skuInfo.value = cloneObj(skuInfoCopy.value);
      skuTableData.value = cloneObj(skuTableDataCopy.value);
      Message.error("存在重复规格值！");
      containsSameSkuNewValue.value = true;
      return;
    }
    if (validateEmpty(item.spec_values)) {
      if (item.spec_values.length >= 10) {
        Message.error("规格值不能大于10个！");
        return;
      }
      const itemValue = {
        name: item.name,
        value: newSkuValues.value[$index],
        images: openImage.value ? [] : baseInfoForm.value.goodsGalleryFiles,
      };
      item.spec_values.push(itemValue);

      skuTableData.value = buildSkuTableRows({
        skuInfo: skuInfo.value,
        existingSkus: skuTableData.value,
        galleryFiles: baseInfoForm.value.goodsGalleryFiles,
        hideSkuQuantity: hideSkuQuantity.value,
        defaultQuantity: defaultSkuQuantity(),
        inheritFallback: false,
      });
      baseInfoForm.value.regeneratorSkuFlag = true;
      newSkuValues.value[$index] = "";
      skuTableDataCopy.value = cloneObj(skuTableData.value);
      skuInfoCopy.value = cloneObj(skuInfo.value);
    }
  }

  /** 移除当前规格值（兼容旧交互入口） */
  function handleCloseSkuValue(item, index, spec) {
    if (spec.spec_values.length <= 1) {
      Message.error("至少保留一个规格值！");
      return;
    }
    skuInfo.value.forEach((i) => {
      if (i.name === spec.name) {
        i.spec_values.splice(index, 1);
      }
    });
    skuTableData.value = buildSkuTableRows({
      skuInfo: skuInfo.value,
      existingSkus: skuTableData.value,
      galleryFiles: baseInfoForm.value.goodsGalleryFiles,
      hideSkuQuantity: hideSkuQuantity.value,
      defaultQuantity: defaultSkuQuantity(),
      inheritFallback: false,
    });
    baseInfoForm.value.regeneratorSkuFlag = true;
  }

  /** SKU 表格单元格变更与校验 */
  function updateSkuTable(row, item, rowIndex) {
    let index = rowIndex;
    if (index === undefined || index === null) {
      index = row._index;
    }
    if (index === undefined || index === null) {
      index = skuTableData.value.indexOf(row);
    }
    if (index < 0 || !skuTableData.value[index]) {
      return;
    }
    row._index = index;
    baseInfoForm.value.regeneratorSkuFlag = true;
    const cellValidation = validateSkuCellValue(item, row[item]);
    if (!cellValidation.ok) {
      validateError.value.push([index, item]);
      validatatxt.value = cellValidation.message;
      return;
    }
    nextTick(() => {
      if (skuTableData.value[index]) {
        skuTableData.value[index][item] = row[item];
      }
    });
  }

  return {
    openImage,
    needToloadSku,
    newSkuValues,
    selectedSku,
    skuTableColumn,
    skuTableData,
    skuTableDataCopy,
    skuInfoCopy,
    skuData,
    skuVals,
    skuVal,
    open_panel,
    isMultiSpec,
    singleSku,
    skuInfo,
    validatatxt,
    validateError,
    currentSkuVal,
    containsSameSkuItem,
    containsSameSkuValue,
    containsSameSkuNewValue,
    lastEditSkuValue,
    batchFillPrice,
    batchFillQuantity,
    batchFillWeight,
    resolveSubmitQuantity,
    defaultSkuQuantity,
    handleLoadingSkuData,
    changeSkuOpenImage,
    assignSkuTableIndex,
    renderGoodsDetailSku,
    handleBatchApply,
    handleMultiSpecChange,
    addSkuItem,
    handleRemoveSpecItem,
    handleSpecNameChange,
    handleAddSpecValue,
    handleRemoveSpecValue,
    changeSkuItem,
    editSkuItem,
    skuValueChange,
    changeSkuVals,
    checkSkuVal,
    handleCloseSkuItem,
    validateEmpty,
    addSpec,
    handleCloseSkuValue,
    renderTableData,
    updateSkuTable,
  };
}
