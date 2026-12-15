// === Module 7141: ? ===

// Module 7141
import _mod19 from "module_19" /* 19 */;
import _modDef7124 from "module_7124" /* 7124 */;
import _mod7136 from "module_7136" /* 7136 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7124;
        previousViewTag.previousViewTag = tmp4(_mod7136.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}