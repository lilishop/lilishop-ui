/**
 * 商家端商品发布页（goodsOperationSec）SKU 规格矩阵、编号生成与单元格校验纯函数模块。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

/** 解析详情规格时需要忽略的系统固定列 */
export const IGNORE_SKU_COLUMNS = [
  "_index",
  "_rowKey",
  "sn",
  "price",
  "weight",
  "quantity",
  "specId",
  "specValueId",
];

/**
 * 格式化时间戳为 yyyyMMddHHmmss。
 *
 * @param {Date} date 日期对象
 * @returns {string} 14 位时间戳字符串
 */
function formatCodeTimestamp(date) {
  const pad2 = (n) => String(n).padStart(2, "0");
  return (
    `${date.getFullYear()}` +
    `${pad2(date.getMonth() + 1)}` +
    `${pad2(date.getDate())}` +
    `${pad2(date.getHours())}` +
    `${pad2(date.getMinutes())}` +
    `${pad2(date.getSeconds())}`
  );
}

/**
 * 生成 SPU 编码：P + yyyyMMddHHmmss + 2 位随机数（与后端 GoodsCodeGenerator 规则一致）。
 *
 * @param {Date} [now=new Date()] 当前时间
 * @param {Function} [random=Math.random] 随机数函数
 * @returns {string} SPU 编码
 */
export function generateSpuCode(now = new Date(), random = Math.random) {
  const suffix = String(Math.floor(random() * 100)).padStart(2, "0");
  return `P${formatCodeTimestamp(now)}${suffix}`;
}

/**
 * 生成 SKU 编码：S + yyyyMMddHHmmss + 4 位随机数（与后端 GoodsCodeGenerator 规则一致）。
 *
 * @param {Date} [now=new Date()] 当前时间
 * @param {Function} [random=Math.random] 随机数函数
 * @returns {string} SKU 编码
 */
export function generateSkuCode(now = new Date(), random = Math.random) {
  const suffix = String(Math.floor(random() * 10000)).padStart(4, "0");
  return `S${formatCodeTimestamp(now)}${suffix}`;
}

/**
 * 计算按中英文加权后的字符长度（中文按 2 计，其余字符按 1 计）。
 *
 * @param {string} value 待计算字符串
 * @returns {number} 加权字符长度
 */
export function getWeightedCharLength(value) {
  const text = String(value ?? "");
  let len = 0;
  for (let i = 0; i < text.length; i++) {
    len += /[\u4e00-\u9fa5]/.test(text[i]) ? 2 : 1;
  }
  return len;
}

/**
 * 按加权字符长度截断字符串（至少保留首个字符）。
 *
 * @param {string} defaultStr 原始字符串
 * @param {number} defaultNum 最大加权长度
 * @returns {string} 截断后的字符串
 */
export function truncateWeightedChars(defaultStr, defaultNum) {
  const str = String(defaultStr ?? "");
  const num = Number(defaultNum) || 0;
  if (!str || !num) {
    return str;
  }
  let res = "";
  let length = 0;
  for (let i = 0; i < str.length; i++) {
    res += str[i];
    length += /[\u4e00-\u9fa5]/.test(str[i]) ? 2 : 1;
    if (length >= num || i === str.length - 1) {
      break;
    }
  }
  return res;
}

/**
 * 生成所有有效规格项的笛卡尔积组合。
 *
 * @param {Array} skuInfo 规格项定义数组
 * @param {Array} [fallbackGalleryFiles=[]] 商品主图兜底数组
 * @returns {Array} 规格组合数组
 */
export function generateSkuCombinations(skuInfo, fallbackGalleryFiles = []) {
  if (!Array.isArray(skuInfo) || skuInfo.length === 0) {
    return [];
  }

  const gallery = Array.isArray(fallbackGalleryFiles) ? fallbackGalleryFiles : [];
  const specValues = skuInfo.map((item) =>
    (item.spec_values || [])
      .filter((val) => val.value !== "")
      .map((val) => ({
        name: item.name,
        value: val.value,
        images: val.images || gallery,
      })),
  );

  if (specValues.some((values) => values.length === 0)) {
    return [];
  }

  const firstSpecName = skuInfo[0].name;
  const combine = (index, current) => {
    if (index === specValues.length) {
      const combination = { images: gallery };
      current.forEach((spec) => {
        combination[spec.name] = spec.value;
        if (spec.name === firstSpecName) {
          combination.images = spec.images;
        }
      });
      return [combination];
    }

    const results = [];
    for (const value of specValues[index]) {
      results.push(...combine(index + 1, [...current, value]));
    }
    return results;
  };

  return combine(0, []);
}

/**
 * 构造多规格 SKU 表格动态列配置。
 *
 * @param {object} options 配置项
 * @param {Array} options.skuInfo 规格项数组
 * @param {boolean} options.needsLogistics 是否需要物流重量列
 * @param {boolean} options.isAppointmentGoods 是否为预约服务商品
 * @param {boolean} options.isECouponGoods 是否为电子卡券商品
 * @returns {Array} 表格列定义数组
 */
