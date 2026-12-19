// === Module 7144: ? ===

// Module 7144
import _mod19 from "module_19" /* 19 */;
import _modDef7127 from "module_7127" /* 7127 */;
import _mod7139 from "module_7139" /* 7139 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7127;
        previousViewTag.previousViewTag = tmp4(_mod7139.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}