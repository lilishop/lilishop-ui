/**
 * @lilishop/shared 全局类型补充声明
 * 为四端共用的 Vue SFC 补齐宿主应用别名模块（如 @/utils/message）类型。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

declare module '@/utils/message' {
  export interface AppMessageHandler {
    success(message: string): void;
    warning(message: string): void;
    error(message: string): void;
    info(message: string): void;
  }

  export const Message: AppMessageHandler;
}
