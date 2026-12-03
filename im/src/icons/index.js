/**
 * IM 端 SVG 图标注册模块（基于 Vite import.meta.glob 注入 SVG Sprite）
 *
 * 将 src/icons/svg/*.svg 转为 <symbol id="icon-<name>"> 注入页面隐藏容器，
 * 保持与既有 <svg-icon icon-class="..." /> 组件 100% 兼容。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
import SvgIcon from "@/components/svg-icon";

const svgModules = import.meta.glob("./svg/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

const SPRITE_ID = "__lili_im_svg_sprite__";

/**
 * 将单个原始 SVG 文本转换为 symbol 标签片段
 *
 * @param {string} id symbol 的 DOM id
 * @param {string} rawSvg 原始 SVG 字符串
 * @returns {string} <symbol> HTML 片段
 */
function toSvgSymbol(id, rawSvg) {
  const cleaned = String(rawSvg || "")
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
    .trim();
  const openTagMatch = cleaned.match(/<svg\b([^>]*)>/i);
  if (!openTagMatch) return "";
  const attrs = openTagMatch[1] || "";
  const viewBoxMatch = attrs.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);
  const viewBoxAttr = viewBoxMatch ? ` viewBox="${viewBoxMatch[1]}"` : "";
  const inner = cleaned
    .replace(/^[\s\S]*?<svg\b[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "");
  return `<symbol id="${id}"${viewBoxAttr}>${inner}</symbol>`;
}

/**
 * 将所有 SVG symbol 注入 document.body 隐藏容器（幂等，避免重复挂载）
 */
function mountSvgSprite() {
  if (typeof document === "undefined") return;
  if (document.getElementById(SPRITE_ID)) return;

  const symbols = Object.entries(svgModules)
    .map(([filePath, rawSvg]) => {
      const match = filePath.match(/\/([^/]+)\.svg$/);
      if (!match) return "";
      return toSvgSymbol(`icon-${match[1]}`, rawSvg);
    })
    .filter(Boolean)
    .join("");

  if (!symbols) return;

  const container = document.createElement("div");
  container.innerHTML = `<svg id="${SPRITE_ID}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">${symbols}</svg>`;
  const svgEl = container.firstElementChild;
  if (svgEl) {
    document.body.insertBefore(svgEl, document.body.firstChild);
  }
}

/**
 * 注册全局 svg-icon 组件并挂载 SVG Sprite
 *
 * @param {import("vue").App} app Vue 应用实例
 */
export function registerIcons(app) {
  app.component("svg-icon", SvgIcon);
  mountSvgSprite();
}
