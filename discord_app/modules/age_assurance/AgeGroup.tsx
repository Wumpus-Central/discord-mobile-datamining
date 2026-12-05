// discord_app/modules/age_assurance/AgeGroup.tsx
import AgeVerificationUtils from "AgeVerificationUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const AgeGroup = { ADULT: "adult", TEEN: "teen", UNVERIFIED: "unverified" };
const result = size.fileFinishedImporting("modules/age_assurance/AgeGroup.tsx");

export { AgeGroup };
export function useAgeGroup() {
  const obj = AgeVerificationUtils;
  const isAgeVerified = obj.useIsAgeVerified();
  if (obj2.useIsVerifiedTeen()) {
    let TEEN = tmp2.TEEN;
  } else {
    TEEN = isAgeVerified ? tmp2.ADULT : tmp2.UNVERIFIED;
  }
  return TEEN;
}
export function getAgeGroup() {
  const obj = AgeVerificationUtils;
  if (obj.isVerifiedTeen()) {
    let TEEN = obj.TEEN;
  } else {
    TEEN = AgeVerificationUtils.isAgeVerified() ? tmp3.ADULT : tmp3.UNVERIFIED;
    const tmpResult = AgeVerificationUtils;
  }
  return TEEN;
}
