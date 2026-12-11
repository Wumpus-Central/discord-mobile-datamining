// === Module 16559: useCollectiblesPurchasesLoadFailedToast ===

// Module 16559 (useCollectiblesPurchasesLoadFailedToast)
import ToastUtils from "ToastUtils" /* 5952 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesPurchasesLoadFailedToast.tsx");

export default function useCollectiblesPurchasesLoadFailedToast(arg0) {
  const current = tmp;
  noop.useRef(null != arg0);
  items = [null != arg0];
  const effect = noop.useEffect(() => {
    let tmp2 = current;
    if (current) {
      tmp2 = !ref.current;
    }
    if (tmp2) {
      const result = ToastUtils.presentCollectiblesPurchasesLoadFailed();
    }
    ref.current = current;
  }, items);
};