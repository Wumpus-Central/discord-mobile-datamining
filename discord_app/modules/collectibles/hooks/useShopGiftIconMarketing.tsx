// discord_app/modules/collectibles/hooks/useShopGiftIconMarketing.tsx
import StringUtils from "../../../utils/StringUtils.tsx";
import MarketingSurfaceType from "../../../../discord_common/js/shared/shared-constants/MarketingSurfaceType.tsx";
import usePromotionMarketingSurface from "../../premium/hooks/usePromotionMarketingSurface.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/collectibles/hooks/useShopGiftIconMarketing.tsx");

export function useShopGiftIconMarketing() {
  const promotionMarketingSurface = usePromotionMarketingSurface.usePromotionMarketingSurface(
    MarketingSurfaceType.MarketingSurfaceType.SHOP_GIFT_ICON,
  );
  let surface;
  if (promotionMarketingSurface != null) {
    surface = promotionMarketingSurface.surface;
  }
  let trinketAnimation;
  if (surface != null) {
    trinketAnimation = surface.trinketAnimation;
  }
  let gradient;
  if (surface != null) {
    gradient = surface.gradient;
  }
  let tooltipText;
  if (surface != null) {
    tooltipText = surface.tooltipText;
  }
  let tmp8 = null;
  if (!tmpResult.isNullOrEmpty(trinketAnimation)) {
    tmp8 = trinketAnimation;
  }
  const obj2 = { trinketAnimationUrl: tmp8, gradient: null, tooltipText: null };
  let tmp9 = null;
  if (null != gradient) {
    tmp9 = null;
    if (gradient.colors.length >= 2) {
      tmp9 = gradient;
    }
  }
  obj2.gradient = tmp9;
  tmpResult = StringUtils;
  let tmp10 = null;
  if (!tmpResult2.isNullOrEmpty(tooltipText)) {
    tmp10 = tooltipText;
  }
  obj2.tooltipText = tmp10;
  return obj2;
}
