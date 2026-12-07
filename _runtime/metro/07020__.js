// === Module 7020: ? ===

// Module 7020
import _mod19 from "module_19" /* 19 */;
import _modDef7003 from "module_7003" /* 7003 */;
import _mod7015 from "module_7015" /* 7015 */;

_mod19.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const previousViewTag = current;
  items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      previousViewTag.viewRef = viewRef;
      if (-1 === previousViewTag.previousViewTag) {
        const tmp4 = _modDef7003;
        previousViewTag.previousViewTag = tmp4(_mod7015.resolveHostInstance(previousViewTag.viewRef));
      }
      if (!previousViewTag.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}