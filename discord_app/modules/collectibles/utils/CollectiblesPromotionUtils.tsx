// discord_app/modules/collectibles/utils/CollectiblesPromotionUtils.tsx
import StorefrontCollectiblesTypes from "../../storefront/collectibles/StorefrontCollectiblesTypes.tsx";
import CollectiblesSequencedOfferPromotionUtils from "CollectiblesSequencedOfferPromotionUtils.tsx";
import CollectiblesPromotionDiscountUtils from "CollectiblesPromotionDiscountUtils.tsx";
import CollectiblesCollectAndClaimPromotionUtils from "CollectiblesCollectAndClaimPromotionUtils.tsx";
import CollectiblesTargetedOfferPromotionUtils from "CollectiblesTargetedOfferPromotionUtils.tsx";
import CollectiblesCollectionSalePromotionUtils from "CollectiblesCollectionSalePromotionUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/collectibles/utils/CollectiblesPromotionUtils.tsx");

export function getPromotionForCollectiblesProduct(selectedProduct, tenantMetadata, arg2) {
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  if (null != tmp) {
    return tmp;
  } else {
    let type;
    if (tenantMetadata != null) {
      tenantMetadata = tenantMetadata.tenantMetadata;
      if (tenantMetadata != null) {
        const collectibles = tenantMetadata.collectibles;
        if (collectibles != null) {
          type = collectibles.type;
        }
      }
    }
    if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM === type) {
      return CollectiblesCollectAndClaimPromotionUtils.getCollectAndClaimPromotionForCollectiblesProduct(
        selectedProduct,
        tenantMetadata,
      );
    } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER === type) {
      return CollectiblesTargetedOfferPromotionUtils.getTargetedOfferPromotionForCollectiblesProduct(
        selectedProduct,
        tenantMetadata,
      );
    } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SALE === type) {
      return CollectiblesCollectionSalePromotionUtils.getCollectionSalePromotionForCollectiblesProduct(
        selectedProduct,
        tenantMetadata,
      );
    } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER === type) {
      return CollectiblesSequencedOfferPromotionUtils.getSequencedOfferPromotionForCollectiblesProduct(
        selectedProduct,
        tenantMetadata,
      );
    } else {
      return null;
    }
  }
}
export function isPromotionInInvoicePreview(getDiscountIdIfExists, rewardConfig) {
  let id;
  if (rewardConfig != null) {
    rewardConfig = rewardConfig.rewardConfig;
    if (rewardConfig != null) {
      const discount = rewardConfig.discount;
      if (discount != null) {
        id = discount.id;
      }
    }
  }
  let tmp2 = null != id;
  if (tmp2) {
    let discountIdIfExists;
    if (getDiscountIdIfExists != null) {
      discountIdIfExists = getDiscountIdIfExists.getDiscountIdIfExists();
    }
    const _String = String;
    tmp2 = discountIdIfExists === String(id);
  }
  return tmp2;
}
export function hasFiatDiscountPromotion(rewardConfig) {
  let fiatEnabled;
  if (rewardConfig != null) {
    rewardConfig = rewardConfig.rewardConfig;
    if (rewardConfig != null) {
      const discount = rewardConfig.discount;
      if (discount != null) {
        fiatEnabled = discount.fiatEnabled;
      }
    }
  }
  return true === fiatEnabled;
}
export function getCheckoutAppliedCollectiblesPromotion(tenantMetadata, getDiscountIdIfExists) {
  if (tenantMetadata != null) {
    tenantMetadata = tenantMetadata.tenantMetadata;
    if (tenantMetadata != null) {
      const collectibles = tenantMetadata.collectibles;
    }
  }
  if (null != tenantMetadata) {
    if (null != collectibles) {
      let id;
      if (tenantMetadata != null) {
        const rewardConfig = tenantMetadata.rewardConfig;
        if (rewardConfig != null) {
          const discount = rewardConfig.discount;
          if (discount != null) {
            id = discount.id;
          }
        }
      }
      let tmp2 = null != id;
      if (tmp2) {
        let discountIdIfExists;
        if (getDiscountIdIfExists != null) {
          discountIdIfExists = getDiscountIdIfExists.getDiscountIdIfExists();
        }
        const _String = String;
        tmp2 = discountIdIfExists === String(id);
      }
      if (tmp2) {
        const type = collectibles.type;
        if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER === type) {
          const reward = collectibles.reward;
          let tmp13 = null;
          if (null != reward) {
            const obj2 = { type: collectibles.type, promotion: tenantMetadata, reward };
            tmp13 = obj2;
          }
          return tmp13;
        } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SALE === type) {
          const promotionFiatPercentOff = CollectiblesPromotionDiscountUtils.getPromotionFiatPercentOff(tenantMetadata);
          let tmp12 = null;
          if (null != promotionFiatPercentOff) {
            const obj3 = { type: collectibles.type, promotion: tenantMetadata, percentOff: promotionFiatPercentOff };
            tmp12 = obj3;
          }
          return tmp12;
        } else if (
          StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER === type
        ) {
          const obj4 = { type: collectibles.type, promotion: tenantMetadata, position: collectibles.position };
          return obj4;
        }
      }
      let tmp10 = null;
      if (collectibles.type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM) {
        const obj = { type: collectibles.type, promotion: tenantMetadata, collectionId: collectibles.collectionId };
        tmp10 = obj;
      }
      return tmp10;
    }
  }
  return null;
}
