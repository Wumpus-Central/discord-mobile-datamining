// discord_app/modules/user_settings/profiles/native/profile_editor_v2/CollectiblesProductOptionTile.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import PremiumUtilsDefault from "../../../../../utils/PremiumUtils.tsx";
import CollectiblesUtils from "../../../../collectibles/CollectiblesUtils.tsx";
import CollectiblesOptionTile from "CollectiblesOptionTile.tsx";
import useCollectiblesDataDefault from "../../../../collectibles/hooks/useCollectiblesData.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/CollectiblesProductOptionTile.tsx",
);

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
