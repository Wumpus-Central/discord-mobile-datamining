// === Module 18214: useCollectiblesShopSearchProducts ===

// Module 18214 (useCollectiblesShopSearchProducts)
import useCollectiblesShopProducts from "useCollectiblesShopProducts" /* 9657 */;
import useBadBundleFilter from "useBadBundleFilter" /* 17271 */;
import useAndroidUnsyncedFilter from "useAndroidUnsyncedFilter" /* 17272 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchProducts.tsx");

export function useCollectiblesShopSearchProducts(pageState) {
  const collectiblesShopProducts = useCollectiblesShopProducts.useCollectiblesShopProducts(pageState, { needsCategory: false, flattenVariants: true });
  const androidUnsyncedFilter = useAndroidUnsyncedFilter.useAndroidUnsyncedFilter();
  const badBundleFilter = useBadBundleFilter.useBadBundleFilter();
  const obj4 = {
    products: null,
    isLoadingProducts: pageState.some((item) => {
      state = undefined;
      if (collectiblesShopProducts[item] != null) {
        state = tmp.state;
      }
      return "loading" === state;
    })
  };
  items = [pageState, collectiblesShopProducts, androidUnsyncedFilter, badBundleFilter];
  obj4.products = noop.useMemo(() => {
    const mapped = pageState.map((item) => {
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