/**
 * 分页列表通用 Composable（loading / data / total / searchForm / 查询 / 重置 / 刷新）
 * 内置请求序号防竞态机制，供运营后台与商家端列表页统一复用。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

import { onMounted, reactive, ref } from "vue";

/**
 * @typedef {{ records: any[]; total: number }} TableResolvedPage
 * @typedef {{
 *   form?: Record<string, any>;
 *   pageSize?: number;
 *   sort?: string;
 *   order?: string;
 *   immediate?: boolean;
 *   resolve?: (res: any) => TableResolvedPage | null | undefined;
 *   beforeRequest?: (params: Record<string, any>) => Record<string, any>;
 *   onSuccess?: (res: any, parsed: TableResolvedPage) => void;
 * }} UseTableOptions
 */

/**
 * 分页列表通用逻辑：loading / data / total / searchForm / 查询 / 重置 / 刷新。
 *
 * @param {(params: Record<string, any>) => Promise<any>} fetcher 请求函数，入参为 searchForm
 * @param {UseTableOptions} [options] 配置项
 */
export function useTable(fetcher, options = {}) {
  const {
    form = {},
    pageSize = 10,
    sort,
    order,
    immediate = true,
    resolve = defaultResolve,
    beforeRequest,
    onSuccess,
  } = options;

  const loading = ref(false);
  /** @type {import('vue').Ref<any[]>} */
  const data = ref([]);
  const total = ref(0);

  const initialForm = { ...form };
  /** @type {Record<string, any>} */
  const searchForm = reactive({
    pageNumber: 1,
    pageSize,
    ...(sort ? { sort } : {}),
    ...(order ? { order } : {}),
    ...form,
  });

  // 只采纳最后一次请求的结果，避免快速切换页码/条件时旧响应覆盖新数据
  let requestId = 0;

  /** 执行当前筛选与分页条件下的列表查询 */
  function getDataList() {
    const current = ++requestId;
    loading.value = true;
    try {
      const params = beforeRequest ? beforeRequest({ ...searchForm }) : searchForm;
      return Promise.resolve(fetcher(params))
        .then((res) => {
          if (current !== requestId) return res;
          const parsed = resolve(res);
          if (parsed) {
            data.value = parsed.records || [];
            total.value = parsed.total || 0;
            if (onSuccess) onSuccess(res, parsed);
          }
          return res;
        })
        .finally(() => {
          if (current === requestId) loading.value = false;
        });
    } catch (error) {
      // 请求函数或 beforeRequest 同步抛错时不会进入 Promise 链，需在此复位 loading 并保持原有同步抛错语义
      if (current === requestId) loading.value = false;
      throw error;
    }
  }

  /** 以当前条件从第 1 页重新查询 */
  function handleSearch() {
    searchForm.pageNumber = 1;
    return getDataList();
  }

  /** 恢复查询条件默认值（保留当前每页条数）并从第 1 页查询 */
  function resetSearch() {
    Object.assign(searchForm, initialForm);
    return handleSearch();
  }

  /** 保持当前页刷新（如删除/修改后） */
  function refresh() {
    return getDataList();
  }

  if (immediate) {
    onMounted(getDataList);
  }

  return {
    loading,
    data,
    total,
    searchForm,
    getDataList,
    handleSearch,
    resetSearch,
    refresh,
  };
}

/**
 * 默认分页响应解析器：识别标准 ResultMessage<IPage> 结构
 *
 * @param {any} res 后端响应
 * @returns {TableResolvedPage | null} 解析后的分页数据
 */
function defaultResolve(res) {
  if (res && res.success && res.result) {
    return { records: res.result.records, total: res.result.total };
  }
  return null;
}
