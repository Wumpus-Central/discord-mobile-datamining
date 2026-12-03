// === Module 1527: ? ===

// Module 1527
import noop from "module_19" /* 19 */;


export function useLazyValue(fn) {
  const ref = noop.useRef(undefined);
  if (undefined === ref.current) {
    ref.current = fn();
  }
  return ref.current;
}