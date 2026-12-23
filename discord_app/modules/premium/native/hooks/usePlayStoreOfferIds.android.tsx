// discord_app/modules/premium/native/hooks/usePlayStoreOfferIds.android.tsx
import useStateFromStores from "../../../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import IAPStore from "../../../../stores/native/IAPStore.android.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/hooks/usePlayStoreOfferIds.android.tsx");

export function usePlayStoreOfferIds() {
  items = [IAPStore];
  return useStateFromStores.useStateFromStoresObject(items, () => ({
    isFetchingProducts: IAPStore.isFetchingProducts(),
    offerIds: IAPStore.getOfferIds(),
  })).offerIds;
}
