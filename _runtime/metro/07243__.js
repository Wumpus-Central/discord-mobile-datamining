// === Module 7243: ? ===

// Module 7243
import _mod19 from "module_19" /* 19 */;
import _modDef7226 from "module_7226" /* 7226 */;
import _mod7238 from "module_7238" /* 7238 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7226;
        previousViewTag.previousViewTag = tmp4(_mod7238.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}