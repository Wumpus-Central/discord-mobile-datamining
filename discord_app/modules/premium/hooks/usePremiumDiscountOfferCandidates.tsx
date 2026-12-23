// discord_app/modules/premium/hooks/usePremiumDiscountOfferCandidates.tsx
import useStateFromStores from "../../../../discord_common/js/packages/flux/useStateFromStores.tsx";
import useDiscountOfferDefault from "useDiscountOffer.tsx";
import GenericUserOffersExperimentDefault from "../experiments/GenericUserOffersExperiment.tsx";
import UserOfferStore from "../../../stores/billing/UserOfferStore.tsx";

require = fn;
const PremiumConstants = fn(1394);
({
  PREMIUM_TIER_2_ANNUAL_V2_20_PERCENT_DISCOUNT_ID: closure_4,
  PREMIUM_TIER_2_ANNUAL_V2_30_PERCENT_DISCOUNT_ID: hasOwnProperty,
  PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_30_PERCENT_DISCOUNT_ID: closure_6,
  PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_40_PERCENT_DISCOUNT_ID: metroImportDefault,
  PREMIUM_TIER_2_LIKELIHOOD_DISCOUNT_ID: closure_8,
  PREMIUM_TIER_2_REACTIVATION_DISCOUNT_ID: closure_9,
  PREMIUM_TIER_2_REENGAGEMENT_1_MONTH_40_PERCENT_DISCOUNT_ID: closure_10,
  SubscriptionPlans: closure_11,
} = PremiumConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/hooks/usePremiumDiscountOfferCandidates.tsx");

export function usePremiumDiscountOfferCandidates(has, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = GenericUserOffersExperimentDefault;
  }
  const result = UserOfferStore.canFractionalPremiumUserUseOffer();
  const tmp4 = useDiscountOfferDefault(React5, result);
  const tmp5 = useDiscountOfferDefault(React6, result);
  const tmp6 = useDiscountOfferDefault(timestampProducer, result);
  const tmp7 = useDiscountOfferDefault(metroImportDefault, result);
  const tmp8 = useDiscountOfferDefault(refs, result);
  const tmp9 = useDiscountOfferDefault(React4, result);
  const tmp10 = useDiscountOfferDefault(hasOwnProperty, result);
  items = [UserOfferStore];
  const stateFromStores = useStateFromStores.useStateFromStores(items, () =>
    genericUserDiscountOfferId.getGenericUserDiscountOfferId(PREMIUM_MONTH_TIER_2.PREMIUM_MONTH_TIER_2),
  );
  let tmp12 = useDiscountOfferDefault(stateFromStores, result);
  if (null != has) {
    if (null != tmp4) {
      let tmp13 = null;
    }
    if (tmp13 == null) {
      if (null != has) {
        if (null != tmp5) {
          let tmp14 = null;
        }
        tmp13 = tmp14;
      }
      tmp14 = tmp5;
    }
    if (tmp13 == null) {
      if (null != has) {
        if (null != tmp6) {
          let tmp15 = null;
        }
        tmp13 = tmp15;
      }
      tmp15 = tmp6;
    }
    if (tmp13 == null) {
      if (null != has) {
        if (null != tmp7) {
          let tmp16 = null;
        }
        tmp13 = tmp16;
      }
      tmp16 = tmp7;
    }
    if (tmp13 == null) {
      if (null != has) {
        if (null != tmp8) {
          let tmp17 = null;
        }
        tmp13 = tmp17;
      }
      tmp17 = tmp8;
    }
    if (tmp13 == null) {
      if (null != has) {
        if (null != tmp9) {
          let tmp18 = null;
        }
        tmp13 = tmp18;
      }
      tmp18 = tmp9;
    }
    if (tmp13 == null) {
      if (null != has) {
        if (null != tmp10) {
          let tmp19 = null;
        }
        tmp13 = tmp19;
      }
      tmp19 = tmp10;
    }
    if (obj.useConfig({ location: "usePremiumDiscountOfferCandidates" }).enabled) {
      if (tmp12 == null) {
        tmp12 = tmp9;
      }
      if (tmp12 == null) {
        tmp12 = tmp10;
      }
      tmp13 = tmp12;
    }
    return tmp13;
  }
  tmp13 = tmp4;
}
