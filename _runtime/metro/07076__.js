// === Module 7076: ? ===

// Module 7076
import _mod19 from "module_19" /* 19 */;
import _modDef7059 from "module_7059" /* 7059 */;
import _mod7071 from "module_7071" /* 7071 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7059;
        previousViewTag.previousViewTag = tmp4(_mod7071.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}