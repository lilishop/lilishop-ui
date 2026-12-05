/**
 * 触发浏览器下载二进制 Blob 响应（供运营后台与商家端导出表格共用）
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

/**
 * 触发浏览器下载 Blob 文件
 *
 * @param {BlobPart | null | undefined} blob 二进制内容
 * @param {string} filename 下载文件名
 */
export function downloadBlob(blob, filename) {
  if (!blob) return;
  const link = document.createElement("a");
  link.style.display = "none";
  const url = window.URL.createObjectURL(new Blob([blob]));
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
