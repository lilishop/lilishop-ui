/** 客户分类编辑抽屉的未保存保护与错误焦点恢复。@author Bulbasaur @since 2026-11-29 */
import { onBeforeUnmount, onMounted, nextTick } from "vue";
import { onBeforeRouteLeave } from "vue-router";
import { ElMessageBox } from "element-plus";

/** 仅在当前抽屉有未保存修改时确认离开，保留提交期间的结果反馈。 */
export function useClassificationDraft(active, dirty, busy) {
  let confirming = false;
  /** 路由离开与抽屉关闭共用同一确认入口。 */
  async function canLeave() {
    if (!active.value) return true;
    if (busy.value || confirming) return false;
    if (!dirty.value) return true;
    confirming = true;
    try {
      await ElMessageBox.confirm("当前修改尚未保存，离开后需要重新填写。", "放弃未保存的修改？", {
        confirmButtonText: "放弃修改", cancelButtonText: "继续编辑", type: "warning", distinguishCancelAndClose: true,
      });
      return true;
    } catch { return false; }
    finally { confirming = false; }
  }
  /** 浏览器刷新或关闭时使用原生未保存提示。 */
  function beforeUnload(event) {
    if (active.value && (dirty.value || busy.value)) { event.preventDefault(); event.returnValue = ""; }
  }
  onMounted(() => window.addEventListener("beforeunload", beforeUnload));
  onBeforeUnmount(() => window.removeEventListener("beforeunload", beforeUnload));
  onBeforeRouteLeave(canLeave);
  return canLeave;
}

/** 表单校验失败后，将焦点移到第一个错误输入；不抢占其他异步操作焦点。 */
export async function focusClassificationError(form) {
  await nextTick();
  form?.$el?.querySelector(".is-error input, .is-error [role='combobox'], .is-error textarea")?.focus();
}
