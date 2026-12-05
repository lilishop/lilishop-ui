/**
 * Lilishop 后端统一响应协议与分页泛型定义
 * 与后端 cn.lili.common.vo.ResultMessage 及 MyBatis-Plus IPage 结构保持一致。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

/** 后端统一响应外壳 */
export interface ResultMessage<T = unknown> {
  /** 业务是否成功 */
  success: boolean;
  /** 业务消息提示 */
  message: string;
  /** 业务状态码（成功为 200，详见后端 ResultCode） */
  code: number;
  /** 响应时间戳（毫秒） */
  timestamp: number;
  /** 全链路追踪 ID（对应 X-Trace-Id 响应头） */
  traceId?: string;
  /** 业务数据载荷 */
  result: T;
}

/** 后端通用分页响应体 */
export interface PageResult<T = unknown> {
  /** 当前页记录列表 */
  records: T[];
  /** 总记录数 */
  total: number;
  /** 每页条数 */
  size: number;
  /** 当前页码（从 1 开始） */
  current: number;
  /** 总页数 */
  pages?: number;
}

/** 通用分页查询参数 */
export interface PageQuery {
  /** 页码（从 1 开始） */
  pageNumber?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 排序字段 */
  sort?: string;
  /** 排序方向（asc / desc） */
  order?: 'asc' | 'desc' | string;
}

/** 从 openapi-typescript 生成的 paths 中提取某接口 200 JSON 响应类型 */
export type JsonResponseOf<
  Paths,
  Path extends keyof Paths,
  Method extends keyof Paths[Path],
> = Paths[Path][Method] extends {
  responses: { 200: { content: { '*/*'?: infer Star; 'application/json'?: infer Json } } };
}
  ? [Json] extends [never]
    ? Star
    : Json extends undefined
      ? Star
      : Json
  : unknown;
