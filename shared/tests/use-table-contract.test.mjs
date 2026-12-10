/**
 * @lilishop/shared 分页列表 Composable（useTable.js）接口契约与生命周期回归测试：
 * 覆盖挂载即按默认条件查询、pageSize/sort/order 初始条件、默认与自定义响应解析、
 * loading 生命周期、beforeRequest 快照与改写、onSuccess 回调、查询/刷新/重置语义，
 * 以及请求失败与请求函数同步抛错时的 loading 复位。
 *
 * @author yuren0312
 * @since 2026-12-09
 */

import { describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent } from "vue";
import { useTable } from "../utils/useTable.js";

/**
 * 构造受控 Promise，便于按用例顺序控制响应到达时机
 *
 * @returns {{ promise: Promise<any>; resolve: (value?: any) => void; reject: (reason?: any) => void }}
 */
function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/**
 * 在宿主组件中调用 useTable（onMounted 需要组件上下文）
 *
 * @param {(...args: any[]) => any} fetcher 请求函数
 * @param {Record<string, any>} [options] useTable 配置
 * @returns {{ table: any; wrapper: import('@vue/test-utils').VueWrapper }}
 */
function mountTable(fetcher, options = {}) {
  let table;
  const Host = defineComponent({
    setup() {
      table = useTable(fetcher, options);
      return {};
    },
    template: "<div />",
  });
  const wrapper = mount(Host);
  return { table, wrapper };
}

/** 标准 ResultMessage<IPage> 成功响应 */
function pageResponse(records, total) {
  return { success: true, result: { records, total } };
}

describe("@lilishop/shared useTable 初始化与默认解析", () => {
  it("挂载即按默认分页条件查询，并解析 ResultMessage<IPage> 响应", async () => {
    const fetcher = vi.fn(() =>
      Promise.resolve(pageResponse([{ id: "g1" }], 1))
    );

    const { table } = mountTable(fetcher, { form: { keyword: "手机" } });

    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher.mock.calls[0][0]).toMatchObject({
      pageNumber: 1,
      pageSize: 10,
      keyword: "手机",
    });
    expect(table.loading.value).toBe(true);

    await flushPromises();

    expect(table.loading.value).toBe(false);
    expect(table.data.value).toEqual([{ id: "g1" }]);
    expect(table.total.value).toBe(1);
  });

  it("pageSize/sort/order 选项写入初始查询条件，immediate=false 时挂载不请求", async () => {
    const fetcher = vi.fn(() => Promise.resolve(pageResponse([], 0)));

    const { table } = mountTable(fetcher, {
      pageSize: 20,
      sort: "createTime",
      order: "desc",
      immediate: false,
    });

    expect(table.searchForm).toMatchObject({
      pageNumber: 1,
      pageSize: 20,
      sort: "createTime",
      order: "desc",
    });
    await flushPromises();
    expect(fetcher).not.toHaveBeenCalled();

    await table.getDataList();
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher.mock.calls[0][0]).toMatchObject({ pageSize: 20 });
  });

  it("默认解析失败时保留上一次列表数据与总数", async () => {
    const responses = [
      pageResponse([{ id: "g1" }], 42),
      { success: false, message: "服务异常" },
      { message: "缺少 result" },
    ];
    const fetcher = vi.fn(() => Promise.resolve(responses.shift()));

    const { table } = mountTable(fetcher, { immediate: false });

    await table.getDataList();
    expect(table.data.value).toEqual([{ id: "g1" }]);
    expect(table.total.value).toBe(42);

    await table.getDataList();
    await table.getDataList();

    expect(table.data.value).toEqual([{ id: "g1" }]);
    expect(table.total.value).toBe(42);
    expect(table.loading.value).toBe(false);
  });

  it("自定义 resolve 可接管响应结构，records/total 缺失时回落空列表与 0", async () => {
    const fetcher = vi.fn(() => Promise.resolve({ payload: { list: [], count: 0 } }));

    const { table } = mountTable(fetcher, {
      immediate: false,
      resolve: (res) =>
        res.payload ? { records: res.payload.list, total: res.payload.count } : null,
    });

    await table.getDataList();
    expect(table.data.value).toEqual([]);
    expect(table.total.value).toBe(0);
  });

  it("自定义 resolve 返回 null 时不覆盖已有列表数据", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce({ payload: { list: [{ id: "g1" }], count: 1 } })
      .mockResolvedValueOnce({ payload: null });

    const { table } = mountTable(fetcher, {
      immediate: false,
      resolve: (res) =>
        res.payload ? { records: res.payload.list, total: res.payload.count } : null,
    });

    await table.getDataList();
    await table.getDataList();

    expect(table.data.value).toEqual([{ id: "g1" }]);
    expect(table.total.value).toBe(1);
  });
});

