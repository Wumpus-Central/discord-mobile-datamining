// === Module 8805: usePlayStoreOfferIds ===

// Module 8805 (usePlayStoreOfferIds)
import useStateFromStores from "useStateFromStores" /* 563 */;
import IAPStore from "IAPStore" /* 6204 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/hooks/usePlayStoreOfferIds.android.tsx");

export function usePlayStoreOfferIds() {
  items = [IAPStore];
  return useStateFromStores.useStateFromStoresObject(items, () => ({ isFetchingProducts: IAPStore.isFetchingProducts(), offerIds: IAPStore.getOfferIds() })).offerIds;
}