// === Module 16618: AgeNoticeSettingsNotices ===

// Module 16618 (AgeNoticeSettingsNotices)
import nativeDefault from "native" /* 575 */;
import _modDef3626 from "module_3626" /* 3626 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5862 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5872 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5875 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5882 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8005 */;
import useUserIsTeen from "useUserIsTeen" /* 8303 */;
import useAgeGroupPresentation from "useAgeGroupPresentation" /* 11816 */;
import SafetySettingsUtils from "SafetySettingsUtils" /* 16485 */;
import handleOpenUnconfirmedAgeGroupSupportArticle from "handleOpenUnconfirmedAgeGroupSupportArticle" /* 16525 */;
import useProfilePrivacyLock from "useProfilePrivacyLock" /* 16619 */;
import useParentalControlSettings from "useParentalControlSettings" /* 16620 */;
import noop from "module_19" /* 19 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
function TeenNotice(noticeType) {
  noticeType = noticeType.noticeType;
  items = [noticeType];
  const effect = noop.useEffect(() => {
    const result = SafetySettingsUtils.trackSafetySettingsNoticeAnalytics(noticeType, constants.VIEWED);
  }, items);
  const items1 = [noticeType];
  let obj = { style: closure_10().container, children: null };
  const callback = noop.useCallback(() => {
    const result = useAgeGroupPresentation.handleOpenAgeGatedContentArticle();
    const result1 = SafetySettingsUtils.trackSafetySettingsNoticeAnalytics(noticeType, constants.LEARN_MORE);
  }, items1);
  const obj2 = { type: "info", message: null, role: "status" };
  const intl = noticeType(1113).intl;
  obj2.message = intl.format(noticeType.message, { handleOnAgeGatedContentHook: callback });
  obj.children = jsx(noticeType(8066).InlineNotice, { type: "info", message: null, role: "status" });
  return <View style={closure_10().container}>{null}</View>;
}
class MessageRequestsTeenNotice {
  constructor() {
    obj = { message: closure_1(closure_2[12])["5KHq55"], noticeType: SafetySettingsNoticeType.CONTENT_AND_SOCIAL_NOTICE };
    return jsx(TeenNotice, obj);
  }
}
function UnconfirmedNotice(noticeType) {
  let AGE_CONFIRMATION_NOTICE = noticeType.noticeType;
  if (AGE_CONFIRMATION_NOTICE === undefined) {
    AGE_CONFIRMATION_NOTICE = constants2.AGE_CONFIRMATION_NOTICE;
  }
  let CONTENT_AND_SOCIAL_NOTICE = noticeType.entryPoint;
  if (CONTENT_AND_SOCIAL_NOTICE === undefined) {
    CONTENT_AND_SOCIAL_NOTICE = AGE_CONFIRMATION_NOTICE(5872).AgeVerificationModalEntryPoint.CONTENT_AND_SOCIAL_NOTICE;
  }
  items = [AGE_CONFIRMATION_NOTICE];
  const effect = noop.useEffect(() => {
    const result = SafetySettingsUtils.trackSafetySettingsNoticeAnalytics(AGE_CONFIRMATION_NOTICE, constants.VIEWED);
  }, items);
  const items1 = [AGE_CONFIRMATION_NOTICE];
  const items2 = [CONTENT_AND_SOCIAL_NOTICE, AGE_CONFIRMATION_NOTICE];
  const callback = noop.useCallback(() => {
    const result = handleOpenUnconfirmedAgeGroupSupportArticle.handleOpenUnconfirmedAgeGroupSupportArticle();
    const result1 = SafetySettingsUtils.trackSafetySettingsNoticeAnalytics(AGE_CONFIRMATION_NOTICE, constants.LEARN_MORE);
  }, items1);
  let obj = { style: closure_10().container, children: null };
  const callback1 = noop.useCallback(() => {
    const result = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal({ entryPoint: CONTENT_AND_SOCIAL_NOTICE });
    const obj2 = { entryPoint: CONTENT_AND_SOCIAL_NOTICE };
    const result1 = SafetySettingsUtils.trackSafetySettingsNoticeAnalytics(AGE_CONFIRMATION_NOTICE, constants.CONFIRM_AGE);
  }, items2);
  let obj2 = { type: "info", message: null, role: "status", action: null };
  const intl = AGE_CONFIRMATION_NOTICE(1113).intl;
  obj2.message = intl.format(noticeType.message, { handleOnAgeGatedContentHook: callback });
  const obj3 = { text: null, onPress: null };
  const intl2 = AGE_CONFIRMATION_NOTICE(1113).intl;
  obj3.text = intl2.string(AGE_CONFIRMATION_NOTICE(1113).t.FDSSia);
  obj3.onPress = callback1;
  obj2.action = obj3;
  obj.children = jsx(AGE_CONFIRMATION_NOTICE(8066).InlineNotice, { type: "info", message: null, role: "status", action: null });
  return <View style={closure_10().container}>{null}</View>;
}
class MessageRequestsUnconfirmedNotice {
  constructor() {
    obj = { message: closure_1(closure_2[12]).tGsCdS };
    return jsx(UnconfirmedNotice, obj);
  }
}
const View = fn(17).View;
let closure_6 = fn(5881).AGE_NOTICE_SETTINGS_LOCATION;
const Constants = fn(7976);
({ SafetySettingsNoticeAction: metroImportDefault, SafetySettingsNoticeType: closure_8 } = Constants);
const jsx = fn(21).jsx;
const createStyles = fn(5218);
let obj2 = { container: { marginBottom: nativeDefault.space.PX_8 } };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsNotices.tsx");

export function ContentFiltersTeenNotice() {
  return <TeenNotice message={_modDef3626.HBnyJM} noticeType={constants2.SENSITIVE_CONTENT_FILTER_TEEN_NOTICE} />;
}
export { MessageRequestsTeenNotice };
export function ContentFiltersUnconfirmedNotice() {
  return <UnconfirmedNotice message={_modDef3626.HGJo1F} />;
}
export { MessageRequestsUnconfirmedNotice };
export function ProfilePrivacyNotice() {
  const profilePrivacyNoticeVariant = useProfilePrivacyLock.useProfilePrivacyNoticeVariant();
  if ("unconfirmed" === profilePrivacyNoticeVariant) {
    const obj2 = { message: _modDef3626.HGJo1F, noticeType: constants2.PROFILE_PRIVACY_NOTICE, entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PROFILE_VISIBILITY_SETTINGS };
    return <UnconfirmedNotice message={_modDef3626.HGJo1F} noticeType={constants2.PROFILE_PRIVACY_NOTICE} entryPoint={AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PROFILE_VISIBILITY_SETTINGS} />;
  } else if ("teen" === profilePrivacyNoticeVariant) {
    const obj3 = { message: _modDef3626.HBnyJM, noticeType: constants2.PROFILE_PRIVACY_NOTICE };
    return <TeenNotice message={_modDef3626.HBnyJM} noticeType={constants2.PROFILE_PRIVACY_NOTICE} />;
  } else if (undefined === profilePrivacyNoticeVariant) {
    return null;
  }
}
export function useIsEnabled() {
  return AgeNoticeExperiment.useIsAgeNoticeEnabled(closure_6);
}
export function shouldShowUnconfirmedNotice() {
  let hasAgeGatedFeaturesResult = RegionalFeatureConfigUtils.hasAgeGatedFeatures();
  if (hasAgeGatedFeaturesResult) {
    hasAgeGatedFeaturesResult = !AgeVerificationUtils.isAgeVerified();
    const tmpResult = AgeVerificationUtils;
  }
  if (hasAgeGatedFeaturesResult) {
    hasAgeGatedFeaturesResult = AgeNoticeExperiment.isAgeNoticeEnabled(closure_6);
    const tmpResult2 = AgeNoticeExperiment;
  }
  return hasAgeGatedFeaturesResult;
}
export function shouldShowTeenNotice() {
  const currentUser = UserStore.getCurrentUser();
  let nsfwAllowed;
  if (currentUser != null) {
    nsfwAllowed = currentUser.nsfwAllowed;
  }
  let isAgeNoticeEnabledResult = false === nsfwAllowed;
  if (isAgeNoticeEnabledResult) {
    isAgeNoticeEnabledResult = AgeNoticeExperiment.isAgeNoticeEnabled(closure_6);
  }
  return isAgeNoticeEnabledResult;
}
export function useMessageRequestsNoticeVariant() {
  const isParentallyControlled = useParentalControlSettings.useIsParentallyControlled();
  const hasAgeGatedFeatures = RegionalFeatureConfigUtils.useHasAgeGatedFeatures();
  const isAgeVerified = AgeVerificationUtils.useIsAgeVerified();
  useUserIsTeen;
  if (!isParentallyControlled) {
    if (!hasAgeGatedFeatures) {
      if (tmp7) {
        let str = "teen";
      }
    } else {
      str = "unconfirmed";
    }
    if (null != str) {
      if (tmpResult.isAgeNoticeEnabled(closure_6)) {
        return str;
      }
      tmpResult = AgeNoticeExperiment;
    }
  }
}
export function MessageRequestsNotice() {
  const isParentallyControlled = useParentalControlSettings.useIsParentallyControlled();
  const hasAgeGatedFeatures = RegionalFeatureConfigUtils.useHasAgeGatedFeatures();
  const isAgeVerified = AgeVerificationUtils.useIsAgeVerified();
  useUserIsTeen;
  let tmp8;
  if (!isParentallyControlled) {
    if (!hasAgeGatedFeatures) {
      if (tmp7) {
        let str = "teen";
      }
    } else {
      str = "unconfirmed";
    }
    if (null != str) {
      if (tmpResult.isAgeNoticeEnabled(closure_6)) {
        tmp8 = str;
      }
      tmpResult = AgeNoticeExperiment;
    }
  }
  if ("unconfirmed" === tmp8) {
    return <MessageRequestsUnconfirmedNotice />;
  } else if ("teen" === tmp8) {
    return <MessageRequestsTeenNotice />;
  } else if (undefined === tmp8) {
    return null;
  }
}