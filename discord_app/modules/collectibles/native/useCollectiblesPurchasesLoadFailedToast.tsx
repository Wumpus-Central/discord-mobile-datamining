// discord_app/modules/collectibles/native/useCollectiblesPurchasesLoadFailedToast.tsx
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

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
}
