// discord_app/modules/age_assurance/useAgeGroupPresentation.tsx
import Constants from "../../Constants.tsx";
import util from "../../intl/index.native.tsx";
import HelpdeskUtilsDefault from "../../utils/HelpdeskUtils.tsx";
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils.tsx";
import AgeGroup from "AgeGroup.tsx";
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators.native.tsx";
import size from "../../../_runtime/metro/00002__.js";

const HelpdeskArticles = Constants.HelpdeskArticles;
let result = size.fileFinishedImporting("modules/age_assurance/useAgeGroupPresentation.tsx");

export function handleOpenAgeGatedContentArticle() {
  const obj = AgeVerificationActionCreatorsDefault;
  obj.openUrl(HelpdeskUtilsDefault.getArticleURL(HelpdeskArticles.AGE_VERIFICATION_LEARN_MORE));
}
export function handleShowAgeVerification() {
  const obj = AgeVerificationActionCreatorsDefault;
  const result = obj.showAgeVerificationGetStartedModal({
    entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.ACCOUNT_AGE_GROUP,
  });
}
export function useAgeGroupValueLabel() {
  const ageGroup = AgeGroup.useAgeGroup();
  if (AgeGroup.AgeGroup.ADULT === ageGroup) {
    const intl3 = util.intl;
    return intl3.string(util.t.XxRj7f);
  } else if (AgeGroup.AgeGroup.TEEN === ageGroup) {
    const intl2 = util.intl;
    return intl2.string(util.t.sK0dmH);
  } else if (AgeGroup.AgeGroup.UNVERIFIED === ageGroup) {
    const intl = util.intl;
    return intl.string(util.t.lKDPGA);
  }
}
