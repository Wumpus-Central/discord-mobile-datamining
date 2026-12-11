// === Module 16726: useAgeGroupPresentation ===

// Module 16726 (useAgeGroupPresentation)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2195 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5895 */;
import AgeGroup from "AgeGroup" /* 5928 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8029 */;
import size from "module_2" /* 2 */;

const HelpdeskArticles = Constants.HelpdeskArticles;
let result = size.fileFinishedImporting("modules/age_assurance/useAgeGroupPresentation.tsx");

export function handleOpenAgeGatedContentArticle() {
  const obj = AgeVerificationActionCreatorsDefault;
  obj.openUrl(HelpdeskUtilsDefault.getArticleURL(HelpdeskArticles.AGE_VERIFICATION_LEARN_MORE));
}
export function handleShowAgeVerification() {
  const obj = AgeVerificationActionCreatorsDefault;
  const result = obj.showAgeVerificationGetStartedModal({ entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.ACCOUNT_AGE_GROUP });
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