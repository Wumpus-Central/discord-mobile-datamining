// === Module 19525: useIsConjureAccessRefused ===

// Module 19525 (useIsConjureAccessRefused)
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/connection/useIsConjureAccessRefused.tsx");

export default function useIsConjureAccessRefused(arg0) {
  _require = arg0;
  items = [ConjureConnectionStore, AuthenticationStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(items, () => {
    let isAccessRefusedResult = null != closure_0;
    if (isAccessRefusedResult) {
      isAccessRefusedResult = ConjureConnectionStore.isAccessRefused(tmp, AuthenticationStore.getId());
    }
    return isAccessRefusedResult;
  }, items1);
};