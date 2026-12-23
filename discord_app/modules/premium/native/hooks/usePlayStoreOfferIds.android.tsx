// === Module 8801: usePlayStoreOfferIds ===

// Module 8801 (usePlayStoreOfferIds)
import useStateFromStores from "useStateFromStores" /* 563 */;
import IAPStore from "IAPStore" /* 6202 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/hooks/usePlayStoreOfferIds.android.tsx");

export function usePlayStoreOfferIds() {
  items = [IAPStore];
  return useStateFromStores.useStateFromStoresObject(items, () => ({ isFetchingProducts: IAPStore.isFetchingProducts(), offerIds: IAPStore.getOfferIds() })).offerIds;
}