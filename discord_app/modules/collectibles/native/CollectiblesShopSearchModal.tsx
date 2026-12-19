// === Module 18411: CollectiblesShopSearchModal ===

// Module 18411 (CollectiblesShopSearchModal)
import CollectiblesShopSearchActionCreatorsDefault from "CollectiblesShopSearchActionCreators" /* 18410 */;
import CollectiblesShopSearchDefault from "CollectiblesShopSearch" /* 18412 */;
import noop from "module_19" /* 19 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchModal.tsx");

export default function _default(shopSessionId) {
  let isMobileShopSearchEnabled;
  isMobileShopSearchEnabled = isMobileShopSearchEnabled(18409).useIsMobileShopSearchEnabled("collectibles_shop_search_screen", { autoTrackExposure: false });
  items = [isMobileShopSearchEnabled];
  const effect = noop.useEffect(() => {
    if (!isMobileShopSearchEnabled) {
      CollectiblesShopSearchActionCreatorsDefault.close();
    }
  }, items);
  let tmp4 = null;
  if (isMobileShopSearchEnabled) {
    const obj2 = { shopSessionId: shopSessionId.shopSessionId };
    tmp4 = jsx(CollectiblesShopSearchDefault, { shopSessionId: shopSessionId.shopSessionId });
  }
  return tmp4;
};