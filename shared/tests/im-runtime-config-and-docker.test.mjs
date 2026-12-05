/**
 * IM 运行时配置优先级与 Web 容器化交付（Dockerfile / nginx.conf / 40-lilishop-config.sh）回归测试
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { resolveImConfig } from "../../im/src/config/config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UI_ROOT = path.resolve(__dirname, "..", "..");

/**
 * 探测可用的 POSIX sh（用于实测 40-lilishop-config.sh 生成的 config.js 语法与值）
 *
 * @returns {string | null} 可执行 sh 路径；未安装时返回 null
 */
function findPosixShell() {
  const candidates =
    process.platform === "win32"
      ? ["C:\\Program Files\\Git\\bin\\sh.exe", "C:\\Program Files\\Git\\usr\\bin\\sh.exe", "sh"]
      : ["sh"];
  for (const candidate of candidates) {
    const probe = spawnSync(candidate, ["-c", "echo ok"], { encoding: "utf8" });
    if (!probe.error && probe.status === 0) {
      return candidate;
    }
  }
  return null;
}

describe("IM 运行时配置覆盖（resolveImConfig）", () => {
  it("优先读取 window.__LILI_IM_CONFIG__，未设置项自动回退到编译期 VUE_APP_* 与默认值", () => {
    const resolved = resolveImConfig({
      runtimeConfig: {
        BASE_API_URL: "https://im.runtime.test",
        BASE_WS_URL: "wss://im.runtime.test/lili/webSocket",
        WEBSITE_NAME: "  ",
      },
      env: {
        VUE_APP_WEBSITE_NAME: "Build IM",
        VUE_APP_API_BASE_URL: "http://127.0.0.1:8885",
        VUE_APP_BUYER: "http://127.0.0.1:8888",
        VUE_APP_SELLER: "http://127.0.0.1:8887",
      },
    });

    expect(resolved.BASE_API_URL).toBe("https://im.runtime.test");
    expect(resolved.BASE_WS_URL).toBe("wss://im.runtime.test/lili/webSocket");
    expect(resolved.WEBSITE_NAME).toBe("Build IM");
    expect(resolved.BASE_BUYER).toBe("http://127.0.0.1:8888");
    expect(resolved.BASE_SELLER).toBe("http://127.0.0.1:8887");
    expect(resolved.PC_URL).toBe("https://pc-b2b2c.pickmall.cn");
    expect(resolved.PC_STORE).toBe("https://store-b2b2c.pickmall.cn");
  });
});

describe("lilishop-ui 容器化文件契约与启动注入脚本", () => {
  it("四端 nginx.conf 统一监听 80、指向 /usr/share/nginx/html、禁用 /config.js 缓存并提供 /healthz", () => {
    for (const app of ["buyer", "seller", "manager", "im"]) {
      const confPath = path.join(UI_ROOT, app, "nginx.conf");
      expect(fs.existsSync(confPath), `${app}/nginx.conf 应存在`).toBe(true);
      const conf = fs.readFileSync(confPath, "utf8");
      expect(conf).toContain("listen 80;");
      expect(conf).toContain("root /usr/share/nginx/html;");
      expect(conf).toContain("location = /healthz");
      expect(conf).toContain("location = /config.js");
      expect(conf).toContain("no-store");
      expect(conf).toContain("try_files $uri $uri/ /index.html;");
      expect(conf).not.toContain("root /app;");
    }
  });

  it("已清理过时破损的子目录 Dockerfile，根目录统一 Dockerfile 与 LF 启动脚本完整", () => {
    for (const app of ["buyer", "seller", "manager"]) {
      expect(fs.existsSync(path.join(UI_ROOT, app, "Dockerfile"))).toBe(false);
    }
    const dockerfile = fs.readFileSync(path.join(UI_ROOT, "Dockerfile"), "utf8");
    expect(dockerfile).toContain("FROM node:22-alpine AS builder");
    expect(dockerfile).toContain("FROM nginx:1.27-alpine AS runtime");
    expect(dockerfile).toContain("pnpm@9.11.0");
    expect(dockerfile).toContain("HEALTHCHECK");

    const scriptBytes = fs.readFileSync(path.join(UI_ROOT, "docker", "40-lilishop-config.sh"));
    expect(scriptBytes.includes(0x0d), "40-lilishop-config.sh 必须保持 LF 换行").toBe(false);
  });

  it("40-lilishop-config.sh 在 PC 与 IM 模式下生成语法合法的 config.js 并正确转义特殊字符", () => {
    const sh = findPosixShell();
    if (!sh) {
      return;
    }

    const scriptPath = path.join(UI_ROOT, "docker", "40-lilishop-config.sh");
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "lilishop-ui-entry-"));
    try {
      // 1. seller 模式
      const sellerTarget = path.join(tempDir, "seller-config.js");
      const sellerRes = spawnSync(sh, [scriptPath], {
        encoding: "utf8",
        env: {
          ...process.env,
          LILI_APP: "seller",
          LILI_CONFIG_FILE: sellerTarget,
          LILI_BUYER_API_URL: "https://buyer.example.com///",
          LILI_MANAGER_API_URL: "https://admin.example.com/",
          LILI_PC_URL: "https://pc.example.com/",
          LILI_WAP_URL: "https://m.example.com/",
        },
      });
      expect(sellerRes.status, sellerRes.stderr).toBe(0);
      const sellerSandbox = {};
      vm.runInNewContext(fs.readFileSync(sellerTarget, "utf8"), sellerSandbox);
      expect(sellerSandbox.BASE.API_PROD.seller).toBe("https://admin.example.com");
      expect(sellerSandbox.BASE.API_PROD.buyer).toBe("https://buyer.example.com");
      expect(sellerSandbox.BASE.PREFIX).toBe("/store");
      expect(sellerSandbox.BASE.PC_URL).toBe("https://pc.example.com");

      // 2. im 模式（含引号转义测试）
      const imTarget = path.join(tempDir, "im-config.js");
      const imRes = spawnSync(sh, [scriptPath], {
        encoding: "utf8",
        env: {
          ...process.env,
          LILI_APP: "im",
          LILI_CONFIG_FILE: imTarget,
          LILI_WEBSITE_NAME: 'Lilishop "Pro" IM',
          LILI_IM_API_URL: "https://im.example.com/",
          LILI_IM_WS_URL: "wss://im.example.com/lili/webSocket/",
          LILI_BUYER_API_URL: "https://buyer.example.com/",
          LILI_MANAGER_API_URL: "https://admin.example.com/",
        },
      });
      expect(imRes.status, imRes.stderr).toBe(0);
      const imSandbox = { window: {} };
      vm.runInNewContext(fs.readFileSync(imTarget, "utf8"), imSandbox);
      expect(imSandbox.window.__LILI_IM_CONFIG__).toEqual({
        WEBSITE_NAME: 'Lilishop "Pro" IM',
        BASE_API_URL: "https://im.example.com",
        BASE_WS_URL: "wss://im.example.com/lili/webSocket",
        BASE_BUYER: "https://buyer.example.com",
        BASE_SELLER: "https://admin.example.com",
      });
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
