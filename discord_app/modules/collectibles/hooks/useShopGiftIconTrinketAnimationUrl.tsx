// discord_app/modules/collectibles/hooks/useShopGiftIconTrinketAnimationUrl.tsx
import MarketingSurfaceType from "../../../../discord_common/js/shared/shared-constants/MarketingSurfaceType.tsx";
import usePromotionMarketingSurface from "../../premium/hooks/usePromotionMarketingSurface.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/collectibles/hooks/useShopGiftIconTrinketAnimationUrl.tsx");

export function useShopGiftIconTrinketAnimationUrl() {
  const promotionMarketingSurface = usePromotionMarketingSurface.usePromotionMarketingSurface(
    MarketingSurfaceType.MarketingSurfaceType.SHOP_GIFT_ICON,
  );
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
