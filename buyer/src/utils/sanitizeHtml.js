/**
 * 富文本 HTML 清洗工具：用于渲染运营配置的装修富文本（v-html）前去除可执行内容，防范 XSS。
 * 采用白名单思路：移除脚本类标签、所有 on* 事件属性，以及 javascript:/vbscript:/data:text/html 等危险协议链接。
 *
 * @author Bulbasaur
 * @since 2026-12-02
 */

/** 直接整体移除的标签（含其内容） */
const BLOCKED_TAGS = [
  'script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet',
  'form', 'input', 'button', 'textarea', 'select', 'option', 'link', 'meta', 'base', 'svg', 'math', 'template'
];

/** 可能携带 URL 的属性 */
const URL_ATTRS = ['href', 'src', 'xlink:href', 'action', 'formaction', 'poster', 'background', 'srcset'];

/** 危险协议（忽略大小写与空白、控制字符混淆） */
const DANGEROUS_PROTOCOL = /^(javascript|vbscript|data:(?!image\/(png|gif|jpe?g|webp);base64,))/i;

/**
 * 判断 URL 属性值是否为危险协议
 * @param {string} value 属性值
 * @returns {boolean} 是否危险
 */
function isDangerousUrl(value) {
  // eslint-disable-next-line no-control-regex
  const normalized = String(value || '').replace(/[\u0000-\u0020\u007f-\u009f]/g, '');
  return DANGEROUS_PROTOCOL.test(normalized);
}

/**
 * 清洗单个元素的属性：删除事件属性、危险 URL 和含脚本表达式的内联样式；外链新窗口补 rel 防止 opener 劫持
 * @param {Element} el DOM 元素
 */
function sanitizeAttributes(el) {
  Array.from(el.attributes).forEach((attr) => {
    const name = attr.name.toLowerCase();
    if (name.startsWith('on')) {
      el.removeAttribute(attr.name);
      return;
    }
    if (URL_ATTRS.includes(name) && isDangerousUrl(attr.value)) {
      el.removeAttribute(attr.name);
      return;
    }
    if (name === 'style' && /expression\s*\(|javascript:|url\s*\(\s*['"]?\s*javascript:/i.test(attr.value)) {
      el.removeAttribute(attr.name);
    }
  });
  if (el.tagName === 'A' && el.getAttribute('target') === '_blank') {
    el.setAttribute('rel', 'noopener noreferrer');
  }
}

/**
 * 清洗富文本 HTML，返回可安全用于 v-html 的字符串
 * @param {string} html 原始 HTML（运营在装修后台配置）
 * @returns {string} 清洗后的 HTML；非浏览器环境或解析失败时返回转义后的纯文本
 */
export function sanitizeHtml(html) {
  if (!html) return '';
  const source = String(html);
  if (typeof window === 'undefined' || typeof window.DOMParser === 'undefined') {
    return escapeHtml(source);
  }
  try {
    const doc = new window.DOMParser().parseFromString(`<body>${source}</body>`, 'text/html');
    const body = doc.body;
    body.querySelectorAll(BLOCKED_TAGS.join(',')).forEach((node) => node.remove());
    body.querySelectorAll('*').forEach(sanitizeAttributes);
    return body.innerHTML;
  } catch (error) {
    return escapeHtml(source);
  }
}

/**
 * 将文本转义为 HTML 实体，作为无法解析时的安全兜底
 * @param {string} text 原始文本
 * @returns {string} 转义后的文本
 */
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
