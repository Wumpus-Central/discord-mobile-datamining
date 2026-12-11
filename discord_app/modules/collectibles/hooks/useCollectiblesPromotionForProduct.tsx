// === Module 8765: useCollectiblesPromotionForProduct ===

// Module 8765 (useCollectiblesPromotionForProduct)
import Constants from "Constants" /* 1071 */;
import CollectiblesPricingPromotionUtils from "CollectiblesPricingPromotionUtils" /* 8767 */;
import CollectiblesPromotionUtils from "CollectiblesPromotionUtils" /* 8772 */;
import size from "module_2" /* 2 */;

let closure_3 = Constants.COLLECTIBLES_APPLICATION_ID;
const result = size.fileFinishedImporting("modules/collectibles/hooks/useCollectiblesPromotionForProduct.tsx");

export function useCollectiblesPromotionForProduct(selectedProduct) {
  CollectiblesPricingPromotionUtils;
  let promotionForCollectiblesProduct = null;
  if (null != selectedProduct) {
    promotionForCollectiblesProduct = CollectiblesPromotionUtils.getPromotionForCollectiblesProduct(selectedProduct, tmp2, tmp5);
    const tmp3Result = CollectiblesPromotionUtils;
  }
  return promotionForCollectiblesProduct;
}