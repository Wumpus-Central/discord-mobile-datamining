// discord_app/modules/premium/PremiumSubscriptionOfferUtil.tsx
import initialize from "../../../discord_common/js/packages/flux/index.tsx";
import Server from "../../flow/Server.tsx";
import _modDef2174 from "../../../_runtime/metro/02174__.js";
import PremiumUtils from "../../utils/PremiumUtils.tsx";
import usePremiumTrialOffer from "hooks/usePremiumTrialOffer.android.tsx";
import PremiumSubscriptionTrialUtil from "PremiumSubscriptionTrialUtil.tsx";
import usePremiumDiscountOffer from "hooks/usePremiumDiscountOffer.android.tsx";
import useDiscountOfferDefault from "hooks/useDiscountOffer.tsx";
import UserOfferActionCreators from "UserOfferActionCreators.tsx";
import ReverseTrialUtils from "ReverseTrialUtils.native.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";
import SubscriptionStore from "../../stores/billing/SubscriptionStore.tsx";

const require = globalThis.__r;

require = fn;
function getDiscountInfo(active_discount_id) {
  if (refs !== active_discount_id) {
    if (application_id !== active_discount_id) {
      if (collapsedCategories === active_discount_id) {
        const obj2 = { duration: 1, percentage: 10, discountId: active_discount_id };
        return obj2;
      } else if (closure_1_19 === active_discount_id) {
        const obj3 = { duration: 1, percentage: 50, discountId: active_discount_id };
        return obj3;
      } else {
        if (closure_1_11 !== active_discount_id) {
          if (gesture !== active_discount_id) {
            if (colors !== active_discount_id) {
              if (state !== active_discount_id) {
                if (nativeID !== active_discount_id) {
                  if (timestampProducer === active_discount_id) {
                    const obj4 = { duration: 1, percentage: 20, discountId: active_discount_id };
                    return obj4;
                  } else if (metroImportDefault === active_discount_id) {
                    const obj5 = { duration: 1, percentage: 25, discountId: active_discount_id };
                    return obj5;
                  } else if (React5 === active_discount_id) {
                    const obj6 = { duration: 12, percentage: 20, discountId: active_discount_id };
                    return obj6;
                  } else if (React6 === active_discount_id) {
                    const obj7 = { duration: 12, percentage: 30, discountId: active_discount_id };
                    return obj7;
                  } else if (closure_1_16 === active_discount_id) {
                    const obj8 = { duration: 1, percentage: 40, discountId: active_discount_id };
                    return obj8;
                  } else if (closure_1_17 === active_discount_id) {
                    const obj = { duration: 1, percentage: 30, discountId: active_discount_id };
                    return obj;
                  }
                }
              }
              const obj9 = { duration: 1, percentage: 40, discountId: active_discount_id };
              return obj9;
            }
          }
        }
        const obj10 = { duration: 3, percentage: 30, discountId: active_discount_id };
        return obj10;
      }
    }
  }
  return { duration: 1, percentage: 30, discountId: active_discount_id };
}
const PremiumConstants = fn(1391);
({
  PREMIUM_TIER_2_ANNUAL_20_PERCENT_DISCOUNT_ID: closure_6,
  PREMIUM_TIER_2_ANNUAL_25_PERCENT_DISCOUNT_ID: metroImportDefault,
  PREMIUM_TIER_2_ANNUAL_V2_20_PERCENT_DISCOUNT_ID: closure_8,
  PREMIUM_TIER_2_ANNUAL_V2_30_PERCENT_DISCOUNT_ID: closure_9,
  PREMIUM_TIER_2_CHURN_1_MONTH_DISCOUNT_ID: closure_10,
  PREMIUM_TIER_2_CHURN_3_MONTH_DISCOUNT_ID: closure_11,
  PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_30_PERCENT_DISCOUNT_ID: closure_12,
  PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_40_PERCENT_DISCOUNT_ID: map1,
  PREMIUM_TIER_2_LIKELIHOOD_DISCOUNT_ID: closure_14,
  PREMIUM_TIER_2_REACTIVATION_DISCOUNT_ID: closure_15,
  PREMIUM_TIER_2_REENGAGEMENT_1_MONTH_40_PERCENT_DISCOUNT_ID: closure_16,
  PREMIUM_TIER_2_REFERRAL_INCENTIVE_DISCOUNT_ID: closure_17,
  PREMIUM_TIER_2_CHURN_1_MONTH_10_PERCENT_DISCOUNT_ID: closure_18,
  PREMIUM_TIER_2_CHURN_1_MONTH_50_PERCENT_DISCOUNT_ID: closure_19,
  PREMIUM_GROUP_TIER_2_1_MONTH_40_PERCENT_DISCOUNT_ID: closure_20,
  CHURN_DISCOUNT_IDS: closure_21,
} = PremiumConstants);
function useHasDiscountApplied() {
  items = [SubscriptionStore];
  const stateFromStores = initialize.useStateFromStores(items, () => SubscriptionStore.getPremiumTypeSubscription());
  let prop;
  if (stateFromStores != null) {
    const metadata = stateFromStores.metadata;
    if (metadata != null) {
      prop = metadata.active_discount_expires_at;
    }
  }
  let tmp4 = null != prop;
  if (tmp4) {
    const _Date = Date;
    tmp4 = _modDef2174(Date.now()) <= _modDef2174(prop);
    const tmp6Result = _modDef2174(Date.now());
  }
  return tmp4;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/PremiumSubscriptionOfferUtil.tsx");

export function useIsInPremiumOfferExperience() {
  const premiumTrialOffer = usePremiumTrialOffer.usePremiumTrialOffer();
  const hasActiveTrial = PremiumSubscriptionTrialUtil.useHasActiveTrial();
  usePremiumDiscountOffer;
  if (typeof useHasDiscountApplied === "function") {
    items = [SubscriptionStore];
    const stateFromStores = initialize.useStateFromStores(items, () => SubscriptionStore.getPremiumTypeSubscription());
    let prop;
    if (stateFromStores != null) {
      const metadata = stateFromStores.metadata;
      if (metadata != null) {
        prop = metadata.active_discount_expires_at;
      }
    }
    let tmp11 = null != prop;
    if (tmp11) {
      const _Date = Date;
      tmp11 = _modDef2174(Date.now()) <= _modDef2174(prop);
      const tmp13Result = _modDef2174(Date.now());
    }
    return null != premiumTrialOffer || hasActiveTrial || null != tmp6 || tmp11;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
export { useHasDiscountApplied };
export { getDiscountInfo };
export function canUseApiDiscountInfo(hasActiveDiscount) {
  hasActiveDiscount = hasActiveDiscount.hasActiveDiscount;
  if (hasActiveDiscount) {
    hasActiveDiscount = !PremiumUtils.isBoostOnlySubscription(hasActiveDiscount);
  }
  return hasActiveDiscount;
}
export function getDiscountInfoFromApi(activeDiscount) {
  activeDiscount = activeDiscount.activeDiscount;
  let marketingInfo = null;
  if (activeDiscount.hasActiveDiscount) {
    marketingInfo = null;
    if (null != activeDiscount) {
      const metadata = activeDiscount.metadata;
      let active_discount_id;
      if (metadata != null) {
        active_discount_id = metadata.active_discount_id;
      }
      marketingInfo = null;
      if (activeDiscount.id === active_discount_id) {
        marketingInfo = activeDiscount.getMarketingInfo();
      }
    }
  }
  return marketingInfo;
}
export function useActiveDiscountInfo() {
  items = [SubscriptionStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    premiumTypeSubscription.getPremiumTypeSubscription(),
  );
  let active_discount_id;
  if (stateFromStores != null) {
    const metadata = stateFromStores.metadata;
    if (metadata != null) {
      active_discount_id = metadata.active_discount_id;
    }
  }
  return getDiscountInfo(active_discount_id);
}
export function useFetchChurnUserDiscountOffer(arg0) {
  let tmp2 = useDiscountOfferDefault(refs);
  const tmp3 = useDiscountOfferDefault(collapsedCategories);
  const tmp4 = useDiscountOfferDefault(closure_1_19);
  const tmp5 = useDiscountOfferDefault(closure_1_11);
  const tmp6 = useDiscountOfferDefault(nativeID);
  [tmp8, require] = noop.useState(false);
  const tmp7 = _slicedToArray(noop.useState(false), 2);
  [tmp10, tmp11] = noop.useState(false);
  importDefault = tmp11;
  const tmp9 = _slicedToArray(noop.useState(false), 2);
  [tmp13, dependencyMap] = noop.useState(null);
  if (tmp2 == null) {
    tmp2 = tmp3;
  }
  if (tmp2 == null) {
    tmp2 = tmp4;
  }
  if (tmp2 == null) {
    tmp2 = tmp5;
  }
  if (tmp2 == null) {
    tmp2 = tmp6;
  }
  if (tmp2 == null) {
    tmp2 = null;
  }
  if (null != tmp2) {
    const obj2 = { churnUserDiscountOffer: tmp2, isFetchingChurnDiscountOffer: false };
    return obj2;
  } else if (arg0) {
    const obj3 = { churnUserDiscountOffer: tmp13, isFetchingChurnDiscountOffer: tmp10 };
    return obj3;
  } else {
    let tmp14 = tmp10;
    if (!tmp10) {
      tmp14 = tmp8;
    }
    if (!tmp14) {
      tmp11(true);
      const churnDiscountOffer = UserOfferActionCreators.fetchChurnDiscountOffer();
      churnDiscountOffer
        .then((result) => {
          dependencyMap(result);
          require(true);
          tmp11(false);
        })
        .catch(() => {
          require(true);
          tmp11(false);
        });
      const nextPromise = churnDiscountOffer.then((result) => {
        dependencyMap(result);
        require(true);
        tmp11(false);
      });
    }
    const obj4 = { churnUserDiscountOffer: tmp13, isFetchingChurnDiscountOffer: tmp10 };
    return obj4;
  }
  const tmp12 = _slicedToArray(noop.useState(null), 2);
}
export function useShouldFetchChurnOffer() {
  items = [SubscriptionStore];
  const stateFromStores = initialize.useStateFromStores(items, () => SubscriptionStore.getPremiumTypeSubscription());
  if (typeof useHasDiscountApplied === "function") {
    const items1 = [SubscriptionStore];
    const stateFromStores1 = initialize.useStateFromStores(items1, () =>
      SubscriptionStore.getPremiumTypeSubscription(),
    );
    let prop;
    if (stateFromStores1 != null) {
      const metadata = stateFromStores1.metadata;
      if (metadata != null) {
        prop = metadata.active_discount_expires_at;
      }
    }
    let tmp8 = null != prop;
    if (tmp8) {
      const _Date = Date;
      tmp8 = _modDef2174(Date.now()) <= _modDef2174(prop);
      const tmp10Result = _modDef2174(Date.now());
    }
    let tmp13 = null !== stateFromStores && stateFromStores.hasPremiumNitroMonthly && !tmp8;
    if (tmp13) {
      let hasActiveTrial;
      if (stateFromStores != null) {
        hasActiveTrial = stateFromStores.hasActiveTrial;
      }
      tmp13 = !hasActiveTrial;
    }
    return tmp13;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
export function renewalInvoiceChurnDiscountInfo(arg0) {
  const iter = arg0.invoiceItems[Symbol.iterator]();
  while (iter !== undefined) {
    let discounts = iter.next().discounts;
    let found = discounts.find((type) => type.type === Server.InvoiceDiscountTypes.SUBSCRIPTION_PLAN);
    let tmp2 = found;
    let discount_id;
    if (found != null) {
      discount_id = found.discount_id;
    }
    if (null != discount_id) {
      if (nativeID2.includes(tmp2.discount_id)) {
        let tmp8 = getDiscountInfo(tmp2.discount_id);
        duration = undefined;
        if (tmp8 != null) {
          duration = tmp8.duration;
        }
        let obj = { duration, percentage: null, discountId: null };
        ({ percentage_amount: obj.percentage, discount_id: obj.discountId } = found);
        iter.return();
        return obj;
      }
    }
    continue;
  }
  return null;
}
export function useIsNUXEligible() {
  return ReverseTrialUtils.useIsInReverseTrial();
}
