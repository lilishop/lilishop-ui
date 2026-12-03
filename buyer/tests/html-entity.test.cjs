/**
 * HTML 实体解码工具单元测试
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs
  .readFileSync(path.join(__dirname, "../src/utils/htmlEntity.js"), "utf8")
  .replace("export function decodeHtmlEntities", "function decodeHtmlEntities");
const decodeHtmlEntities = new Function(`${source}\nreturn decodeHtmlEntities;`)();

test("decodes hex and decimal numeric HTML entities", () => {
  assert.equal(
    decodeHtmlEntities("一个商品可以设置几个满额活动&#xff1f;"),
    "一个商品可以设置几个满额活动？"
  );
  assert.equal(decodeHtmlEntities("满减规则&#65311;"), "满减规则？");
});

test("decodes named entities without double-decoding &amp; sequences", () => {
  assert.equal(
    decodeHtmlEntities("A &amp; B &lt;tag&gt; &quot;hi&quot; &apos;ok&apos;&nbsp;end"),
    "A & B <tag> \"hi\" 'ok' end"
  );
  assert.equal(decodeHtmlEntities("&amp;#xff1f;"), "&#xff1f;");
});

test("handles out-of-range code points and empty values safely", () => {
  assert.equal(decodeHtmlEntities("&#x99999999;"), "&#x99999999;");
  assert.equal(decodeHtmlEntities(null), "");
  assert.equal(decodeHtmlEntities(undefined), "");
});
