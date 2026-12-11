// === Module 7071: ? ===

// Module 7071
import _mod19 from "module_19" /* 19 */;
import _modDef7054 from "module_7054" /* 7054 */;
import _mod7066 from "module_7066" /* 7066 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7054;
        previousViewTag.previousViewTag = tmp4(_mod7066.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}