// === Module 5357: ? ===

// Module 5357
import _mod19 from "module_19" /* 19 */;
import _modDef5340 from "module_5340" /* 5340 */;
import _mod5352 from "module_5352" /* 5352 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef5340;
        previousViewTag.previousViewTag = tmp4(_mod5352.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}