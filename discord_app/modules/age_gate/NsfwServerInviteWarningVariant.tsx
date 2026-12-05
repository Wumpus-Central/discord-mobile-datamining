// discord_app/modules/age_gate/NsfwServerInviteWarningVariant.tsx
import Constants from "../../Constants.tsx";
import util from "../../intl/index.native.tsx";
import AgeVerificationUtils from "../age_assurance/AgeVerificationUtils.tsx";
import getAgeNoticeWarningDescriptions from "../age_assurance/age_notice/getAgeNoticeWarningDescriptions.tsx";
import AgeGroup2 from "../age_assurance/AgeGroup.tsx";
import size from "../../../_runtime/metro/00002__.js";

const AbortCodes = Constants.AbortCodes;
const result = size.fileFinishedImporting("modules/age_gate/NsfwServerInviteWarningVariant.tsx");

export function getNsfwServerInviteWarningVariant(arg0) {
  const tmp3 = getAgeNoticeWarningDescriptions.getAgeNoticeServerDescriptions()[arg0];
  const obj2 = { text: null, joins: false };
  const intl = util.intl;
  obj2.text = intl.string(util.t.FDSSia);
  if (AgeGroup2.AgeGroup.ADULT === arg0) {
    const obj3 = { description: tmp3, confirm: null, goBackIsPrimary: false };
    const obj4 = { text: null, joins: true };
    const intl2 = util.intl;
    obj4.text = intl2.string(util.t.wVq7uo);
    obj3.confirm = obj4;
    return obj3;
  } else if (AgeGroup2.AgeGroup.TEEN === arg0) {
    const obj5 = { description: tmp3, confirm: obj2, goBackIsPrimary: true };
    return obj5;
  } else if (AgeGroup2.AgeGroup.UNVERIFIED === arg0) {
    const obj6 = { description: tmp3, confirm: obj2, goBackIsPrimary: false };
    return obj6;
  }
}
export function useGatedAgeGroup() {
  const isVerifiedTeen = AgeVerificationUtils.useIsVerifiedTeen();
  const isVerifiedAdult = AgeVerificationUtils.useIsVerifiedAdult();
  const AgeGroup = AgeGroup2.AgeGroup;
  if (isVerifiedTeen) {
    let TEEN = AgeGroup.TEEN;
  } else {
    TEEN = isVerifiedAdult ? AgeGroup.ADULT : AgeGroup.UNVERIFIED;
  }
  return TEEN;
}
export function getNsfwServerInviteWarningAgeGroupForError(arg0) {
  if (AbortCodes.UNDER_MINIMUM_AGE === arg0) {
    let UNVERIFIED = AgeGroup2.AgeGroup.TEEN;
  } else if (tmp.AGE_GROUP_UNVERIFIED === arg0) {
    UNVERIFIED = AgeGroup2.AgeGroup.UNVERIFIED;
  } else {
    return null;
  }
  let tmp7 = null;
  if (tmp3Result.getIsInviteAcceptAgeGroupErrorsEnabled("invite_accept_error")) {
    tmp7 = UNVERIFIED;
  }
  return tmp7;
}
