// === Module 7044: ? ===

// Module 7044
import _mod19 from "module_19" /* 19 */;
import _modDef7027 from "module_7027" /* 7027 */;
import _mod7039 from "module_7039" /* 7039 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7027;
        previousViewTag.previousViewTag = tmp4(_mod7039.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}