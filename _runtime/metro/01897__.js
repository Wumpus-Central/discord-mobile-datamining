// === Module 1897: ? ===

// Module 1897
import _mod1833 from "module_1833" /* 1833 */;
import _slicedToArray from "module_32" /* 32 */;

require = fn;
const noop = fn(19);
({ useEffect: c3, useState: closure_4 } = noop);

export function useSharedValue(point) {
  closure_0 = point;
  const first = _slicedToArray(closure_4(() => {
    let tmpResult = closure_0;
    if (typeof closure_0 === "function") {
      tmpResult = tmp();
    }
    return _mod1833.makeMutable(tmpResult);
  }), 1)[0];
  items = [first];
  closure_3(() => () => {
    closure_0(first[3]).cancelAnimation(closure_1_1);
  }, items);
  return first;
}