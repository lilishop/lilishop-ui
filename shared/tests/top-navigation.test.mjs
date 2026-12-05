/**
 * 顶部导航回归（Vitest + @vue/test-utils）：真实组件挂载、站内外链接、高亮隔离及旧配置兼容。
 * 替代原手写正则/编译脚本 test-top-navigation.cjs。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createRouter, createMemoryHistory } from 'vue-router';
import {
  navigationTarget,
  activeNavigationIndex,
  navigationSize,
} from '../top-navigation.js';
import TopNav from '../../buyer/src/components/indexDecorate/components/TopNav.vue';
import TplTopNav from '../../manager/src/views/page-decoration/pc/template/TplTopNav.vue';
import PanelCategoryNav from '../../manager/src/views/page-decoration/pc/config-panel/PanelCategoryNav.vue';
import {
  COMPONENT_DEFINITIONS,
  createComponent,
  createRow,
} from '../../manager/src/views/page-decoration/pc/config.js';

/**
 * 在真实内存路由下挂载买家端 TopNav 或管理端 TplTopNav
 * @param {object} component Vue 组件定义
 * @param {Record<string, unknown>} options 导航配置项
 * @param {string} [url='/'] 初始路由地址
 */
async function mountNav(component, options, url = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  });
  await router.push(url);
  await router.isReady();
  return mount(component, {
    props: { options },
    global: { plugins: [router] },
  });
}

