// discord_app/modules/premium/referral_program/hooks/useReferralProgramBannerDetails.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import ReferralTrialStore from "../../ReferralTrialStore.tsx";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/referral_program/hooks/useReferralProgramBannerDetails.tsx");

export const MAX_REFERRALS_SENT = 3;
export function useReferralProgramBannerDetails() {
  items = [ReferralTrialStore];
  stateFromStoresArray = stateFromStoresArray(504).useStateFromStoresArray(items, () => authStore.getSentUserIds());
  const obj = stateFromStoresArray(504);
  const items1 = [UserStore];
  const items2 = [stateFromStoresArray];
  const stateFromStoresArray1 = stateFromStoresArray(504).useStateFromStoresArray(items1, () => {
    const mapped = stateFromStoresArray.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  });
  const effect = noop.useEffect(() => {
    closure_0 = async function _fetchRecipient(arg0) {
      await closure_0(c1[5]).getUser(closure_0);
      if (1 === tmp6) {
        c3 = 0;
        c1 = 3;
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c3 = 0;
      }
      return value;
    };
    const item = stateFromStoresArray.forEach((item) => {
      !(function fetchRecipient(item) {
        const self = this;
        const apply = closure_1_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(item);
    });
  }, items2);
  const obj3 = {
    referralSentUsers: stateFromStoresArray1,
    hasSentAllReferrals: 3 === stateFromStoresArray.length,
    refreshAt: null,
  };
  const obj2 = stateFromStoresArray(504);
  const items3 = [ReferralTrialStore];
  obj3.refreshAt = stateFromStoresArray(504).useStateFromStores(items3, () => authStore.getRefreshAt());
  return obj3;
}
