/**
 * Lilishop Web 全端 OpenAPI 3.1 聚合类型入口
 * 供各端 .ts / .vue(lang="ts") 或 JS 文件通过 JSDoc @type 引用，零运行时开销。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

export * from './common';

export type {
  paths as BuyerPaths,
  components as BuyerComponents,
  operations as BuyerOperations,
} from './buyer';

export type {
  paths as SellerPaths,
  components as SellerComponents,
  operations as SellerOperations,
} from './seller';

export type {
  paths as ManagerPaths,
  components as ManagerComponents,
  operations as ManagerOperations,
} from './manager';
