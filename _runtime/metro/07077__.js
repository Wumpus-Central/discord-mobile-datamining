// === Module 7077: ? ===

// Module 7077
import _mod19 from "module_19" /* 19 */;
import _modDef7060 from "module_7060" /* 7060 */;
import _mod7072 from "module_7072" /* 7072 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7060;
        previousViewTag.previousViewTag = tmp4(_mod7072.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}