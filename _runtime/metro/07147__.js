// === Module 7147: ? ===

// Module 7147
import _mod19 from "module_19" /* 19 */;
import _modDef7130 from "module_7130" /* 7130 */;
import _mod7142 from "module_7142" /* 7142 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7130;
        previousViewTag.previousViewTag = tmp4(_mod7142.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}