describe("@lilishop/shared useTable 请求参数与回调", () => {
  it("beforeRequest 收到筛选条件快照，改写快照不会污染 searchForm", async () => {
    const fetcher = vi.fn(() => Promise.resolve(pageResponse([], 0)));
    const beforeRequest = vi.fn((params) => ({
      ...params,
      keyword: params.keyword.trim(),
      extra: "shared",
    }));

    const { table } = mountTable(fetcher, {
      immediate: false,
      form: { keyword: "初始" },
      beforeRequest,
    });

    table.searchForm.keyword = "  手机  ";
    await table.getDataList();

    expect(beforeRequest).toHaveBeenCalledTimes(1);
    expect(beforeRequest.mock.calls[0][0]).not.toBe(table.searchForm);
    expect(table.searchForm.keyword).toBe("  手机  ");
    expect(fetcher.mock.calls[0][0]).toMatchObject({
      keyword: "手机",
      extra: "shared",
      pageNumber: 1,
      pageSize: 10,
    });
  });

  it("onSuccess 同时收到原始响应与解析结果", async () => {
    const response = pageResponse([{ id: "g1" }], 3);
    const fetcher = vi.fn(() => Promise.resolve(response));
    const onSuccess = vi.fn();

    const { table } = mountTable(fetcher, { immediate: false, onSuccess });

    await table.getDataList();

    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(onSuccess).toHaveBeenCalledWith(response, {
      records: [{ id: "g1" }],
      total: 3,
    });
  });

  it("handleSearch 回到第 1 页，refresh 保持当前页", async () => {
    const fetcher = vi.fn(() => Promise.resolve(pageResponse([], 0)));

    const { table } = mountTable(fetcher, { immediate: false, pageSize: 5 });

    table.searchForm.pageNumber = 3;
    await table.getDataList();
    expect(fetcher.mock.calls[0][0]).toMatchObject({ pageNumber: 3 });

    table.searchForm.pageNumber = 7;
    await table.handleSearch();
    expect(table.searchForm.pageNumber).toBe(1);
    expect(fetcher.mock.calls[1][0]).toMatchObject({ pageNumber: 1, pageSize: 5 });

    table.searchForm.pageNumber = 4;
    await table.refresh();
    expect(table.searchForm.pageNumber).toBe(4);
    expect(fetcher.mock.calls[2][0]).toMatchObject({ pageNumber: 4 });
  });
});

describe("@lilishop/shared useTable 异常路径", () => {
  it("请求被拒绝时向调用方抛错并复位 loading", async () => {
    const fetcher = vi.fn(() => Promise.reject(new Error("network error")));

    const { table } = mountTable(fetcher, { immediate: false });

    await expect(table.getDataList()).rejects.toThrow("network error");
    expect(table.loading.value).toBe(false);
    expect(table.data.value).toEqual([]);
  });

  it("请求函数同步抛错时同样向调用方抛错并复位 loading", () => {
    const fetcher = vi.fn(() => {
      throw new Error("invalid params");
    });

    const { table } = mountTable(fetcher, { immediate: false });

    expect(() => table.getDataList()).toThrow("invalid params");
    expect(table.loading.value).toBe(false);
  });

  it("beforeRequest 同步抛错时复位 loading", () => {
    const fetcher = vi.fn(() => Promise.resolve(pageResponse([], 0)));

    const { table } = mountTable(fetcher, {
      immediate: false,
      beforeRequest: () => {
        throw new Error("bad filter");
      },
    });

    expect(() => table.getDataList()).toThrow("bad filter");
    expect(fetcher).not.toHaveBeenCalled();
    expect(table.loading.value).toBe(false);
  });
});
