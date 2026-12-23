// discord_app/modules/premium/hooks/usePremiumTrialOfferCandidates.tsx
import GenericUserOffersExperimentDefault from "../experiments/GenericUserOffersExperiment.tsx";
import UserOfferStore from "../../../stores/billing/UserOfferStore.tsx";
import ReferralTrialStore from "../ReferralTrialStore.tsx";

const require = globalThis.__r;

const require = fn;
const PremiumConstants = fn(1394);
({
  PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID: hasOwnProperty,
  PREMIUM_TIER_2_REACTIVATION_TRIAL_ID: closure_6,
  PREMIUM_TIER_2_HFU_ONE_WEEK_TRIAL_ID: metroImportDefault,
  PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID: closure_8,
  PREMIUM_TIER_2_HFU_ONE_MONTH_TRIAL_ID: closure_9,
  PREMIUM_TIER_2_AUTH3_TRIAL_ID: closure_10,
  PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID: closure_11,
  PREMIUM_TIER_2_REFERRAL_TRIAL_ID: closure_12,
  PREMIUM_TIER_2_REVERSE_FOLLOWUP_TRIAL_ID: map1,
  PREMIUM_TIER_2_TRIAL_FOR_EVERYONE_TRIAL_ID: closure_14,
} = PremiumConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumTrialOfferCandidates.tsx");

export function usePremiumTrialOfferCandidates(arg0, has, arg2) {
  _require = arg0;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = GenericUserOffersExperimentDefault;
  }
  const trialOffer = require("useTrialOffer").useTrialOffer(closure_5);
  const obj2 = require("useTrialOffer");
  const trialOffer1 = require("useTrialOffer").useTrialOffer(closure_6);
  const obj3 = require("useTrialOffer");
  items = [UserOfferStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => {
    items = [closure_1_7, closure_1_8, closure_1_9, closure_1_11];
    return authStore.getAnyOfUserTrialOfferId(items);
  });
  const obj4 = require("useStateFromStores");
  const trialOffer2 = require("useTrialOffer").useTrialOffer(stateFromStores);
  const obj5 = require("useTrialOffer");
  const trialOffer3 = require("useTrialOffer").useTrialOffer(closure_10);
  const obj6 = require("useTrialOffer");
  const trialOffer4 = require("useTrialOffer").useTrialOffer(closure_13);
  const obj7 = require("useTrialOffer");
  let trialOffer5 = require("useTrialOffer").useTrialOffer(closure_12);
  const obj8 = require("useTrialOffer");
  const trialOffer6 = require("useTrialOffer").useTrialOffer(closure_14);
  const obj9 = require("useTrialOffer");
  const items1 = [UserOfferStore];
  const stateFromStores1 = require("useStateFromStores").useStateFromStores(items1, () =>
    authStore.getGenericUserTrialOfferId(),
  );
  const obj10 = require("useStateFromStores");
  const trialOffer7 = require("useTrialOffer").useTrialOffer(stateFromStores1);
  const obj11 = require("useTrialOffer");
  const items2 = [ReferralTrialStore];
  const stateFromStores2 = require("useStateFromStores").useStateFromStores(items2, () => {
    let tmp2 = null;
    if (undefined !== closure_0) {
      let relevantUserTrialOffer = ReferralTrialStore.getRelevantUserTrialOffer(tmp);
      if (relevantUserTrialOffer == null) {
        relevantUserTrialOffer = null;
      }
      tmp2 = relevantUserTrialOffer;
    }
    return tmp2;
  });
  if (null != has) {
    if (null != trialOffer5) {
      let tmp14 = null;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != stateFromStores2) {
          let tmp15 = null;
        }
        tmp14 = tmp15;
      }
      tmp15 = stateFromStores2;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != trialOffer6) {
          let tmp16 = null;
        }
        tmp14 = tmp16;
      }
      tmp16 = trialOffer6;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != trialOffer) {
          let tmp17 = null;
        }
        tmp14 = tmp17;
      }
      tmp17 = trialOffer;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != trialOffer1) {
          let tmp18 = null;
        }
        tmp14 = tmp18;
      }
      tmp18 = trialOffer1;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != trialOffer2) {
          let tmp19 = null;
        }
        tmp14 = tmp19;
      }
      tmp19 = trialOffer2;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != trialOffer3) {
          let tmp20 = null;
        }
        tmp14 = tmp20;
      }
      tmp20 = trialOffer3;
    }
    if (tmp14 == null) {
      if (null != has) {
        if (null != trialOffer4) {
          let tmp21 = null;
        }
        tmp14 = tmp21;
      }
      tmp21 = trialOffer4;
    }
    if (obj.useConfig({ location: "usePremiumTrialOfferCandidates" }).enabled) {
      if (trialOffer5 == null) {
        trialOffer5 = stateFromStores2;
      }
      if (trialOffer5 == null) {
        trialOffer5 = trialOffer6;
      }
      if (trialOffer5 == null) {
        trialOffer5 = trialOffer7;
      }
      if (trialOffer5 == null) {
        trialOffer5 = trialOffer4;
      }
      tmp14 = trialOffer5;
    }
    return tmp14;
  }
  tmp14 = trialOffer5;
  const obj12 = require("useStateFromStores");
}
