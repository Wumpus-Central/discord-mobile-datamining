// === Module 18427: useCollectiblesShopSearchProducts ===

// Module 18427 (useCollectiblesShopSearchProducts)
import useCollectiblesShopProducts from "useCollectiblesShopProducts" /* 9655 */;
import useBadBundleFilter from "useBadBundleFilter" /* 17484 */;
import useAndroidUnsyncedFilter from "useAndroidUnsyncedFilter" /* 17485 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchProducts.tsx");

export function useCollectiblesShopSearchProducts(skus) {
  const collectiblesShopProducts = useCollectiblesShopProducts.useCollectiblesShopProducts(skus, { needsCategory: false, flattenVariants: true });
  const androidUnsyncedFilter = useAndroidUnsyncedFilter.useAndroidUnsyncedFilter();
  const badBundleFilter = useBadBundleFilter.useBadBundleFilter();
  const obj4 = {
    products: null,
    isLoadingProducts: skus.some((item) => {
      state = undefined;
      if (collectiblesShopProducts[item] != null) {
        state = tmp.state;
      }
      return "loading" === state;
    })
  };
  items = [skus, collectiblesShopProducts, androidUnsyncedFilter, badBundleFilter];
  obj4.products = noop.useMemo(() => {
    const mapped = skus.map((item) => {
      let product;
      if (collectiblesShopProducts[item] != null) {
        product = tmp.product;
      }
      return product;
    });
    return badBundleFilter(androidUnsyncedFilter(mapped.filter((item) => null != item)));
  }, items);
  return obj4;
}