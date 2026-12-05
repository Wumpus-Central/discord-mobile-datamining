// === Module 7019: ? ===

// Module 7019
import _mod19 from "module_19" /* 19 */;
import _modDef7002 from "module_7002" /* 7002 */;
import _mod7014 from "module_7014" /* 7014 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7002;
        previousViewTag.previousViewTag = tmp4(_mod7014.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}