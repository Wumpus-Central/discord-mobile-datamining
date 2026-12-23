// === Module 7242: ? ===

// Module 7242
import _mod19 from "module_19" /* 19 */;
import _modDef7225 from "module_7225" /* 7225 */;
import _mod7237 from "module_7237" /* 7237 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7225;
        previousViewTag.previousViewTag = tmp4(_mod7237.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}