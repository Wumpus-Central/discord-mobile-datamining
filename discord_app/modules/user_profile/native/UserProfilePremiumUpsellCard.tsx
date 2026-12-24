// === Module 17178: UserProfilePremiumUpsellCard ===

// Module 17178 (UserProfilePremiumUpsellCard)
import Text_Text from "Text/Text" /* 5925 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7526 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7834 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import PremiumFeaturesCards from "PremiumFeaturesCards" /* 10327 */;
import openPremiumModalDefault from "openPremiumModal" /* 10451 */;
import UserProfileUpsellCardDefault from "UserProfileUpsellCard" /* 17091 */;
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell" /* 17177 */;
import noop from "module_19" /* 19 */;

require = fn;
function UpsellCardLayout(arg0) {
  ({ ctaText, description, onPress } = arg0);
  const obj = { ctaText, showLinearGradient: true, onPress, children: jsx(Text_Text.Text, { variant: "body-sm/normal", maxFontSizeMultiplier: 2.5, children: description }) };
  return jsx(UserProfileUpsellCardDefault, { ctaText, showLinearGradient: true, onPress, children: jsx(Text_Text.Text, { variant: "body-sm/normal", maxFontSizeMultiplier: 2.5, children: description }) });
}
function PreviewNitroCard() {
  navigation = navigation(1509).useNavigation();
  items = [navigation];
  const obj2 = { ctaText: null, description: null, onPress: null };
  const callback = noop.useCallback(() => {
    UserSettingsModalActionCreatorsDefault.setSection(constants4.PROFILE_CUSTOMIZATION_TRY_IT_OUT);
    navigation.push(constants4.PROFILE_CUSTOMIZATION_TRY_IT_OUT);
  }, items);
  const intl = navigation(1114).intl;
  obj2.ctaText = intl.string(navigation(1114).t.PxUx8e);
  const intl2 = navigation(1114).intl;
  obj2.description = intl2.string(navigation(1114).t.Tii53U);
  obj2.onPress = callback;
  return <UpsellCardLayout ctaText={null} description={null} onPress={null} />;
}
function GetNitroCard() {
  const nitroTrialCtaOverride = analyticsLocations(6217).useNitroTrialCtaOverride();
  analyticsLocations = useAnalyticsLocationsDefault(items).analyticsLocations;
  items = [analyticsLocations];
  let stringResult = nitroTrialCtaOverride;
  const callback = noop.useCallback(() => {
    const obj = { analyticsLocation: { page: constants2.USER_SETTINGS, section: constants3.SETTINGS_CUSTOMIZE_PROFILE_TRY_IT_OUT, object: constants.BUTTON_CTA }, analyticsLocations, premiumFeatureCardOrder: PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING };
    openPremiumModalDefault(obj);
  }, items);
  if (nitroTrialCtaOverride == null) {
    const intl = tmp(1114).intl;
    stringResult = intl.string(tmp(1114).t.pj0XBN);
  }
  const obj2 = { ctaText: stringResult, description: null, onPress: null };
  const intl2 = tmp(1114).intl;
  obj2.description = intl2.string(analyticsLocations(1114).t.ZFR9LF);
  obj2.onPress = callback;
  return <UpsellCardLayout ctaText={stringResult} description={null} onPress={null} />;
}
const Constants = fn(1071);
({ AnalyticsObjects: closure_4, AnalyticsPages: hasOwnProperty, AnalyticsSections: closure_6, UserSettingsSections: metroImportDefault } = Constants);
const jsx = fn(21).jsx;
let items = [AnalyticsLocationDefault.USER_SETTINGS_TRY_OUT_PREMIUM];
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePremiumUpsellCard.tsx");

export function UserProfilePremiumUpsellCard(arg0) {
  ({ isTryItOut, isVisible } = arg0);
  const obj = { isVisible, children: jsx(isTryItOut ? GetNitroCard : PreviewNitroCard, {}) };
  return jsx(UserProfileAnimatedFloatingUpsellDefault, { isVisible, children: jsx(isTryItOut ? GetNitroCard : PreviewNitroCard, {}) });
}