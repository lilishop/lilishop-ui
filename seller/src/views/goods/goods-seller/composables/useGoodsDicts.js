/**
 * 商家端商品发布页（goodsOperationSec）基础字典（品牌、单位、运费模板、店内分类、分类参数）管理 Composable。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
import { nextTick, ref } from "vue";
import * as API_GOODS from "@/api/goods";
import * as API_Shop from "@/api/shops";
import { Message } from "@/utils/message";
import { normalizeGoodsParams } from "../helpers/goodsFormHelper.mjs";

const UNIT_QUERY_PARAMS = {
  pageNumber: 1,
  pageSize: 1000,
};

export function useGoodsDicts({ baseInfoForm, categoryId, baseInfoFormRef, tree }) {
  const total = ref(0);
  const goodsParams = ref([]);
  const params_panel = ref([]);
  const brandList = ref([]);
  const shopCategory = ref([]);
  const goodsUnitList = ref([]);
  const logisticsTemplate = ref([]);

  /** 查询商品品牌列表 */
  function getGoodsBrandList(type) {
    API_GOODS.getCategoryBrandListDataSeller(categoryId.value)
      .then((response) => {
        brandList.value = response;
        if (type === "localRefresh") {
          Message.success("刷新成功");
        }
      })
      .catch(() => {
        if (type === "localRefresh") {
          Message.error("刷新失败，请重试");
        }
      });
  }

  /** 获取商品计量单位 */
  function GET_GoodsUnit(type) {
    API_GOODS.getGoodsUnitList(UNIT_QUERY_PARAMS).then((res) => {
      if (res.success) {
        goodsUnitList.value.push(...res.result.records.map((i) => i.name));
        total.value = res.result.total;
      }
      if (type === "localRefresh" && res.success) {
        Message.success("刷新成功");
      } else if (type === "localRefresh") {
        Message.error("刷新失败，请重试");
      }
    });
  }

  /** 获取当前店铺分类树并回显勾选 */
  function GET_ShopGoodsLabel() {
    API_GOODS.getShopGoodsLabelListSeller().then((res) => {
      if (res.success) {
        const shopCategories = !baseInfoForm.value.storeCategoryPath
          ? []
          : baseInfoForm.value.storeCategoryPath.split(",").filter(Boolean);

        shopCategory.value = res.result.map((i) => {
          i.title = i.labelName;
          i.expand = false;
          i.children = i.children.map((j) => {
            j.title = j.labelName;
            j.expand = false;
            return j;
          });
          return i;
        });

        nextTick(() => {
          tree.value?.setCheckedKeys(shopCategories);
        });
      }
    });
  }

  /** 根据当前分类 ID 查询商品应包含的参数 */
  function GET_GoodsParams() {
    goodsParams.value = [];
    params_panel.value = [];
    API_GOODS.getCategoryParamsListDataSeller(categoryId.value).then((response) => {
      const normalized = normalizeGoodsParams(response, baseInfoForm.value.goodsParamsDTOList);
      if (!normalized.goodsParams.length) {
        return;
      }
      baseInfoForm.value.goodsParamsDTOList = normalized.goodsParamsDTOList;
      goodsParams.value = normalized.goodsParams;
      baseInfoForm.value.goodsParams = normalized.formGoodsParams;

      nextTick(() => {
        if (baseInfoFormRef.value) {
          baseInfoFormRef.value.clearValidate();
        }
      });
    });
  }

  /** 获取物流运费模板 */
  function GET_ShipTemplate(type) {
    API_Shop.getShipTemplate().then((res) => {
      if (res.success) {
        logisticsTemplate.value = res.result;
      }
      if (type === "localRefresh" && res.success) {
        Message.success("刷新成功");
      } else if (type === "localRefresh") {
        Message.error("刷新失败，请重试");
      }
    });
  }

  /** 局部刷新品牌、计量单位或运费模板 */
  function refresh(v) {
    if (v === "template") {
      GET_ShipTemplate("localRefresh");
    } else if (v === "goodsUnit") {
      goodsUnitList.value = [];
      GET_GoodsUnit("localRefresh");
    } else {
      getGoodsBrandList("localRefresh");
    }
  }

  /** 变更分类参数值并同步表单校验数组与 DTO */
  function selectParams(params, value, paramsIndex) {
    if (!Array.isArray(baseInfoForm.value.goodsParamsDTOList)) {
      baseInfoForm.value.goodsParamsDTOList = [];
    }
    if (!Array.isArray(baseInfoForm.value.goodsParams)) {
      baseInfoForm.value.goodsParams = [];
    }
    if (!baseInfoForm.value.goodsParams[paramsIndex]) {
      baseInfoForm.value.goodsParams[paramsIndex] = {};
    }
    baseInfoForm.value.goodsParams[paramsIndex].paramValue = value || "";

    const list = baseInfoForm.value.goodsParamsDTOList;
    const paramId = params && params.id ? String(params.id) : "";
    const index = list.findIndex((i) => String(i.paramId) === paramId);

    if (!value && value !== 0) {
      if (index >= 0) {
        list.splice(index, 1);
      }
      params.paramValue = "";
      return;
    }
    const newItem = {
      paramId,
      paramName: params.paramName,
      paramValue: value,
      isIndex: params.isIndex || 0,
      required: params.required || 0,
      sort: params.sort || 0,
    };

    if (index >= 0) {
      list[index] = newItem;
    } else {
      list.push(newItem);
    }
    params.paramValue = value;
  }

  /** 店内分类节点选择归一化 */
  function selectTree(v) {
    if (v.length > 0) {
      for (const attr in v[0]) {
        if (v[0][attr] == null) {
          v[0][attr] = "";
        }
      }
    }
  }

  /** 店内分类勾选回调 */
  function changeSelect(v) {
    let ids = "";
    v.forEach((e) => {
      ids += e.id + ",";
    });
    ids = ids.substring(0, ids.length - 1);

    if (ids.length > 100) {
      Message.error("选择了过多的店铺分类，请谨慎选择");
    }
    baseInfoForm.value.storeCategoryPath = ids;
  }

  return {
    total,
    goodsParams,
    params_panel,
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
  };
}
