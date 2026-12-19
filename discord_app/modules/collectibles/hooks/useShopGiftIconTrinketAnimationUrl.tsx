// === Module 15097: useShopGiftIconTrinketAnimationUrl ===

// Module 15097 (useShopGiftIconTrinketAnimationUrl)
import MarketingSurfaceType from "MarketingSurfaceType" /* 9715 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10500 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/hooks/useShopGiftIconTrinketAnimationUrl.tsx");

export function useShopGiftIconTrinketAnimationUrl() {
  const promotionMarketingSurface = usePromotionMarketingSurface.usePromotionMarketingSurface(MarketingSurfaceType.MarketingSurfaceType.SHOP_GIFT_ICON);
  let trinketAnimation;
  if (promotionMarketingSurface != null) {
    trinketAnimation = promotionMarketingSurface.surface.trinketAnimation;
  }
  let tmp5 = null;
  if (!tmpResult.isNullOrEmpty(trinketAnimation)) {
    tmp5 = trinketAnimation;
  }
  return tmp5;
}