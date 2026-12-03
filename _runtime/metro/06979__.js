// === Module 6979: ? ===

// Module 6979
import _mod19 from "module_19" /* 19 */;
import _modDef6962 from "module_6962" /* 6962 */;
import _mod6974 from "module_6974" /* 6974 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef6962;
        previousViewTag.previousViewTag = tmp4(_mod6974.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}