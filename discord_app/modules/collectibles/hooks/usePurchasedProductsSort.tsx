// discord_app/modules/collectibles/hooks/usePurchasedProductsSort.tsx
import _mod19 from "../../../../_runtime/metro/00019__.js";
import CollectiblesPurchaseStore from "../CollectiblesPurchaseStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

let useMemo = _mod19.useMemo;
let closure_4 = {
  NOT_PURCHASED: 0,
  [0]: "NOT_PURCHASED",
  PARTIAL_OWNED_BUNDLE: 1,
  [1]: "PARTIAL_OWNED_BUNDLE",
  PURCHASED: 2,
  [2]: "PURCHASED",
};
const result = size.fileFinishedImporting("modules/collectibles/hooks/usePurchasedProductsSort.tsx");

export function usePurchasedProductsSort(memo) {
  _require = memo;
  items = [CollectiblesPurchaseStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => purchases.purchases);
  closure_129_0 = stateFromStores;
  const items1 = [stateFromStores];
  const tmp2 = useMemo(() => {
    items = [...closure_0];
    return items.map((item) => {
      [tmp] = item;
      return tmp;
    });
  }, items1);
  dependencyMap = tmp2;
  let items2 = [memo, tmp2];
  return useMemo(() => {
    items = [...closure_0];
    return items.sort((type, type2) => {
      const obj = closure_1_1;
      if (type.type === closure_0(dependencyMap[2]).CollectiblesItemType.BUNDLE) {
        items = type.items;
        if (items.some((skuId) => closure_0.includes(skuId.skuId))) {
          let NOT_PURCHASED = constants.PARTIAL_OWNED_BUNDLE;
          let tmp4 = constants;
        }
        if (type2.type === closure_0(dependencyMap[2]).CollectiblesItemType.BUNDLE) {
          const items2 = type2.items;
          if (items2.some((skuId) => closure_0.includes(skuId.skuId))) {
            let PARTIAL_OWNED_BUNDLE = tmp4.PARTIAL_OWNED_BUNDLE;
          }
          return NOT_PURCHASED - PARTIAL_OWNED_BUNDLE;
        }
        if (tmpResult.getIsVariantProduct(type2)) {
          const variants2 = type2.variants;
          variants2.every((skuId) => closure_0.includes(skuId.skuId)) ? tmp4.PURCHASED : tmp4.NOT_PURCHASED;
        } else {
          PARTIAL_OWNED_BUNDLE = obj.includes(type2.skuId) ? tmp4.PURCHASED : tmp4.NOT_PURCHASED;
        }
        tmpResult = closure_0(dependencyMap[3]);
      }
      if (tmpResult2.getIsVariantProduct(type)) {
        const variants = type.variants;
        if (variants.every((skuId) => closure_0.includes(skuId.skuId))) {
          let NOT_PURCHASED2 = constants.PURCHASED;
        } else {
          NOT_PURCHASED2 = constants.NOT_PURCHASED;
        }
      } else if (obj.includes(type.skuId)) {
        NOT_PURCHASED = constants.PURCHASED;
        tmp4 = constants;
      } else {
        NOT_PURCHASED = constants.NOT_PURCHASED;
        tmp4 = constants;
      }
      tmpResult2 = closure_0(dependencyMap[3]);
    });
  }, items2);
}
export function usePurchasedSkuIdsSort(arg0, arg1) {
  _require = arg0;
  dependencyMap = arg1;
  items = [CollectiblesPurchaseStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => purchases.purchases);
  closure_129_0 = stateFromStores;
  const items1 = [stateFromStores];
  const tmp2 = useMemo(() => {
    items = [...closure_0];
    return items.map((item) => {
      [tmp] = item;
      return tmp;
    });
  }, items1);
  useMemo = tmp2;
  const items2 = [arg0, arg1, tmp2];
  return useMemo(() => {
    function getSkuPurchaseStatus(arg0) {
      let product;
      if (dependencyMap[arg0] != null) {
        product = tmp.product;
      }
      if (null != product) {
        getSkuPurchaseStatus = closure_1_2;
        if (product.type !== getSkuPurchaseStatus(2121).CollectiblesItemType.BUNDLE) {
          if (tmp4Result.getIsVariantProduct(product)) {
            const variants = product.variants;
            variants.every((skuId) => closure_0.includes(skuId.skuId)) ? constants.PURCHASED : constants.NOT_PURCHASED;
          } else {
            let PARTIAL_OWNED_BUNDLE = closure_1_2.includes(product.skuId)
              ? constants.PURCHASED
              : constants.NOT_PURCHASED;
          }
          tmp4Result = tmp4(8533);
        } else {
          items = product.items;
        }
        PARTIAL_OWNED_BUNDLE = constants.PARTIAL_OWNED_BUNDLE;
        tmp4 = getSkuPurchaseStatus;
      } else {
        return constants.NOT_PURCHASED;
      }
    }
    items = [...getSkuPurchaseStatus];
    return items.sort((arg0, arg1) => getSkuPurchaseStatus(arg0) - getSkuPurchaseStatus(arg1));
  }, items2);
}
