// === Module 7172: ? ===

// Module 7172
import _mod19 from "module_19" /* 19 */;
import _modDef7155 from "module_7155" /* 7155 */;
import _mod7167 from "module_7167" /* 7167 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7155;
        previousViewTag.previousViewTag = tmp4(_mod7167.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}