// === Module 6976: ? ===

// Module 6976
import _mod19 from "module_19" /* 19 */;
import _modDef6959 from "module_6959" /* 6959 */;
import _mod6971 from "module_6971" /* 6971 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef6959;
        previousViewTag.previousViewTag = tmp4(_mod6971.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}