/**
 * 自由布局内置模板：每个模板返回新的画布高度、背景与元素数组（每次调用都生成新 id），
 * 应用后生成的元素可继续编辑。坐标基于 1226px 设计宽度。
 * @author Bulbasaur
 * @since 2026-12-02
 */
import { createFreeLayoutElement } from './elements.js';

const OSS = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static';

/**
 * 商品静态图地址
 * @param {number} n 图片序号 1~8
 * @returns {string} 图片 URL
 */
function goodsImg(n) {
  return `${OSS}/goods/goods_${n}.png`;
}

/**
 * 按顺序创建元素并递增层级
 * @param {Array<[string, Object]>} defs [类型, 覆盖属性] 列表，越靠后层级越高
 * @returns {Array} 元素数组
 */
function build(defs) {
  return defs.map(([type, overrides], idx) => createFreeLayoutElement(type, { zIndex: idx + 1, ...overrides }));
}

/** 大促横幅 */
function promoBanner() {
  return {
    height: 360,
    background: { color: '#b91c1c', image: '', fit: 'cover' },
    elements: build([
      ['shape', { name: '装饰圆', x: 760, y: -80, w: 420, h: 420, radius: 210, bgColor: '#dc2626' }],
      ['text', { name: '活动标签', x: 80, y: 60, w: 220, h: 32, content: 'DOUBLE 11 · 狂欢季', fontSize: 16, color: '#fde68a', fontWeight: 500 }],
      ['text', { name: '主标题', x: 80, y: 100, w: 600, h: 80, content: '双十一狂欢盛典', fontSize: 60, color: '#ffffff', fontWeight: 700, lineHeight: 1.2 }],
      ['text', { name: '副标题', x: 80, y: 190, w: 600, h: 36, content: '全场低至 5 折 · 跨店每满 300 减 50', fontSize: 22, color: '#fee2e2' }],
      ['button', { name: '抢购按钮', x: 80, y: 252, w: 180, h: 52, content: '立即抢购', fontSize: 20, color: '#7f1d1d', bgColor: '#fde047', radius: 26, fontWeight: 700, shadow: 'soft', link: '/goodsList' }],
      ['image', { name: '主推商品', x: 820, y: 40, w: 280, h: 280, src: goodsImg(1), fit: 'contain' }],
      ['image', { name: '副推商品', x: 680, y: 170, w: 160, h: 160, src: goodsImg(2), fit: 'contain' }]
    ])
  };
}

/** 三宫格 */
function threeGrid() {
  const cards = [
    { title: '数码好物', price: '低至 ¥999', img: 3 },
    { title: '潮流穿搭', price: '低至 ¥199', img: 7 },
    { title: '品质家居', price: '低至 ¥99', img: 8 }
  ];
  const defs = [];
  cards.forEach((c, i) => {
    const x = i * 417;
    defs.push(['shape', { name: `卡片${i + 1}`, x, y: 0, w: 392, h: 400, bgColor: '#ffffff', radius: 12, shadow: 'card', link: '/goodsList' }]);
    defs.push(['image', { name: `卡片${i + 1}图片`, x: x + 46, y: 24, w: 300, h: 260, src: goodsImg(c.img), fit: 'contain', link: '/goodsList' }]);
    defs.push(['text', { name: `卡片${i + 1}标题`, x: x + 24, y: 300, w: 344, h: 36, content: c.title, fontSize: 24, fontWeight: 700, align: 'center' }]);
    defs.push(['text', { name: `卡片${i + 1}价格`, x: x + 24, y: 344, w: 344, h: 30, content: c.price, fontSize: 18, color: '#ef4444', align: 'center', fontWeight: 500 }]);
  });
  return { height: 400, background: { color: '', image: '', fit: 'cover' }, elements: build(defs) };
}

/** 标题装饰 */
function titleDecor() {
  return {
    height: 100,
    background: { color: '', image: '', fit: 'cover' },
    elements: build([
      ['line', { name: '左横线', x: 333, y: 30, w: 160, h: 12, color: '#fca5a5', lineWidth: 2 }],
      ['icon', { name: '左装饰', x: 503, y: 18, w: 36, h: 36, content: '✦', fontSize: 24, color: '#ef4444' }],
      ['text', { name: '标题', x: 543, y: 14, w: 140, h: 44, content: '精选好物', fontSize: 30, fontWeight: 700, align: 'center', color: '#111827' }],
      ['icon', { name: '右装饰', x: 687, y: 18, w: 36, h: 36, content: '✦', fontSize: 24, color: '#ef4444' }],
      ['line', { name: '右横线', x: 733, y: 30, w: 160, h: 12, color: '#fca5a5', lineWidth: 2 }],
      ['text', { name: '副标题', x: 413, y: 62, w: 400, h: 26, content: '品质甄选 · 每日上新', fontSize: 15, color: '#9ca3af', align: 'center' }]
    ])
  };
}

