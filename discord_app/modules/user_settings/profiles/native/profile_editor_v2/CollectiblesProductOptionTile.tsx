// === Module 15286: CollectiblesProductOptionTile ===

// Module 15286 (CollectiblesProductOptionTile)
import initialize from "initialize" /* 504 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2183 */;
import CollectiblesUtils from "CollectiblesUtils" /* 8534 */;
import CollectiblesOptionTile from "CollectiblesOptionTile" /* 8915 */;
import useCollectiblesDataDefault from "useCollectiblesData" /* 8919 */;
import noop from "module_19" /* 19 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesProductOptionTile.tsx");

export function CollectiblesProductOptionTile(skuId) {
  const merged = Object.assign(skuId, Object.assign({ skuId: 0 }));
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const canUseCollectiblesResult = PremiumUtilsDefault.canUseCollectibles(stateFromStores);
  ({ product, purchase } = useCollectiblesDataDefault(skuId.skuId));
  const tmp6 = useCollectiblesDataDefault(skuId.skuId);
  let result = CollectiblesUtils.isPremiumCollectiblesProduct(product);
  if (!result) {
    result = CollectiblesUtils.isPremiumCollectiblesPurchase(purchase);
    const tmp2Result = CollectiblesUtils;
  }
  if (null != purchase) {
    let tmp8 = !result;
    if (result) {
      tmp8 = null != purchase && canUseCollectiblesResult;
      const tmp9 = null != purchase && canUseCollectiblesResult;
    }
    if (!tmp8) {
      let str = "nitro";
    }
  } else {
    str = "locked";
  }
  const obj4 = {};
  const merged1 = Object.assign(merged);
  let name;
  if (product != null) {
    name = product.name;
  }
  if (name == null) {
    let name1;
    if (purchase != null) {
      name1 = purchase.name;
    }
    name = name1;
  }
  obj4.name = name;
  obj4.badge = str;
  return jsx(CollectiblesOptionTile.CollectiblesOptionTile, {});
}