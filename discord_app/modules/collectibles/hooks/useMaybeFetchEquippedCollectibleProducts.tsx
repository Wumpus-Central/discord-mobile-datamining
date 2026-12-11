// === Module 13967: useMaybeFetchEquippedCollectibleProducts ===

// Module 13967 (useMaybeFetchEquippedCollectibleProducts)
import StorefrontProductActionCreators from "StorefrontProductActionCreators" /* 9567 */;
import noop from "module_19" /* 19 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
function useEquippedCollectibleSkuIds(currentUserId, guildId) {
  _require = currentUserId;
  items = [skuId3];
  const items1 = [currentUserId];
  const stateFromStores = require("initialize").useStateFromStores(items, () => UserStore.getUser(closure_0), items1);
  const tmp2 = skuId(skuId1[3])(currentUserId, guildId);
  const obj = require("initialize");
  const avatarDecoration = require("useAvatarDecoration").useAvatarDecoration(stateFromStores, guildId);
  const obj2 = require("useAvatarDecoration");
  const nameplate = require("useNameplate").useNameplate({ user: stateFromStores, guildId });
  skuId = undefined;
  if (avatarDecoration != null) {
    skuId = avatarDecoration.skuId;
  }
  skuId1 = undefined;
  if (nameplate != null) {
    skuId1 = nameplate.skuId;
  }
  let skuId2;
  if (tmp2 != null) {
    const profileEffect = tmp2.profileEffect;
    if (profileEffect != null) {
      skuId2 = profileEffect.skuId;
    }
  }
  skuId3 = undefined;
  if (tmp2 != null) {
    const profileFrame = tmp2.profileFrame;
    if (profileFrame != null) {
      skuId3 = profileFrame.skuId;
    }
  }
  const items2 = [skuId, skuId1, skuId2, skuId3];
  return skuId2.useMemo(() => {
    items = [skuId, skuId1, skuId2, skuId3];
    return items.filter((item) => null != item);
  }, items2);
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/hooks/useMaybeFetchEquippedCollectibleProducts.tsx");

export default function useMaybeFetchEquippedCollectibleProducts(currentUserId, guildId, arg2) {
  closure_0 = arg2;
  let tmp = useEquippedCollectibleSkuIds(currentUserId, guildId);
  const skuIds = tmp;
  items = [arg2, tmp];
  const effect = noop.useEffect(() => {
    let tmp = closure_0;
    if (closure_0) {
      tmp = 0 !== skuIds.length;
    }
    if (tmp) {
      const obj2 = { skuIds };
      const result = StorefrontProductActionCreators.maybeFetchProductsBySkuIds(obj2);
    }
  }, items);
};
export { useEquippedCollectibleSkuIds };