describe('顶部导航公共规则与双端组件', () => {
  it('非法协议、协议相对地址与空链接不生成入口，合法 HTTPS 和站内路径可用', () => {
    for (const value of [
      '',
      null,
      'javascript:alert(1)',
      'data:text/html,test',
      '//example.com',
      '/\\example.com',
      'https://user:secret@example.com',
      'https://',
    ]) {
      expect(navigationTarget(value)).toBeNull();
    }
    expect(navigationTarget(' /goodsList?categoryId=1 ')).toEqual({
      url: '/goodsList?categoryId=1',
      external: false,
    });
    expect(navigationTarget('https://example.com/a')).toEqual({
      url: 'https://example.com/a',
      external: true,
    });
  });

  it('买家端过滤隐藏项，空地址不回首页，外链新窗口安全打开，分类查询独立高亮', async () => {
    const wrapper = await mountNav(
      TopNav,
      {
        navItems: [
          { title: '分类一', url: '/goodsList?categoryId=1' },
          { title: '分类二', url: '/goodsList?categoryId=2' },
          { title: '首页', url: '/' },
          { title: '隐藏导航', url: '/', visible: false },
          { title: '未配置' },
          { title: '外部入口', url: 'https://example.com', newWindow: true },
          { title: '站内新窗口', url: '/coupon', newWindow: true },
        ],
      },
      '/goodsList?categoryId=2&page=3',
    );

    expect(wrapper.text()).not.toContain('隐藏导航');

    const disabledSpan = wrapper.find('span.navigation-link.is-disabled');
    expect(disabledSpan.exists()).toBe(true);
    expect(disabledSpan.text().trim()).toBe('未配置');

    const activeLinks = wrapper.findAll('a[aria-current="page"]');
    expect(activeLinks).toHaveLength(1);
    expect(activeLinks[0].classes()).toContain('is-current');
    expect(activeLinks[0].text().trim()).toBe('分类二');

    const externalLink = wrapper.find('a[href="https://example.com"]');
    expect(externalLink.exists()).toBe(true);
    expect(externalLink.attributes('target')).toBe('_blank');
    expect(externalLink.attributes('rel')).toBe('noopener noreferrer');

    const internalNewTab = wrapper.find('a[href="/coupon"]');
    expect(internalNewTab.exists()).toBe(true);
    expect(internalNewTab.attributes('target')).toBe('_blank');
    expect(internalNewTab.attributes('rel')).toBe('noopener noreferrer');
    expect(internalNewTab.text().trim()).toBe('站内新窗口');
  });

  it('通用入口、具体分类和重复链接同时存在时，只高亮条件最具体的第一项', async () => {
    const wrapper = await mountNav(
      TopNav,
      {
        navItems: [
          { title: '全部商品', url: '/goodsList' },
          { title: '分类二', url: '/goodsList?categoryId=2' },
          { title: '重复分类二', url: '/goodsList?categoryId=2' },
          { title: '分类二的热销商品', url: '/goodsList?categoryId=2&sort=hot' },
        ],
      },
      '/goodsList/?categoryId=2&sort=hot&page=3',
    );

    const activeLinks = wrapper.findAll('[aria-current="page"]');
    expect(activeLinks).toHaveLength(1);
    expect(activeLinks[0].text().trim()).toBe('分类二的热销商品');

    expect(
      activeNavigationIndex(
        [
          { path: '/topic', query: { id: '1' } },
          { path: '/topic', query: { id: '1' }, hash: '#details' },
          { path: '/topic', query: { id: '1' }, hash: '#details' },
        ],
        { path: '/topic', query: { id: '1' }, hash: '#details' },
      ),
    ).toBe(1);
  });

  it('异常布局数据采用默认值或范围边界，全隐藏时买家端不输出导航占位', async () => {
    const wrapper = await mountNav(TopNav, {
      fontSize: 'invalid',
      gap: -100,
      height: 9999,
      navItems: [{ title: '首页', url: '/' }],
    });
    const style = wrapper.find('nav').attributes('style') || '';
    expect(style).toContain('font-size: 16px');
    expect(style).toContain('--nav-gap: 8px');
    expect(style).toContain('height: 96px');
    expect(navigationSize(null, 48, 40, 96)).toBe(48);
    expect(navigationSize(Infinity, 48, 40, 96)).toBe(48);

    const hiddenWrapper = await mountNav(TopNav, {
      navItems: [{ title: '隐藏', visible: false }],
    });
    expect(hiddenWrapper.find('nav').exists()).toBe(false);
  });

  it('装修预览使用相同文案与样式，但不渲染可跳转链接；全隐藏时有编辑提示', async () => {
    const wrapper = await mountNav(TplTopNav, {
      height: 60,
      fontSize: 18,
      gap: 40,
      navItems: [{ title: '领券中心', url: '/coupon' }],
    });
    expect(wrapper.text()).toContain('领券中心');
    expect(wrapper.find('nav').attributes('style')).toContain('height: 60px');
    expect(wrapper.find('a').exists()).toBe(false);

    const emptyPreview = await mountNav(TplTopNav, {
      navItems: [{ title: '隐藏', visible: false }],
    });
    expect(emptyPreview.text()).toContain('请在业务配置中添加');
  });

  it('公共配置面板保留旧类目增删排序，新增顶部导航为空链接，选择取消不修改数据', () => {
    /** 挂载真实 PanelCategoryNav 并注入可控链接选择器 */
    function mountPanel(topNavigation) {
      let pickerCallback = null;
      const options = { navItems: [] };
      const wrapper = mount(PanelCategoryNav, {
        props: {
          topNavigation,
          component: { id: 'nav-1', type: topNavigation ? 'topNav' : 'categoryNav' },
          options,
        },
        global: {
          provide: {
            openLinkPicker: vi.fn((fn) => {
              pickerCallback = fn;
            }),
            openImagePicker: vi.fn(),
          },
          stubs: {
            'el-button': true,
            'el-input': true,
            'el-input-number': true,
            'el-color-picker': true,
            'el-switch': true,
            'el-icon': true,
            'el-divider': true,
            'el-tooltip': true,
            'el-slider': true,
          },
        },
      });
      return {
        options,
        vm: wrapper.vm,
        triggerPicker: (payload) => pickerCallback(payload),
      };
    }

    const oldPanel = mountPanel(false);
    oldPanel.vm.handleAddItem();
    expect(oldPanel.options.navItems[0].url).toBe('/goodsList?categoryId=1');

    const current = mountPanel(true);
    current.vm.handleAddItem();
    current.vm.handleAddItem();
    const item = current.options.navItems[0];
    expect(item.url).toBe('');
    expect(current.vm.navigationIssue(item)).toContain('未配置链接');
    expect(current.vm.navigationIssue({ title: '', url: '/' })).toContain('空名称不会展示');
    expect(current.vm.navigationIssue({ title: '危险地址', url: 'javascript:alert(1)' })).toContain('链接无效');
    expect(current.vm.navigationIssue({ title: '隐藏入口', visible: false })).toContain('已隐藏');

    current.vm.moveItem(0, -1);
    expect(current.options.navItems[0]).toBe(item);
    current.vm.moveItem(0, 1);
    expect(current.options.navItems[1]).toBe(item);

    const before = JSON.stringify(item);
    current.vm.handleSetLink(item);
    expect(JSON.stringify(item)).toBe(before);

    current.triggerPicker({ url: '/coupon', title: '领券中心' });
    expect(item.url).toBe('/coupon');
    expect(item.title).toBe('新导航1');

    for (const [raw, expected] of [
      [{ ___type: 'goods', id: 'sku1', goodsId: 'g1' }, '/goodsDetail?skuId=sku1&goodsId=g1'],
      [{ ___type: 'category', id: '3', allId: '1,2,3' }, '/goodsList?categoryId=1,2,3'],
      [{ ___type: 'shops', id: 'store1' }, '/merchant?id=store1'],
      [{ ___type: 'pages', id: 'article1' }, '/article?id=article1'],
      [{ ___type: 'special', id: 'topic1' }, '/topic?id=topic1'],
      [{ ___type: 'other', originalType: 'point' }, '/PointMall'],
    ]) {
      current.vm.handleSetLink(item);
      current.triggerPicker({ url: '/incorrect-legacy-path', raw });
      expect(item.url).toBe(expected);
    }
  });

  it('配置独立保存并回显，新增实例不共享数组，原类目定义仍可使用', () => {
    const def = COMPONENT_DEFINITIONS.find((item) => item.type === 'topNav');
    const first = createComponent(def);
    const second = createComponent(def);
    first.options.navItems[0].visible = false;
    expect(second.options.navItems[0].visible).toBe(true);

    const row = createRow(first);
    expect(row.rowStyle.height).toBe('');
    expect(JSON.parse(JSON.stringify(row)).components[0]).toEqual(first);

    const old = COMPONENT_DEFINITIONS.find((item) => item.type === 'categoryNav');
    expect(old.defaultOptions.navItems[0].title).toBe('应急救援');
    expect(createComponent(old).type).toBe('categoryNav');
  });
});
