// discord_app/modules/collectibles/utils/CollectiblesTargetedOfferPromotionUtils.tsx
import StorefrontTypes from "../../storefront/StorefrontTypes.tsx";
import CollectiblesProductUtils from "CollectiblesProductUtils.tsx";
import CollectiblesUtils from "../CollectiblesUtils.tsx";
import StorefrontPromotionRecord from "../../storefront/records/StorefrontPromotionRecord.tsx";
import StorefrontCollectiblesTypes from "../../storefront/collectibles/StorefrontCollectiblesTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_2 = StorefrontPromotionRecord.doesStorefrontPromotionCoverSku;
const result = size.fileFinishedImporting("modules/collectibles/utils/CollectiblesTargetedOfferPromotionUtils.tsx");

export function isCollectiblesTargetedOfferPromotion(collectiblesPromotionForProduct) {
  let type;
  if (collectiblesPromotionForProduct != null) {
    const tenantMetadata = collectiblesPromotionForProduct.tenantMetadata;
    if (tenantMetadata != null) {
      const collectibles = tenantMetadata.collectibles;
      if (collectibles != null) {
        type = collectibles.type;
      }
    }
  }
  return type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER;
}
export function getTargetedOfferPromotionForCollectiblesProduct(skuId, rewardStatus) {
  let tmp = collectiblesPricingPromotionForProduct;
  if (collectiblesPricingPromotionForProduct === undefined) {
    tmp = null;
  }
  let type;
  if (tmp != null) {
    const tenantMetadata = tmp.tenantMetadata;
    if (tenantMetadata != null) {
      const collectibles = tenantMetadata.collectibles;
      if (collectibles != null) {
        type = collectibles.type;
      }
    }
  }
  if (type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER) {
    return tmp;
  } else {
    if (null != rewardStatus) {
      if (rewardStatus.rewardStatus === StorefrontTypes.StorefrontPromotionRewardEligibilityStatus.EARNED) {
        let type1;
        if (rewardStatus != null) {
          const tenantMetadata2 = rewardStatus.tenantMetadata;
          if (tenantMetadata2 != null) {
            const collectibles2 = tenantMetadata2.collectibles;
            if (collectibles2 != null) {
              type1 = collectibles2.type;
            }
          }
        }
        if (type1 === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER) {
          const rewardConfig = rewardStatus.rewardConfig;
          let discount;
          if (rewardConfig != null) {
            discount = rewardConfig.discount;
          }
          let tmp7 = null;
          if (null != discount) {
            let tmp10 = null;
            if (closure_2(rewardStatus, skuId.skuId)) {
              let tmp11 = null;
              if (!tmp3Result.isPremiumCollectiblesProduct(skuId)) {
                let tmp12 = null;
                if (skuId.isFirstParty) {
                  if (!tmp3Result3.isBundleProduct(skuId)) {
                    let tmp14 = null;
                    if (discount.fiatEnabled) {
                      tmp14 = null;
                      if (tmp3Result4.getHasNonOrbPrice(skuId)) {
                        tmp14 = rewardStatus;
                      }
                      tmp3Result4 = CollectiblesProductUtils;
                    }
                    let tmp13 = tmp14;
                  } else {
                    tmp13 = null;
                  }
                  tmp12 = tmp13;
                  tmp3Result3 = CollectiblesUtils;
                }
                tmp11 = tmp12;
              }
              tmp10 = tmp11;
              tmp3Result = CollectiblesUtils;
            }
            tmp7 = tmp10;
          }
          return tmp7;
        }
      }
    }
    return null;
  }
}
export function hasFiatExclusiveTargetedOfferPromotion(targetedOfferPromotionForCollectiblesProduct) {
  let type;
  if (targetedOfferPromotionForCollectiblesProduct != null) {
    const tenantMetadata = targetedOfferPromotionForCollectiblesProduct.tenantMetadata;
    if (tenantMetadata != null) {
      const collectibles = tenantMetadata.collectibles;
      if (collectibles != null) {
        type = collectibles.type;
      }
    }
  }
  let tmp2 = type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER;
  if (tmp2) {
    let fiatEnabled;
    if (targetedOfferPromotionForCollectiblesProduct != null) {
      const rewardConfig = targetedOfferPromotionForCollectiblesProduct.rewardConfig;
      if (rewardConfig != null) {
        const discount = rewardConfig.discount;
        if (discount != null) {
          fiatEnabled = discount.fiatEnabled;
        }
      }
    }
    tmp2 = true === fiatEnabled;
  }
  return tmp2;
}
export function getTargetedOfferPromotionFlavorStyleOTPCheckout(arg0) {
  let str = "collectibles";
  if (arg0 === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesFlavor.NITRO) {
    str = "nitro-pink";
  }
  return str;
}
export function getTargetedOfferPromotionFlavorModalGradient(arg0) {
  let str = "purple";
  if (arg0 === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesFlavor.NITRO) {
    str = "nitro-pink";
  }
  return str;
}
