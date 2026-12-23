// _runtime/metro/01623__.js
import equalDefault from "../01585_equal.js";
import noop from "00019__.js";

export function useDeepStableValue(current) {
  const ref = noop.useRef(current);
  if (!equalDefault(ref.current, current)) {
    ref.current = current;
  }
  return ref.current;
}
