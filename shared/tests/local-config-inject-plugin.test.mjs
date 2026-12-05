/**
 * Vite 开发态本地配置按需注入插件（createLocalConfigInjectPlugin）回归测试
 * 覆盖：serve 存在/不存在 config.local.js、自定义 base 路径、build 禁止注入且自动清理 dist 泄漏文件。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createLocalConfigInjectPlugin } from "../vite-shared-plugin.mjs";

const tempDirs = [];

function createTempAppDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lilishop-local-cfg-"));
  fs.mkdirSync(path.join(dir, "public"), { recursive: true });
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    fs.rmSync(tempDirs.pop(), { recursive: true, force: true });
  }
});

describe("createLocalConfigInjectPlugin", () => {
  const sampleHtml = `<!DOCTYPE html>
<html>
  <head>
    <title>buyer</title>
    <script src="/config.js"></script>
    <script src="/tinymce/tinymce.min.js"></script>
  </head>
  <body></body>
</html>`;

  it("开发态存在 public/config.local.js 时紧跟 /config.js 之后注入且兼容自定义 base", () => {
    const appDir = createTempAppDir();
    fs.writeFileSync(path.join(appDir, "public", "config.local.js"), "var BASE = {};");

    const plugin = createLocalConfigInjectPlugin({ appDir });
    plugin.configResolved({ command: "serve", base: "/admin/", build: { outDir: "dist" } });

    const result = plugin.transformIndexHtml(sampleHtml);
    expect(result).toContain('<script src="/config.js"></script>\n    <script src="/admin/config.local.js"></script>');
    expect(result.indexOf("config.local.js")).toBeLessThan(result.indexOf("tinymce.min.js"));

    // 幂等：重复调用不会注入两份
    expect(plugin.transformIndexHtml(result)).toBe(result);
  });

  it("开发态未生成 public/config.local.js 时保持 HTML 原样不产生 404 请求", () => {
    const appDir = createTempAppDir();
    const plugin = createLocalConfigInjectPlugin({ appDir });
    plugin.configResolved({ command: "serve", base: "/", build: { outDir: "dist" } });

    expect(plugin.transformIndexHtml(sampleHtml)).toBe(sampleHtml);
  });

  it("生产构建不注入 HTML 并在 closeBundle 中清理被 public 拷贝到 dist 的 config.local.js", () => {
    const appDir = createTempAppDir();
    fs.writeFileSync(path.join(appDir, "public", "config.local.js"), "var BASE = { API_DEV: {} };");
    const distDir = path.join(appDir, "dist");
    fs.mkdirSync(distDir, { recursive: true });
    const leaked = path.join(distDir, "config.local.js");
    fs.writeFileSync(leaked, "var BASE = { API_DEV: {} };");

    const plugin = createLocalConfigInjectPlugin({ appDir });
    plugin.configResolved({ command: "build", base: "/", build: { outDir: "dist" } });

    expect(plugin.transformIndexHtml(sampleHtml)).toBe(sampleHtml);
    plugin.closeBundle();
    expect(fs.existsSync(leaked)).toBe(false);
  });
});
