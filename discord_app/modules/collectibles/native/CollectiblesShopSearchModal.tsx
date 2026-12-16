// === Module 18203: CollectiblesShopSearchModal ===

// Module 18203 (CollectiblesShopSearchModal)
import CollectiblesShopSearchActionCreatorsDefault from "CollectiblesShopSearchActionCreators" /* 18202 */;
import CollectiblesShopSearchDefault from "CollectiblesShopSearch" /* 18204 */;
import noop from "module_19" /* 19 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchModal.tsx");

export default function _default() {
  isMobileShopSearchEnabled = isMobileShopSearchEnabled(18201).useIsMobileShopSearchEnabled("collectibles_shop_search_screen", { autoTrackExposure: false });
  items = [isMobileShopSearchEnabled];
  const effect = noop.useEffect(() => {
    if (!isMobileShopSearchEnabled) {
      CollectiblesShopSearchActionCreatorsDefault.close();
    }
  }, items);
  let tmp4 = null;
  if (isMobileShopSearchEnabled) {
    tmp4 = jsx(CollectiblesShopSearchDefault, {});
  }
  return tmp4;
};