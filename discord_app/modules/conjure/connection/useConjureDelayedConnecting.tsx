// === Module 19695: useConjureDelayedConnecting ===

// Module 19695 (useConjureDelayedConnecting)
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/connection/useConjureDelayedConnecting.tsx");

export default function useConjureDelayedConnecting(arg0) {
  closure_0 = arg0;
  const tmp = _slicedToArray(noop.useState(false), 2);
  closure_1 = tmp2;
  const tmp3 = _slicedToArray(noop.useState(arg0), 2);
  if (tmp3[0] !== arg0) {
    tmp3[1](arg0);
    if ("connecting" !== arg0) {
      tmp2(false);
    }
  }
  items = [arg0];
  const effect = noop.useEffect(() => {
    if ("connecting" === timeout) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => closure_1_1(true), 1500);
      return () => clearTimeout(closure_0);
    }
  }, items);
  return "connecting" === arg0 && tmp[0];
};