export function buildSkuTableColumns({
  skuInfo = [],
  needsLogistics = false,
  isAppointmentGoods = false,
  isECouponGoods = false,
}) {
  const columns = skuInfo.map((sku) => ({
    title: sku.name,
    key: sku.name,
  }));

  columns.push({ title: "价格", slot: "price" });

  if (needsLogistics) {
    columns.push({ title: "重量", slot: "weight" });
  }
  if (isAppointmentGoods) {
    columns.push({ title: "可预约数量", slot: "appointmentCapacity", minWidth: 160 });
  } else if (!isECouponGoods) {
    columns.push({ title: "库存", slot: "quantity" });
  }
  columns.push({ title: "SKU编码", slot: "sn" });

  return columns;
}

/**
 * 合并新规格组合与已有 SKU 行数据，用于规格增删时保留历史填写字段。
 *
 * @param {object} options 配置项
 * @param {Array} options.skuInfo 规格项数组
 * @param {Array} [options.existingSkus=[]] 原有 SKU 行数据
 * @param {Array} [options.galleryFiles=[]] 商品主图列表
 * @param {boolean} [options.hideSkuQuantity=false] 是否隐藏库存列（卡密/预约品）
 * @param {string|number} [options.defaultQuantity=""] 新组合默认库存
 * @param {boolean} [options.inheritFallback=false] 新组合是否继承首行/单规格价格、重量、库存并自动生成编码
 * @param {object} [options.singleSku={}] 单规格兜底对象
 * @param {Function} [options.generateCode=generateSkuCode] SKU 编码生成函数
 * @returns {Array} 合并后的 SKU 表格行数组
 */
export function buildSkuTableRows({
  skuInfo = [],
  existingSkus = [],
  galleryFiles = [],
  hideSkuQuantity = false,
  defaultQuantity = "",
  inheritFallback = true,
  singleSku = {},
  generateCode = generateSkuCode,
}) {
  if (!Array.isArray(skuInfo) || skuInfo.length === 0) {
    return [];
  }

  const newCombinations = generateSkuCombinations(skuInfo, galleryFiles);
  const prevRow = (Array.isArray(existingSkus) && existingSkus[0]) || {};
  const fallbackPrice = prevRow.price || singleSku.price || "";
  const fallbackWeight = prevRow.weight || singleSku.weight || "";
  const fallbackQuantity =
    prevRow.quantity !== undefined && prevRow.quantity !== ""
      ? prevRow.quantity
      : singleSku.quantity !== undefined && singleSku.quantity !== ""
        ? singleSku.quantity
        : defaultQuantity;

  if (newCombinations.length === 0) {
    if (!inheritFallback) {
      return [];
    }
    const placeholderRow = {
      _isPlaceholder: true,
      _index: 0,
      id: "",
      sn: "",
      price: fallbackPrice,
      weight: fallbackWeight,
      quantity: fallbackQuantity,
      cost: prevRow.cost || singleSku.cost || "",
      images: galleryFiles || [],
    };
    skuInfo.forEach((info) => {
      placeholderRow[info.name] = "-";
    });
    return [placeholderRow];
  }

  return newCombinations.map((combination, rowIndex) => {
    const existingCombination =
      Array.isArray(existingSkus) &&
      existingSkus.find((item) => {
        if (!item || item._isPlaceholder) return false;
        return skuInfo.every((info) => item[info.name] === combination[info.name]);
      });

    if (existingCombination) {
      return {
        ...combination,
        _index: rowIndex,
        id: existingCombination.id || "",
        sn: existingCombination.sn || generateCode(),
        quantity: hideSkuQuantity
          ? (existingCombination.quantity ?? 0)
          : (existingCombination.quantity || ""),
        cost: existingCombination.cost || "",
        price: existingCombination.price || "",
        weight: existingCombination.weight || "",
      };
    }

    if (inheritFallback) {
      return {
        ...combination,
        _index: rowIndex,
        id: "",
        sn: generateCode(),
        quantity: fallbackQuantity,
        cost: "",
        price: fallbackPrice,
        weight: fallbackWeight,
      };
    }

    return {
      ...combination,
      _index: rowIndex,
      quantity: defaultQuantity,
    };
  });
}

/**
 * 将后端返回的商品详情 skuList 解析为多规格或单规格展示状态。
 *
 * @param {Array} skuList 后端详情 skuList
 * @param {object} [options] 可选项
 * @param {Array<string>} [options.ignoreColumns=IGNORE_SKU_COLUMNS] 忽略的固定列名
 * @param {Function} [options.generateCode=generateSkuCode] SKU 编码兜底生成器
 * @returns {object} 解析结果（含 isMultiSpec、openImage、skuInfo、skuTableData、singleSku）
 */
