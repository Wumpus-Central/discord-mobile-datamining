// _runtime/metro/01597__.js
import NOT_INITIALIZED_ERROR from "../01530_NOT_INITIALIZED_ERROR.js";
import noop from "00019__.js";

require = arg1;

export function useNavigationContainerRef() {
  const ref = noop.useRef(null);
  if (null == ref.current) {
    ref.current = NOT_INITIALIZED_ERROR.createNavigationContainerRef();
  }
  return ref.current;
}
