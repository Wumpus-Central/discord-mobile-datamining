// discord_app/modules/user_profile/native/getUserProfileEmbedProfileFrame.tsx
import CollectiblesCategoryStore from "../../collectibles/CollectiblesCategoryStore.tsx";
import CollectiblesPurchaseStore from "../../collectibles/CollectiblesPurchaseStore.tsx";

const isProfileFrameRecord = fn(8457).isProfileFrameRecord;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/getUserProfileEmbedProfileFrame.tsx");

export function getUserProfileEmbedProfileFrame(skuId) {
  if (null != skuId) {
    const product = CollectiblesCategoryStore.getProduct(skuId);
    let first;
    if (product != null) {
      first = product.items[0];
    }
    if (isProfileFrameRecord(first)) {
      return product.items[0];
    } else {
      const purchase = CollectiblesPurchaseStore.getPurchase(skuId);
      let first1;
      if (purchase != null) {
        first1 = purchase.items[0];
      }
      let first2;
      if (isProfileFrameRecord(first1)) {
        first2 = purchase.items[0];
      }
      return first2;
    }
  }
}
