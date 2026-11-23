/**
 * 合并商品审核与商品列表菜单，保留仅拥有旧审核菜单账号的访问入口。
 * @author Bulbasaur
 * @since 2026-11-23
 */

/**
 * 按当前账号已授权的菜单合并入口，不修改服务端菜单或角色授权。
 * 有商品列表时移除重复审核入口；只有审核入口时沿用其 ID 显示商品列表。
 * @param {Array} menus 服务端或缓存中的当前账号菜单树
 * @return {Array} 不修改原数据的菜单树
 */
export function mergeGoodsAuditMenus(menus) {
  // 在整棵授权菜单树中查找列表，避免跨分组留下重复入口。
  const hasGoodsList = (nodes) => nodes.some((menu) =>
    menu.frontRoute === "goods/goods-info/goods" || hasGoodsList(menu.children || [])
  );
  const hasList = hasGoodsList(menus);
  // 复制各层节点，保留原菜单缓存、ID 和其他授权属性。
  const merge = (nodes) => nodes.flatMap((menu) => {
    if (menu.frontRoute === "goods/goods-info/goodsApply" || menu.name === "applyGoods") {
      if (hasList) return [];
      return [{ ...menu, name: "managerGoods", path: "managerGoods", title: "商品列表", frontRoute: "goods/goods-info/goods" }];
    }
    return [{ ...menu, ...(menu.children ? { children: merge(menu.children) } : {}) }];
  });
  return merge(menus);
}
