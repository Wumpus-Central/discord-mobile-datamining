// === Module 7023: ? ===

// Module 7023
import _mod19 from "module_19" /* 19 */;
import _modDef7006 from "module_7006" /* 7006 */;
import _mod7018 from "module_7018" /* 7018 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7006;
        previousViewTag.previousViewTag = tmp4(_mod7018.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}