// discord_app/modules/age_assurance/native/AppStoreAgeAssurance.android.tsx
import PlayAgeSignals from "PlayAgeSignals.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_3 = {
  [fn(8394).AgeSignalsStatus.SHARED]: "SHARED",
  [fn(8394).AgeSignalsStatus.NOT_SHARED]: "NOT_SHARED",
  [fn(8394).AgeSignalsStatus.VERIFICATION_REQUIRED]: "VERIFICATION_REQUIRED",
};
let closure_4 = {
  [fn(8394).AgeRangeSource.TIER_A]: "TIER_A",
  [fn(8394).AgeRangeSource.TIER_B]: "TIER_B",
  [fn(8394).AgeRangeSource.TIER_C]: "TIER_C",
  [fn(8394).AgeRangeSource.TIER_D]: "TIER_D",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeAssurance.android.tsx");

export default {
  getAgeSignals() {
    return (async () => {
      function toAppStoreAgeCheck(ageLower) {
        const obj = {
          platform: "android",
          ageLower: ageLower.ageLower,
          ageUpper: ageLower.ageUpper,
          googleAgeSignalsStatus: null,
          googleAgeRangeSource: null,
          googleInstallId: null,
        };
        const ageSignalsStatus = ageLower.ageSignalsStatus;
        let tmp;
        if (null != ageSignalsStatus) {
          tmp = closure_1_3[ageSignalsStatus];
        }
        obj.googleAgeSignalsStatus = tmp;
        const ageRangeSource = ageLower.ageRangeSource;
        let tmp2;
        if (null != ageRangeSource) {
          tmp2 = closure_1_4[ageRangeSource];
        }
        obj.googleAgeRangeSource = tmp2;
        const installId = ageLower.installId;
        let tmp3;
        if (null != installId) {
          if ("" !== installId) {
            tmp3 = installId;
          }
        }
        obj.googleInstallId = tmp3;
        return obj;
      }
      await PlayAgeSignals.getAgeSignals();
      return toAppStoreAgeCheck(value);
    })();
  },
};