/** 品牌专区 */
function brandZone() {
  const defs = [
    ['image', { name: '品牌主图', x: 0, y: 0, w: 400, h: 420, src: `${OSS}/banner-floor/floor_banner_1.png`, fit: 'cover', radius: 12, link: '/goodsList' }],
    ['shape', { name: '主图遮罩', x: 0, y: 300, w: 400, h: 120, bgColor: 'rgba(15, 23, 42, 0.45)', radius: 12 }],
    ['text', { name: '专区标题', x: 28, y: 318, w: 344, h: 44, content: '品牌专区', fontSize: 32, color: '#ffffff', fontWeight: 700 }],
    ['text', { name: '专区副标题', x: 28, y: 364, w: 344, h: 30, content: '大牌正品 · 官方授权', fontSize: 16, color: '#e2e8f0' }]
  ];
  for (let i = 0; i < 6; i += 1) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 420 + col * 274;
    const y = row * 218;
    defs.push(['shape', { name: `品牌卡片${i + 1}`, x, y, w: 258, h: 202, bgColor: '#f8fafc', radius: 12, link: '/goodsList' }]);
    defs.push(['image', { name: `品牌商品${i + 1}`, x: x + 59, y: y + 16, w: 140, h: 140, src: goodsImg(i + 1), fit: 'contain' }]);
    defs.push(['text', { name: `品牌名称${i + 1}`, x: x + 16, y: y + 162, w: 226, h: 28, content: `品牌好物 ${i + 1}`, fontSize: 16, align: 'center', fontWeight: 500 }]);
  }
  return { height: 420, background: { color: '', image: '', fit: 'cover' }, elements: build(defs) };
}

/** 优惠券引导 */
function couponGuide() {
  const coupons = [
    { amount: '¥50', rule: '满 299 可用' },
    { amount: '¥100', rule: '满 599 可用' },
    { amount: '¥200', rule: '满 1299 可用' }
  ];
  const defs = [
    ['text', { name: '标题', x: 32, y: 40, w: 240, h: 48, content: '领券中心', fontSize: 34, fontWeight: 700, color: '#9a3412' }],
    ['text', { name: '副标题', x: 32, y: 92, w: 240, h: 28, content: '先领券 再购物 更划算', fontSize: 16, color: '#c2410c' }]
  ];
  coupons.forEach((c, i) => {
    const x = 296 + i * 310;
    defs.push(['shape', { name: `优惠券${i + 1}`, x, y: 20, w: 290, h: 120, bgColor: '#ef4444', radius: 12, shadow: 'soft', link: '/couponCenter' }]);
    defs.push(['text', { name: `券面额${i + 1}`, x: x + 20, y: 34, w: 150, h: 56, content: c.amount, fontSize: 42, color: '#ffffff', fontWeight: 700 }]);
    defs.push(['text', { name: `使用门槛${i + 1}`, x: x + 20, y: 96, w: 150, h: 26, content: c.rule, fontSize: 15, color: '#fee2e2' }]);
    defs.push(['button', { name: `领取按钮${i + 1}`, x: x + 176, y: 60, w: 96, h: 38, content: '立即领取', fontSize: 15, color: '#ef4444', bgColor: '#ffffff', radius: 19, fontWeight: 700, link: '/couponCenter' }]);
  });
  return { height: 160, background: { color: '#fff7ed', image: '', fit: 'cover' }, elements: build(defs) };
}

/** 新品预告 */
function newArrival() {
  return {
    height: 380,
    background: { color: '#0f172a', image: '', fit: 'cover' },
    elements: build([
      ['text', { name: '英文标签', x: 80, y: 70, w: 300, h: 30, content: 'NEW ARRIVAL', fontSize: 18, color: '#38bdf8', fontWeight: 700 }],
      ['text', { name: '主标题', x: 80, y: 108, w: 560, h: 64, content: '新品首发 抢先预约', fontSize: 48, color: '#ffffff', fontWeight: 700, lineHeight: 1.2 }],
      ['line', { name: '分隔线', x: 80, y: 184, w: 120, h: 12, color: '#38bdf8', lineWidth: 4 }],
      ['text', { name: '开售时间', x: 80, y: 208, w: 500, h: 34, content: '12.12 20:00 准时开售 · 预约享首发礼', fontSize: 20, color: '#cbd5e1' }],
      ['button', { name: '预约按钮', x: 80, y: 268, w: 180, h: 50, content: '预约提醒', fontSize: 18, color: '#0f172a', bgColor: '#38bdf8', radius: 25, fontWeight: 700, link: '/goodsList' }],
      ['shape', { name: '商品底板1', x: 700, y: 50, w: 220, h: 280, bgColor: '#1e293b', radius: 16, shadow: 'strong' }],
      ['image', { name: '新品1', x: 720, y: 80, w: 180, h: 220, src: goodsImg(3), fit: 'contain' }],
      ['shape', { name: '商品底板2', x: 950, y: 50, w: 220, h: 280, bgColor: '#1e293b', radius: 16, shadow: 'strong' }],
      ['image', { name: '新品2', x: 970, y: 80, w: 180, h: 220, src: goodsImg(4), fit: 'contain' }]
    ])
  };
}

/** 内置模板列表：key 唯一标识，label 按钮文案，create 生成模板数据 */
export const FREE_LAYOUT_TEMPLATES = [
  { key: 'promoBanner', label: '大促横幅', create: promoBanner },
  { key: 'threeGrid', label: '三宫格', create: threeGrid },
  { key: 'titleDecor', label: '标题装饰', create: titleDecor },
  { key: 'brandZone', label: '品牌专区', create: brandZone },
  { key: 'couponGuide', label: '优惠券引导', create: couponGuide },
  { key: 'newArrival', label: '新品预告', create: newArrival }
];
