// discord_app/modules/premium/hooks/useActiveDiscountState.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import PremiumSubscriptionOfferUtil from "../PremiumSubscriptionOfferUtil.tsx";
import RedeemedDiscountFromApiExperimentDefault from "../experiments/RedeemedDiscountFromApiExperiment.tsx";
import SubscriptionStore from "../../../stores/billing/SubscriptionStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/hooks/useActiveDiscountState.tsx");

export function useActiveDiscountState() {
  items = [SubscriptionStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    premiumTypeSubscription.getPremiumTypeSubscription(),
  );
  let active_discount_id;
  const hasDiscountApplied = PremiumSubscriptionOfferUtil.useHasDiscountApplied();
  if (stateFromStores != null) {
    const metadata = stateFromStores.metadata;
    if (metadata != null) {
      active_discount_id = metadata.active_discount_id;
    }
  }
  let autoTrackExposure = null != stateFromStores;
  if (autoTrackExposure) {
    autoTrackExposure = PremiumSubscriptionOfferUtil.canUseApiDiscountInfo(stateFromStores);
    const tmpResult = PremiumSubscriptionOfferUtil;
  }
  if (obj4.useConfig({ location: "useActiveDiscountState" }, { autoTrackExposure }).enabled) {
    if (autoTrackExposure) {
      const discountInfoFromApi = PremiumSubscriptionOfferUtil.getDiscountInfoFromApi(stateFromStores);
      const obj3 = { discountInfo: discountInfoFromApi, showsActiveDiscount: null != discountInfoFromApi };
      return obj3;
    }
  }
  const obj5 = { discountInfo: null, showsActiveDiscount: null };
  obj4 = RedeemedDiscountFromApiExperimentDefault;
  obj5.discountInfo = PremiumSubscriptionOfferUtil.getDiscountInfo(active_discount_id);
  obj5.showsActiveDiscount = hasDiscountApplied;
  return obj5;
}
