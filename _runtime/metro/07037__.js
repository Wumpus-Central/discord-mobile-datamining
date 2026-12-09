// === Module 7037: ? ===

// Module 7037
import _mod19 from "module_19" /* 19 */;
import _modDef7020 from "module_7020" /* 7020 */;
import _mod7032 from "module_7032" /* 7032 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7020;
        previousViewTag.previousViewTag = tmp4(_mod7032.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}