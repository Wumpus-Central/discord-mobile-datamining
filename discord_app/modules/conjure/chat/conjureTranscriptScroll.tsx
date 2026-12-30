// === Module 19723: conjureTranscriptScroll ===

// Module 19723 (conjureTranscriptScroll)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/chat/conjureTranscriptScroll.tsx");

export const AUTOSCROLL_THRESHOLD = 0.2;
export function isNearBottom(current) {
  const viewportHeight = current.viewportHeight;
  return current.contentHeight - current.offsetY - viewportHeight <= 0.2 * viewportHeight;
}
export function keepsBottomOnShrink(current, height, current2) {
  let tmp = null != current;
  if (tmp) {
    tmp = height < current;
  }
  if (tmp) {
    tmp = null != current2;
  }
  if (tmp) {
    const viewportHeight = current2.viewportHeight;
    tmp = current2.contentHeight - current2.offsetY - viewportHeight <= 0.2 * viewportHeight;
  }
  return tmp;
}
export function decideConjureTranscriptReveal(metrics) {
  ({ rowCount, hasOptimisticRows } = metrics);
  ({ measuredRowCount, historySettled } = metrics);
  if (hasOptimisticRows === undefined) {
    hasOptimisticRows = false;
  }
  metrics = metrics.metrics;
  if (historySettled) {
    let str3 = "reveal";
    if (0 !== rowCount) {
      let str5 = "wait";
      if (null != metrics) {
        str5 = "wait";
        if (measuredRowCount === rowCount) {
          let str6 = "scroll-then-confirm";
          if (metrics.contentHeight - metrics.offsetY - metrics.viewportHeight <= 16) {
            str6 = "reveal";
          }
          str5 = str6;
        }
      }
      str3 = str5;
    }
    let str = str3;
  } else {
    str = "wait";
  }
  return str;
}