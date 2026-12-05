/**
 * 从运行中的 Lilishop 后端 OpenAPI 3.1 文档自动生成前端 TypeScript 接口声明（零运行时开销）。
 *
 * 默认拉取：
 * - buyer   -> http://127.0.0.1:8888/v3/api-docs          -> shared/types/api/buyer.d.ts
 * - seller  -> http://127.0.0.1:8887/v3/api-docs/store    -> shared/types/api/seller.d.ts
 * - manager -> http://127.0.0.1:8887/v3/api-docs/manager  -> shared/types/api/manager.d.ts
 *
 * 可通过环境变量覆盖目标地址：
 *   LILI_BUYER_OPENAPI_URL / LILI_SELLER_OPENAPI_URL / LILI_MANAGER_OPENAPI_URL / LILI_IM_OPENAPI_URL
 * 支持参数：
 *   --only=buyer,seller   仅生成指定端
 *   --with-im             额外尝试拉取 im-api（默认 http://127.0.0.1:8885/v3/api-docs）
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import openapiTS, { astToString } from 'openapi-typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, '../shared/types/api');

const DEFAULT_TARGETS = [
  {
    name: 'buyer',
    label: 'PC 买家端 (buyer-api)',
    url: process.env.LILI_BUYER_OPENAPI_URL || 'http://127.0.0.1:8888/v3/api-docs',
    output: 'buyer.d.ts',
  },
  {
    name: 'seller',
    label: '商家端 (manager-api /store)',
    url: process.env.LILI_SELLER_OPENAPI_URL || 'http://127.0.0.1:8887/v3/api-docs/store',
    output: 'seller.d.ts',
  },
  {
    name: 'manager',
    label: '平台管理端 (manager-api /manager)',
    url: process.env.LILI_MANAGER_OPENAPI_URL || 'http://127.0.0.1:8887/v3/api-docs/manager',
    output: 'manager.d.ts',
  },
];

const IM_TARGET = {
  name: 'im',
  label: '在线客服端 (im-api)',
  url: process.env.LILI_IM_OPENAPI_URL || 'http://127.0.0.1:8885/v3/api-docs',
  output: 'im.d.ts',
};

/**
 * 解析命令行参数，确定本次需要生成的 OpenAPI 目标列表
 * @param {string[]} argv 命令行参数
 * @returns {Array<{name: string, label: string, url: string, output: string}>} 目标列表
 */
function resolveTargets(argv) {
  const withIm = argv.includes('--with-im') || Boolean(process.env.LILI_IM_OPENAPI_URL);
  const pool = withIm ? [...DEFAULT_TARGETS, IM_TARGET] : DEFAULT_TARGETS;
  const onlyArg = argv.find((arg) => arg.startsWith('--only='));
  if (!onlyArg) return pool;
  const names = new Set(
    onlyArg
      .slice('--only='.length)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );
  const selected = pool.filter((target) => names.has(target.name));
  if (selected.length === 0) {
    throw new Error(`未匹配到有效目标，可选值：${pool.map((t) => t.name).join(', ')}`);
  }
  return selected;
}

/**
 * 拉取单个 OpenAPI 3.1 JSON 文档并转换为 TypeScript 类型声明文件
 * @param {{name: string, label: string, url: string, output: string}} target 目标配置
 */
async function generateOne(target) {
  const start = Date.now();
  const response = await fetch(target.url, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`拉取 ${target.label} 失败: HTTP ${response.status} (${target.url})`);
  }
  const schema = await response.json();
  if (!schema || typeof schema !== 'object' || !schema.openapi) {
    throw new Error(`${target.url} 返回的不是有效的 OpenAPI JSON 文档`);
  }

  const ast = await openapiTS(schema, {
    alphabetize: true,
    exportType: true,
  });
  const body = astToString(ast);

  const header = [
    '/**',
    ` * ${target.label} OpenAPI ${schema.openapi} 自动生成类型定义`,
    ` * 数据来源: ${target.url}`,
    ' * 请勿手工修改本文件；后端接口变更后请执行 `pnpm gen:types` 重新生成。',
    ' */',
    '/* eslint-disable */',
    '',
  ].join('\n');

  const outPath = path.join(OUTPUT_DIR, target.output);
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.writeFile(outPath, `${header}${body}`, 'utf8');

  const pathCount = Object.keys(schema.paths || {}).length;
  const schemaCount = Object.keys(schema.components?.schemas || {}).length;
  const elapsed = Date.now() - start;
  console.log(
    `[gen:types] ${target.name.padEnd(7)} -> ${path.relative(process.cwd(), outPath)} ` +
      `(${pathCount} paths, ${schemaCount} schemas, ${elapsed}ms)`,
  );
}

async function main() {
  const targets = resolveTargets(process.argv.slice(2));
  for (const target of targets) {
    await generateOne(target);
  }
}

main().catch((error) => {
  console.error('[gen:types] 生成失败:', error?.message || error);
  process.exitCode = 1;
});
