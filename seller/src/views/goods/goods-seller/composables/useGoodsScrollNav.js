/**
 * 商家端商品发布页（goodsOperationSec）分区锚点导航与滚动联动 Composable。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
import { nextTick, onBeforeUnmount, ref } from "vue";

export function useGoodsScrollNav({ sectionTabs, editorRef, introEditorRef, onResizeEditors }) {
  const activeTab = ref("basic");
  const scrollingByClick = ref(false);
  const rootEl = ref(null);
  const sectionNav = ref(null);

  let scrollParent = null;
  let onPublishScrollHandler = null;
  let scrollTick = false;
  let scrollClickTimer = null;

  /** 切到图文区时通知富文本编辑器重算尺寸 */
  function handleTabChange(name) {
    if (name !== "specs") {
      return;
    }
    nextTick(() => {
      if (typeof onResizeEditors === "function") {
        onResizeEditors();
        return;
      }
      editorRef?.value?.getEditor?.()?.dispatch?.("ResizeEditor");
      introEditorRef?.value?.getEditor?.()?.dispatch?.("ResizeEditor");
    });
  }

  /** 获取当前发布页外层滚动容器 */
  function getScrollParent() {
    const container = document.querySelector(".single-page-con");
    if (container) return container;

    let node = rootEl.value && rootEl.value.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const style = window.getComputedStyle(node);
      if (
        (style.overflowY === "auto" || style.overflowY === "scroll") &&
        node.scrollHeight > node.clientHeight
      ) {
        return node;
      }
      node = node.parentElement;
    }
    return document.scrollingElement || document.documentElement || document.body || window;
  }

  /** 根据当前滚动位置同步高亮导航 Tab */
  function syncActiveTabByScroll() {
    const scroller = scrollParent || getScrollParent();
    if (!scroller) return;

    const scrollTop = scroller.scrollTop !== undefined ? scroller.scrollTop : window.scrollY;
    const clientHeight = scroller.clientHeight || window.innerHeight;
    const scrollHeight = scroller.scrollHeight || document.documentElement.scrollHeight;
    if (scrollTop + clientHeight >= scrollHeight - 30 && sectionTabs.value.length > 0) {
      const lastTab = sectionTabs.value[sectionTabs.value.length - 1].name;
      if (activeTab.value !== lastTab) {
        activeTab.value = lastTab;
        handleTabChange(lastTab);
      }
      return;
    }

    const navHeight = (sectionNav.value && sectionNav.value.offsetHeight) || 56;
    const scrollerTop = scroller.getBoundingClientRect ? scroller.getBoundingClientRect().top : 0;
    const marker = scrollerTop + navHeight + 20;

    let current = sectionTabs.value[0]?.name || "basic";
    sectionTabs.value.forEach((tab) => {
      const el = document.getElementById(`goods-section-${tab.name}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = tab.name;
        }
      }
    });
    if (activeTab.value !== current) {
      activeTab.value = current;
      handleTabChange(current);
    }
  }

  function onPublishScroll() {
    if (scrollingByClick.value || scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      scrollTick = false;
      syncActiveTabByScroll();
    });
  }

  /** 绑定滚动监听 */
  function bindPublishScroll() {
    unbindPublishScroll();
    scrollParent = getScrollParent();
    onPublishScrollHandler = () => onPublishScroll();
    if (scrollParent && scrollParent.addEventListener) {
      scrollParent.addEventListener("scroll", onPublishScrollHandler, { passive: true });
    }
    window.addEventListener("scroll", onPublishScrollHandler, { passive: true, capture: true });
  }

  /** 解绑滚动监听 */
  function unbindPublishScroll() {
    if (scrollParent && onPublishScrollHandler && scrollParent.removeEventListener) {
      scrollParent.removeEventListener("scroll", onPublishScrollHandler);
    }
    if (onPublishScrollHandler) {
      window.removeEventListener("scroll", onPublishScrollHandler, { capture: true });
    }
    scrollParent = null;
  }

  /** 返回分区序号 */
  function sectionNo(name) {
    const index = sectionTabs.value.findIndex((tab) => tab.name === name);
    return index >= 0 ? index + 1 : "";
  }

  /** 点击锚点或校验失败时平滑滚动至对应分区 */
  function jumpToTab(name) {
    activeTab.value = name;
    scrollingByClick.value = true;
    handleTabChange(name);
    nextTick(() => {
      const el = document.getElementById(`goods-section-${name}`);
      const scroller = scrollParent || getScrollParent();
      if (!el) {
        scrollingByClick.value = false;
        return;
      }
      const navHeight = (sectionNav.value && sectionNav.value.offsetHeight) || 56;
      if (
        scroller &&
        scroller.getBoundingClientRect &&
        scroller !== window &&
        scroller !== document.body &&
        scroller !== document.documentElement
      ) {
        const top =
          el.getBoundingClientRect().top -
          scroller.getBoundingClientRect().top +
          scroller.scrollTop -
          navHeight -
          8;
        scroller.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - navHeight - 8;
        window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
      }
      window.clearTimeout(scrollClickTimer);
      scrollClickTimer = window.setTimeout(() => {
        scrollingByClick.value = false;
      }, 600);
    });
  }

  onBeforeUnmount(() => {
    window.clearTimeout(scrollClickTimer);
    unbindPublishScroll();
  });

  return {
    activeTab,
    rootEl,
    sectionNav,
    sectionNo,
    handleTabChange,
    jumpToTab,
    bindPublishScroll,
    unbindPublishScroll,
  };
}
