/**
 * HTML 实体纯文本解码工具
 * 用于安全还原数据库历史转义标题（如 &#xff1f;），避免通过 v-html 渲染纯文本带来 XSS 风险。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */

const NAMED_ENTITIES = {
  nbsp: " ",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  amp: "&",
};

/**
 * 将字符串中的常见 HTML 数字实体与命名实体解码为纯文本。
 *
 * @param {string} value 待解码的原始文本
 * @returns {string} 解码后的纯文本
 */
export function decodeHtmlEntities(value) {
  if (typeof value !== "string" || !value.includes("&")) {
    return value == null ? "" : String(value);
  }

  return value.replace(
    /&(?:#x([0-9a-fA-F]+)|#(\d+)|([a-zA-Z]+));/g,
    (match, hexCode, decCode, named) => {
      if (hexCode) {
        const codePoint = Number.parseInt(hexCode, 16);
        return codePoint >= 0 && codePoint <= 0x10ffff
          ? String.fromCodePoint(codePoint)
          : match;
      }
      if (decCode) {
        const codePoint = Number.parseInt(decCode, 10);
        return codePoint >= 0 && codePoint <= 0x10ffff
          ? String.fromCodePoint(codePoint)
          : match;
      }
      const lowerName = named.toLowerCase();
      return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, lowerName)
        ? NAMED_ENTITIES[lowerName]
        : match;
    }
  );
}