export function parseDetailSkuList(
  skuList,
  { ignoreColumns = IGNORE_SKU_COLUMNS, generateCode = generateSkuCode } = {},
) {
  const list = Array.isArray(skuList) ? skuList : [];
  const skus = [];
  let skusInfo = [];
  let openImage = false;

  list.forEach((e) => {
    const sku = {
      id: e.id,
      sn: e.sn,
      price: e.price,
      quantity: e.quantity,
      weight: e.weight,
    };
    openImage = Boolean(e.goodsGalleryList && e.goodsGalleryList.length >= 1);

    (e.specList || []).forEach((u) => {
      if (u.specName === "images") {
        sku.images = u.specImage;
        return;
      }
      sku[u.specName] = u.specValue;
      if (!skusInfo.some((s) => s.name === u.specName) && !ignoreColumns.includes(u.specName)) {
        skusInfo.push({
          name: u.specName,
          spec_id: u.specNameId,
          spec_values: [
            {
              id: u.specValueId,
              name: u.specName,
              value: u.specValue || "",
              images: e.goodsGalleryList || [],
            },
          ],
        });
      } else {
        skusInfo = skusInfo.map((sk) => {
          if (!sk.spec_values.some((s) => s.value === u.specValue) && sk.name === u.specName) {
            sk.spec_values.push({
              id: u.specValueId,
              name: u.specName,
              value: u.specValue || "",
              images: e.goodsGalleryList || [],
            });
          }
          if (!sk.spec_id && u.specName === "specId") {
            sk.spec_id = u.specValue;
          }
          return sk;
        });
      }
    });
    skus.push(sku);
  });

  if (skusInfo.length > 0) {
    return {
      isMultiSpec: true,
      openImage,
      skuInfo: skusInfo,
      skuTableData: skus,
      singleSku: null,
    };
  }

  let singleSku = null;
  if (list.length > 0) {
    const first = list[0];
    singleSku = {
      id: first.id || "",
      sn: first.sn || generateCode(),
      price: first.price !== undefined && first.price !== null ? first.price : "",
      cost: first.cost !== undefined && first.cost !== null ? first.cost : 1,
      quantity: first.quantity !== undefined && first.quantity !== null ? first.quantity : "",
      weight: first.weight !== undefined && first.weight !== null ? first.weight : "",
      images: first.goodsGalleryList && first.goodsGalleryList.length > 0 ? first.goodsGalleryList : [],
    };
  }

  return {
    isMultiSpec: false,
    openImage,
    skuInfo: [],
    skuTableData: [],
    singleSku,
  };
}

/**
 * 校验批量填充的价格、库存、重量输入值。
 *
 * @param {object} input 批量输入
 * @param {string|number} [input.price=""] 批量价格
 * @param {string|number} [input.quantity=""] 批量库存
 * @param {string|number} [input.weight=""] 批量重量
 * @returns {{ ok: boolean, message?: string, values?: { price: string, quantity: string, weight: string } }} 校验结果
 */
export function validateBatchFillValues({ price = "", quantity = "", weight = "" } = {}) {
  const p = (price || "").toString().trim();
  const q = (quantity || "").toString().trim();
  const w = (weight || "").toString().trim();

  if (p === "" && q === "" && w === "") {
    return { ok: false, message: "请至少输入一项批量设置的数值" };
  }
  if (p !== "" && (Number.isNaN(Number(p)) || Number(p) < 0)) {
    return { ok: false, message: "批量价格请输入正确的非负数字" };
  }
  if (w !== "" && (Number.isNaN(Number(w)) || Number(w) < 0)) {
    return { ok: false, message: "批量重量请输入正确的非负数字" };
  }
  if (q !== "" && (!/^\d+$/.test(q) || Number(q) < 0)) {
    return { ok: false, message: "批量库存请输入正确的整数" };
  }
  return { ok: true, values: { price: p, quantity: q, weight: w } };
}

/**
 * 校验 SKU 表格单个单元格输入（重量支持非负小数，库存仅允许非负整数）。
 *
 * @param {string} field 字段名（weight / quantity / 其他）
 * @param {string|number} value 单元格值
 * @returns {{ ok: boolean, message?: string }} 校验结果
 */
export function validateSkuCellValue(field, value) {
  if (field === "weight") {
    if (
      !/^[+]{0,1}(\d+)$|^[+]{0,1}(\d+\.\d+)$/.test(value) ||
      Number.parseInt(value, 10) < 0 ||
      Number.parseInt(value, 10) > 99999999
    ) {
      return { ok: false, message: "请输入0~99999999之间的数字值" };
    }
  } else if (field === "quantity") {
    if (
      !/^[0-9]\d*$/.test(value) ||
      Number.parseInt(value, 10) < 0 ||
      Number.parseInt(value, 10) > 99999999
    ) {
      return { ok: false, message: "请输入0~99999999之间的整数" };
    }
  }
  return { ok: true };
}
