// discord_app/modules/collectibles/avatar_decorations/useAvatarDecorationSections.tsx
import util from "../../../intl/index.native.tsx";
import CollectiblesUtils from "../CollectiblesUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import CollectiblesCategoryStore from "../CollectiblesCategoryStore.tsx";
import CollectiblesPurchaseStore from "../CollectiblesPurchaseStore.tsx";

require = fn;
const useMemo = fn(19).useMemo;
const CollectiblesShopConstants = fn(1073);
const NONE_ITEM = CollectiblesShopConstants.NONE_ITEM;
const SHOP_ITEM = CollectiblesShopConstants.SHOP_ITEM;
const Section = { PURCHASE: "purchase", PREMIUM_PURCHASE: "premium_purchase", PREVIEW: "preview" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/avatar_decorations/useAvatarDecorationSections.tsx");

export default function useAvatarDecorationSections() {
  let obj = stateFromStores(563);
  items = [CollectiblesPurchaseStore];
  stateFromStores = obj.useStateFromStores(items, () => purchases.purchases);
  let items1 = [CollectiblesCategoryStore];
  const tmp2 = _slicedToArray(
    stateFromStores(563).useStateFromStoresArray(items1, () => {
      items = [,];
      ({ categories: arr[0], products: arr[1] } = CollectiblesCategoryStore);
      return items;
    }),
    2,
  );
  const first = tmp2[0];
  dependencyMap = tmp4;
  const items2 = [first, tmp2[1], stateFromStores];
  let obj2 = stateFromStores(563);
  return first(8895)(
    useMemo(() => {
      let obj = CollectiblesUtils;
      const avatarDecorations = obj.getAvatarDecorations(stateFromStores, first);
      const reduced = avatarDecorations.reduce(
        (premium_purchase, skuId) => {
          value = closure_1_0.get(skuId.skuId);
          if (null != value) {
            let result = stateFromStores(closure_2[6]).isPremiumCollectiblesPurchase(value);
            const obj2 = stateFromStores(closure_2[6]);
          } else {
            result = stateFromStores(closure_2[6]).isPremiumCollectiblesProduct(closure_1_2.get(skuId.skuId));
            const obj = stateFromStores(closure_2[6]);
          }
          if (result) {
            premium_purchase = premium_purchase.premium_purchase;
            premium_purchase.push(skuId);
          } else if (null != value) {
            const purchase = premium_purchase.purchase;
            purchase.push(skuId);
          } else {
            const preview = premium_purchase.preview;
            preview.push(skuId);
          }
          return premium_purchase;
        },
        { purchase: [], premium_purchase: [], preview: [] },
      );
      let obj2 = { section: obj.PURCHASE, items: null, height: 12, header: null };
      items = [NONE_ITEM, SHOP_ITEM, ...reduced.purchase];
      obj2.items = items;
      const intl = util.intl;
      obj2.header = intl.string(util.t.VqmVqE);
      const items1 = [obj2, ,];
      const obj3 = { section: obj.PREMIUM_PURCHASE, items: reduced.premium_purchase, height: 12, header: null };
      const intl2 = util.intl;
      obj3.header = intl2.string(util.t.TiLCgw);
      items1[1] = obj3;
      const obj4 = { section: obj.PREVIEW, items: reduced.preview, height: 12, header: null };
      const intl3 = util.intl;
      obj4.header = intl3.string(util.t["1vbbee"]);
      items1[2] = obj4;
      return items1.filter((items) => items.items.length > 0);
    }, items2),
    obj.PREVIEW,
  );
}
export { Section };
export { NONE_ITEM };
export { SHOP_ITEM };
