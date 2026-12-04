// === Module 7046: ? ===

// Module 7046
import _mod19 from "module_19" /* 19 */;
import _modDef7029 from "module_7029" /* 7029 */;
import _mod7041 from "module_7041" /* 7041 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7029;
        previousViewTag.previousViewTag = tmp4(_mod7041.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}