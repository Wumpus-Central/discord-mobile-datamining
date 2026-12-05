// discord_app/modules/user_profile/native/UserProfileEditForm.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import PremiumUtilsDefault from "../../../utils/PremiumUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useKeyboardIsOpenDefault from "../../keyboard/native/useKeyboardIsOpen.tsx";
import useAnalyticsLocations from "../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import ProfileCustomizationUtils from "../../profile_customization/ProfileCustomizationUtils.tsx";
import UserProfileActionCreators from "../UserProfileActionCreators.tsx";
import useUserProfileColors from "../hooks/native/useUserProfileColors.tsx";
import UserProfileSharedStylesDefault from "UserProfileSharedStyles.tsx";
import BadgeDirectoryActionCreators from "../../badges/BadgeDirectoryActionCreators.tsx";
import UserProfilePrimaryInfoDefault from "UserProfilePrimaryInfo.tsx";
import UserProfileEditFormKeyboardAvoidingContextDefault from "UserProfileEditFormKeyboardAvoidingContext.tsx";
import MobileWidgetEditingExperiment from "../experiments/MobileWidgetEditingExperiment.tsx";
import PendingBadgeSettings from "../../badges/PendingBadgeSettings.tsx";
import useOpenChangeBannerActionSheetDefault from "../hooks/native/useOpenChangeBannerActionSheet.tsx";
import UserProfileEditBannerButtonDefault from "UserProfileEditBannerButton.tsx";
import UserProfileEditFormSharedStylesDefault from "UserProfileEditFormSharedStyles.tsx";
import UserProfileEditFormTextFieldDefault from "UserProfileEditFormTextField.tsx";
import UserProfilePrimaryGuildEditButtonDefault from "UserProfilePrimaryGuildEditButton.tsx";
import _modDef16492 from "../../../../_runtime/metro/16492__.js";
import UserProfileDisplayNameStylesEditButtonDefault from "UserProfileDisplayNameStylesEditButton.tsx";
import UserProfileHexagonCampaignDisplayNameStyleEditButtonDefault from "UserProfileHexagonCampaignDisplayNameStyleEditButton.tsx";
import UserProfileBadgesEditButtonDefault from "UserProfileBadgesEditButton.tsx";
import UserProfileEditThemeDefault from "UserProfileEditTheme.tsx";
import UserProfileAvatarDecorationEditButtonDefault from "UserProfileAvatarDecorationEditButton.tsx";
import UserProfileEffectEditButtonDefault from "UserProfileEffectEditButton.tsx";
import UserProfileFrameEditButtonDefault from "UserProfileFrameEditButton.tsx";
import UserProfileNameplateEditButtonDefault from "UserProfileNameplateEditButton.tsx";
import UserProfileTypingIndicatorEditButtonDefault from "../../custom_typing_indicator/native/UserProfileTypingIndicatorEditButton.tsx";
import UserProfilePremiumTryItOutSectionDefault from "UserProfilePremiumTryItOutSection.tsx";
import UserProfileEditFormMainPageContextDefault from "UserProfileEditFormMainPageContext.tsx";
import UserProfileEditFormTabsDefault from "UserProfileEditFormTabs.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "../../badges/BadgeDirectoryStore.tsx";
import ProfileCustomizationNavigationStore from "../../profile_customization/ProfileCustomizationNavigationStore.tsx";
import 01658__ from "../../../../_runtime/metro/01658__.js";

const useAnalyticsLocationsDefault = useAnalyticsLocations;

const useSafeAreaInsetsKeyboardAwareDefault = tmp(7295);
const useDisplayProfileDefault = tmp(8732);
const useMeasuredLayoutDefault = tmp(8800);
const useProfileThemeDefault = tmp(8806);
const useBadgesDefault = tmp(8813);
const useFetchCollectiblesCategoriesAndPurchasesDefault = tmp(10386);
const useSafeAreaAvoidingInputsDefault = tmp(11389);
const UserProfileCustomStatusBubbleDefault = tmp(14662);
const useUserProfileBannerHeightDefault = tmp(15572);
const UserProfileFixedBackgroundDefault = tmp(15575);
const EditUserProfileAvatarDefault = tmp(16400);
const useUserProfileEditFormDefault = tmp(16410);
const useStickyEditFormHeadersDefault = tmp(16417);
const useScrollToUserProfileEditFormSectionDefault = tmp(16430);
const useTryItOutUpsellScrollTrackingDefault = tmp(16493);
const UserProfilePremiumTryItOutUpsellDefault = tmp(16539);
require = fn;
function EditUserProfileBanner(arg0) {
  ({ user, displayProfile, pendingBanner, tryItOutBanner, isTryItOut, pendingAvatarSrc, pendingAccentColor, pendingThemeColors, disabled } = arg0);
  if (isTryItOut) {
    if (tryItOutBanner == null) {
      tryItOutBanner = obj4;
    }
    pendingBanner = tryItOutBanner;
  }
  const canUseCollectiblesResult = PremiumUtilsDefault.canUseCollectibles(user);
  const analyticsLocations = useAnalyticsLocationsDefault(AnalyticsLocationDefault.EDIT_BANNER).analyticsLocations;
  const obj2 = { user, analyticsLocations, isTryItOut, showRemoveBanner: null };
  const tmp6 = useOpenChangeBannerActionSheetDefault;
  let banner;
  if (displayProfile != null) {
    banner = displayProfile.banner;
  }
  obj2.showRemoveBanner = ProfileCustomizationUtils.showRemoveBanner(pendingBanner, banner);
  obj4 = { value: analyticsLocations, children: null };
  const obj5 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: null, showProfilePreviewButton: null, onPressEdit: null, editButtonAccessibilityLabel: null, editDisabled: null };
  let banner1;
  const tmp6Result = tmp6(obj2);
  if (displayProfile != null) {
    banner1 = displayProfile.banner;
  }
  obj5.bannerSafeArea = 12;
  obj5.showProfilePreviewButton = canUseCollectiblesResult;
  obj5.onPressEdit = tmp6Result;
  const intl = util.intl;
  obj5.editButtonAccessibilityLabel = intl.string(util.t.VqsHy0);
  obj5.editDisabled = disabled;
  obj4.children = colors(UserProfileEditBannerButtonDefault, obj5);
  return colors(useAnalyticsLocations.AnalyticsLocationProvider, obj4);
}
function ProfileThemeContainerColors(arg0) {
  ({ profileTheme, children } = arg0);
  const userProfileColors = useUserProfileColors.useUserProfileColors(profileTheme);
  const obj2 = { children: children({ containerBackground: userProfileColors.containerBackground, containerBorderColor: userProfileColors.containerBorderColor }) };
  return colors(closure_1_16, obj2);
}
function MainUserProfileEditForm(arg0) {
  const obj2 = {};
  const isMobileWidgetEditingEnabled = MobileWidgetEditingExperiment.useIsMobileWidgetEditingEnabled("UserProfileEditForm");
  const merged = Object.assign(arg0);
  obj2.isWidgetEditingEnabled = isMobileWidgetEditingEnabled;
  return colors(UserProfileEditFormContent, obj2);
}
function UserProfileEditFormContent(currentUser) {
  currentUser = currentUser.currentUser;
  _require = currentUser;
  ({ header, autoFocusElement } = currentUser);
  importDefault = autoFocusElement;
  const initialTab = currentUser.initialTab;
  dependencyMap = initialTab;
  let flag = currentUser.isTryItOut;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = currentUser.isWidgetEditingEnabled;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let sharedValue1;
  let ref1;
  let ref2;
  let ref3;
  let ref4;
  let onFocus;
  value = undefined;
  isSubmitting = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  pendingThemeColors = undefined;
  c23 = undefined;
  c24 = undefined;
  tryItOutThemeColors = undefined;
  c26 = undefined;
  c27 = undefined;
  c28 = undefined;
  c29 = undefined;
  pendingBadgeDisplayOrder = undefined;
  let pendingBadgeHiddenBadges;
  c32 = undefined;
  c33 = undefined;
  let displayProfile;
  closure_35 = undefined;
  let pendingAvatarSrc;
  closure_37 = undefined;
  let stateFromStores;
  let stateFromStoresArray;
  let badges;
  let catalogBadges;
  c42 = undefined;
  c43 = undefined;
  closure_44 = undefined;
  closure_45 = undefined;
  let str2;
  let str3;
  let str4;
  let hasCustomProfileTheme;
  closure_51 = undefined;
  flag2 = undefined;
  c53 = undefined;
  measureTabsY = undefined;
  c55 = undefined;
  c56 = undefined;
  let errorMessage;
  let first3;
  let first4;
  c60 = undefined;
  closure_61 = undefined;
  let tmp = importDefault;
  let obj = dependencyMap;
  let tmp2 = UserProfileSharedStylesDefault();
  const tmp3 = UserProfileEditFormSharedStylesDefault();
  const formContainer = tmp3;
  ProfileCustomizationNavigationStore = require("BioMaxLengthExperiment").useBioMaxLength({ location: "user_profile_edit_form" });
  let obj2 = require("BioMaxLengthExperiment");
  const tmp6 = c20();
  UserProfileSections = tmp6;
  const tmp5 = useKeyboardIsOpenDefault();
  const animatedRef = require("../../../../_runtime/metro/01658__.js").useAnimatedRef();
  let obj3 = require("../../../../_runtime/metro/01658__.js");
  const sharedValue = require("../../../../_runtime/metro/01658__.js").useSharedValue(0);
  obj4 = require("../../../../_runtime/metro/01658__.js");
  let tmp9 = flag2;
  if (flag2) {
    tmp9 = initialTab === UserProfileSections.WIDGETS;
  }
  sharedValue1 = require("../../../../_runtime/metro/01658__.js").useSharedValue(tmp9);
  ref1 = flag.useRef(null);
  ref2 = flag.useRef(null);
  ref3 = flag.useRef(null);
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets;
  const PX_16 = nativeDefault.space.PX_16;
  ref4 = flag.useRef(null);
  let obj7 = { insets, inputs: null, scrollViewRef: null };
  items = [{ ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } }, { ref: ref2, offset: { type: "toRef", ref: ref3, extraOffset: PX_16 } }, , ];
  let obj10 = { ref: ref3, offset: null };
  let obj11 = { type: "toValue", value: null };
  let obj5 = require("../../../../_runtime/metro/01658__.js");
  let obj8 = { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } };
  let obj9 = { ref: ref2, offset: { type: "toRef", ref: ref3, extraOffset: PX_16 } };
  obj11.value = nativeDefault.space.PX_64;
  obj10.offset = obj11;
  items[2] = obj10;
  let obj12 = { ref: ref4, offset: null };
  let tmpResult = useSafeAreaAvoidingInputsDefault;
  obj12.offset = { type: "toValue", value: nativeDefault.space.PX_80 };
  items[3] = obj12;
  obj7.inputs = items;
  obj7.scrollViewRef = animatedRef;
  onFocus = tmpResult(obj7).onFocus;
  let items1 = [onFocus];
  value = flag.useMemo(() => ({ focusedInputRef: ref4, onInputFocus: onFocus }), items1);
  const tmp17 = useUserProfileEditFormDefault();
  ({ errors, isSubmitting } = tmp17);
  ({ pendingAvatarDecoration: c18, pendingProfileEffect: c19, pendingProfileFrame: c20, pendingNameplate: c21, pendingThemeColors } = tmp17);
  ({ tryItOutAvatarDecoration: c23, tryItOutProfileEffect: c24, tryItOutThemeColors } = tmp17);
  ({ tryItOutDisplayNameStyles: c26, pendingGlobalName: c27, pendingPronouns: c28, pendingBio: c29, pendingBadgeDisplayOrder } = tmp17);
  pendingBadgeHiddenBadges = tmp17.pendingBadgeHiddenBadges;
  ({ pendingPrimaryGuildId: c32, pendingDisplayNameStyles: c33, pendingAvatar, pendingBanner, pendingAccentColor, tryItOutBanner, pendingLegacyUsernameDisabled } = tmp17);
  useFetchCollectiblesCategoriesAndPurchasesDefault();
  let obj13 = { type: "toValue", value: nativeDefault.space.PX_80 };
  const guildAutomodProfileQuarantineErrors = require("AutomodQuarantineUtils").useGuildAutomodProfileQuarantineErrors();
  let str = currentUser.id;
  const tmp4Result = require("AutomodQuarantineUtils");
  if (str == null) {
    str = "";
  }
  const tmpResult1Result = useDisplayProfileDefault(str);
  displayProfile = tmpResult1Result;
  const tmpResult6 = useDisplayProfileDefault;
  const customStatusActivity = require("userSettingToActivity").useCustomStatusActivity();
  const tmp4Result10 = require("userSettingToActivity");
  closure_35 = "profile" === require("CustomTypingIndicatorExperiment").useCustomTypingIndicatorConfig("UserProfileEditForm").entryPoint;
  const tmp4Result11 = require("CustomTypingIndicatorExperiment");
  pendingAvatarSrc = require("RecentAvatarUtils").getPendingAvatarSrc({ userId: currentUser.id, image: pendingAvatar });
  let tmp24 = useBadgesDefault(tmpResult1Result, pendingLegacyUsernameDisabled);
  closure_37 = tmp24;
  let obj14 = { userId: currentUser.id, image: pendingAvatar };
  const tmp4Result12 = require("RecentAvatarUtils");
  let items2 = [formContainer];
  stateFromStores = require("initialize").useStateFromStores(items2, () => BadgeDirectoryStore.hasCatalogFor(_undefined.id));
  const tmp4Result13 = require("initialize");
  let items3 = [formContainer];
  stateFromStoresArray = require("initialize").useStateFromStoresArray(items3, () => BadgeDirectoryStore.getBadges(_undefined.id));
  const items4 = [currentUser.id];
  const effect = obj6.useEffect(() => {
    if (!tmp2) {
      const badgeDirectory = BadgeDirectoryActionCreators.fetchBadgeDirectory(_undefined.id);
    }
    tmp2 = BadgeDirectoryStore.hasCatalogFor(_undefined.id) && !BadgeDirectoryStore.isCatalogStaleFor(_undefined.id);
  }, items4);
  const items5 = [tmp24, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  badges = obj6.useMemo(() => PendingBadgeSettings.getPendingProfileBadges(closure_37, stateFromStoresArray, { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges }), items5);
  const items6 = [stateFromStores, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  catalogBadges = obj6.useMemo(() => {
    let found = null;
    if (stateFromStores) {
      const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
      const result = PendingBadgeSettings.applyPendingBadgeSettings(stateFromStoresArray, obj2);
      found = result.filter((owned) => owned.owned && !owned.hidden);
    }
    return found;
  }, items6);
  let someResult = !stateFromStores;
  if (stateFromStores) {
    someResult = stateFromStoresArray.some((owned) => owned.owned);
  }
  c42 = someResult;
  const tmp4Result14 = require("initialize");
  let result = PremiumUtilsDefault.canUsePremiumProfileCustomization(currentUser);
  c43 = result;
  const tmpResult7 = PremiumUtilsDefault;
  closure_44 = require("HexagonCampaignPerkAvailability").useHexagonCampaignPerkAvailability(ref1.DISPLAY_NAME_STYLE, "UserProfileEditForm");
  let tmp29 = !result;
  if (!result) {
    tmp29 = !tmp5;
  }
  const tmp4Result15 = require("HexagonCampaignPerkAvailability");
  const enabled = require("UserProfilePremiumTryItOutMobileRefreshExperiment").useTryItOutMobileRefreshConfig("UserProfileEditForm").enabled;
  let tmp30 = enabled;
  if (enabled) {
    tmp30 = !result;
  }
  if (tmp30) {
    tmp30 = !flag;
  }
  closure_45 = tmp30;
  str2 = currentUser.globalName;
  if (str2 == null) {
    str2 = "";
  }
  str3 = undefined;
  if (tmpResult1Result != null) {
    str3 = tmpResult1Result.pronouns;
  }
  if (str3 == null) {
    str3 = "";
  }
  str4 = undefined;
  if (tmpResult1Result != null) {
    str4 = tmpResult1Result.bio;
  }
  if (str4 == null) {
    str4 = "";
  }
  let obj15 = { user: currentUser, displayProfile: tmpResult1Result, pendingThemeColors: null, isPreview: null };
  let tmp32 = pendingThemeColors;
  const tmp4Result16 = require("UserProfilePremiumTryItOutMobileRefreshExperiment");
  if (flag) {
    tmp32 = tryItOutThemeColors;
  }
  obj15.pendingThemeColors = tmp32;
  obj15.isPreview = flag;
  const tmpResult3Result = useProfileThemeDefault(obj15);
  const primaryColor = tmpResult3Result.primaryColor;
  hasCustomProfileTheme = tmp34;
  let obj16 = { backgroundColor: null };
  ({ theme, secondaryColor } = tmpResult3Result);
  const tmpResult8 = useProfileThemeDefault;
  obj16.backgroundColor = require("useUserProfileColors").useUserProfileColors(tmpResult3Result).avatarBackground;
  const tmp35 = useMeasuredLayoutDefault();
  const height = tmp35.height;
  let num = 0;
  ({ ref, onLayout, width } = tmp35);
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result17 = require("useUserProfileColors");
  const sum = insets.bottom + nativeDefault.space.PX_16;
  if (tmp29) {
  }
  const tmp38 = useTryItOutUpsellScrollTrackingDefault(sharedValue, sum);
  closure_51 = tmp38;
  const tmp36 = useUserProfileBannerHeightDefault(width);
  const items7 = [tryItOutThemeColors, sharedValue1, enabled, tmp38.isScrolledAboveTryItOutSection];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp39, tmp40, tmp41, tmp42] = items7;
  class UserProfileEditFormTsx1 {
    constructor() {
      value = closure_0.get();
      tmp2 = !value;
      if (!value) {
        tmp3 = closure_1;
        value1 = !closure_1;
        if (closure_1) {
          tmp5 = closure_2;
          value1 = closure_2.get();
        }
        tmp2 = value1;
      }
      return tmp2;
    }
  }
  const items8 = [tmp40, tmp41, tmp42];
  UserProfileEditFormTsx1.__closure = items8;
  UserProfileEditFormTsx1.__workletHash = 15686158441315;
  UserProfileEditFormTsx1.__initData = tmp39;
  const derivedValue = require("../../../../_runtime/metro/01658__.js").useDerivedValue(UserProfileEditFormTsx1);
  let tmp44 = tmp30;
  if (tmp30) {
    tmp44 = flag2;
  }
  flag2 = tmp44;
  const tmp4Result18 = require("../../../../_runtime/metro/01658__.js");
  if (tmp30) {
    const onScroll = tmp38.onScroll;
  }
  const tmpResult4Result = useStickyEditFormHeadersDefault(sharedValue, animatedRef, onScroll);
  ({ tabsAnchorRef: c53, measureTabsY } = tmpResult4Result);
  ({ tabsTranslateY: c55, handleTabsBarLayout: c56 } = tmpResult4Result);
  const items9 = [tmp44, tmp38, flag2, measureTabsY];
  ({ headerStyle, handleHeaderLayout, tabsBarHeight, scrollHandler } = tmpResult4Result);
  errorMessage = undefined;
  const callback = obj6.useCallback((arg0, arg1) => {
    if (flag2) {
      closure_51.onContentSizeChange(arg0, arg1);
    }
    if (flag2) {
      measureTabsY();
    }
  }, items9);
  if (errors != null) {
    const username = errors.username;
    if (username != null) {
      errorMessage = username[0];
    }
  }
  if (errorMessage == null) {
    const global_name = errors.global_name;
    let first1;
    if (global_name != null) {
      first1 = global_name[0];
    }
    errorMessage = first1;
  }
  if (errorMessage == null) {
    let first2;
    if (guildAutomodProfileQuarantineErrors != null) {
      const nick = guildAutomodProfileQuarantineErrors.nick;
      if (nick != null) {
        first2 = nick[0];
      }
    }
    errorMessage = first2;
  }
  const pronouns = errors.pronouns;
  first3 = undefined;
  if (pronouns != null) {
    first3 = pronouns[0];
  }
  const bio = errors.bio;
  first4 = undefined;
  if (bio != null) {
    first4 = bio[0];
  }
  let stringResult = null;
  if (Object.keys(errors).length > 0) {
    stringResult = null;
    if (null == first4) {
      let intl = tmp4(1113).intl;
      stringResult = intl.string(tmp4(1113).t["84MExs"]);
    }
  }
  c60 = stringResult;
  const field = ProfileCustomizationNavigationStore.useField("scrollPosition");
  let tmp57;
  const tmpResult9 = useStickyEditFormHeadersDefault;
  if (flag2) {
    tmp57 = tabsBarHeight;
  }
  closure_61 = useScrollToUserProfileEditFormSectionDefault(animatedRef, field, tmp57);
  let obj17 = { theme, primaryColor, secondaryColor, children: null };
  let obj18 = { ref, style: tmp3.container, onLayout, children: null };
  const items10 = [onFocus(UserProfileFixedBackgroundDefault, { gradientHeight: num, bannerHeight: tmp36 }), , ];
  let obj19 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: null, onLayout: null, scrollEventThrottle: 16, stickyHeaderIndices: null, stickyHeaderHiddenOnScroll: null, keyboardShouldPersistTaps: null, children: null };
  if (tmp44) {
    const tmp62 = callback;
  }
  obj19.onContentSizeChange = tmp62;
  let onScrollViewLayout;
  if (tmp44) {
    onScrollViewLayout = tmp38.onScrollViewLayout;
  }
  obj19.onLayout = onScrollViewLayout;
  let tmp64;
  if (null != header && !flag2) {
    tmp64 = c18;
  }
  obj19.stickyHeaderIndices = tmp64;
  obj19.stickyHeaderHiddenOnScroll = null != header && !flag2;
  let str5;
  if (null != header) {
    str5 = "handled";
  }
  obj19.keyboardShouldPersistTaps = str5;
  const items11 = [onFocus(flag2, { style: tmp3.bounceOffset }), , , ];
  let tmp58Result = header;
  if (null != header) {
    tmp58Result = header;
    if (flag2) {
      let obj21 = { style: null, onLayout: null, children: null };
      const items12 = [tmp6.stickyHeader, headerStyle];
      obj21.style = items12;
      obj21.onLayout = handleHeaderLayout;
      obj21.children = header;
      tmp58Result = tmp58(module_1658.View, obj21);
    }
  }
  items11[1] = tmp58Result;
  items11[2] = onFocus(pendingThemeColors, { user: currentUser, displayProfile: tmpResult1Result, pendingAvatarSrc, pendingBanner, pendingAccentColor, pendingThemeColors, tryItOutBanner, isTryItOut: flag, disabled: isSubmitting });
  let obj22 = { children: null };
  let obj23 = { style: null, children: onFocus(EditUserProfileAvatarDefault, { user: currentUser, disabled: isSubmitting, disableStatus: null != flag, statusStyle: obj16, isTryItOut: flag, autoStartEditFlow: autoFocusElement === ref4.AVATAR }) };
  const items13 = [, , , ];
  ({ avatarBackground: arr14[0], avatarPosition: arr14[1] } = tmp2);
  items13[2] = tmp3.avatarContainer;
  items13[3] = obj16;
  obj23.style = items13;
  const items14 = [onFocus(flag2, obj23), ];
  let obj25 = { style: null, children: null };
  const items15 = [, , ];
  ({ profileContentWrapper: arr16[0], profileContent: arr16[1] } = tmp2);
  items15[2] = { paddingTop: 0, paddingBottom: sum };
  obj25.style = items15;
  const items16 = [
    onFocus(UserProfileCustomStatusBubbleDefault, { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp2.customStatusBubble, emojiOnlyStyle: tmp2.emojiOnlyCustomStatusBubble, editEnabled: true }),
    onFocus(c23, {
      profileTheme: tmpResult3Result,
      children(borderColor) {
        const containerBackground = borderColor.containerBackground;
        const containerBackground2 = borderColor.containerBackground;
        items = [formContainer.formContainer, , , ];
        let obj = flag2;
        if (flag2) {
          obj = { marginTop: 0 };
        }
        const obj2 = { style: null, children: null };
        items[1] = obj;
        items[2] = { marginBottom: num2 };
        items[3] = { backgroundColor: containerBackground2, borderColor: borderColor.containerBorderColor, borderWidth: 1, borderRadius: nativeDefault.radii.md };
        obj2.style = items;
        let tmp9 = null;
        if (null != children) {
          tmp9 = null;
          if ("" !== children) {
            const obj5 = { style: formContainer.errorContainer, children: null };
            const obj6 = { variant: "body-sm/semibold", color: "text-feedback-critical", children };
            obj5.children = colors(Text_Text.Text, obj6);
            tmp9 = colors(React4, obj5);
          }
        }
        const items1 = [tmp9, , , , , , , , , , , , ];
        const obj7 = { inputRef: ref1, label: null, errorMessage: null, value: null, onFocus: null, onChange: null, placeholder: null, maxLength: null, disabled: null };
        const obj3 = { marginBottom: num2 };
        obj4 = { backgroundColor: containerBackground2, borderColor: borderColor.containerBorderColor, borderWidth: 1, borderRadius: nativeDefault.radii.md };
        const intl = util.intl;
        obj7.label = intl.string(util.t["9AjdkD"]);
        obj7.errorMessage = errorMessage;
        let tmp16 = displayName;
        if (displayName == null) {
          tmp16 = str2;
        }
        obj7.value = tmp16;
        obj7.onFocus = onFocus;
        obj7.onChange = function onChange(globalName) {
          return _undefined(8643).setPendingChanges({ globalName });
        };
        obj7.placeholder = _undefined.toString();
        obj7.maxLength = maxLength;
        obj7.disabled = isSubmitting;
        items1[1] = colors(UserProfileEditFormTextFieldDefault, obj7);
        let tmp19 = c43;
        if (!c43) {
          if (!flag) {
            let tmp12Result = null;
            if (closure_44 !== constants.HIDDEN) {
              const obj8 = { user: _undefined, availability: tmp21, disabled: isSubmitting };
              tmp12Result = colors(UserProfileHexagonCampaignDisplayNameStyleEditButtonDefault, obj8);
            }
            let tmp24 = flag;
            let tmp25 = flag;
          }
          items1[2] = tmp12Result;
          const obj9 = { inputRef: ref2, label: null, errorMessage: null, value: null, onFocus: null, onChange: null, maxLength: null, spellCheck: false, autoCorrect: false, disabled: null };
          const intl2 = util.intl;
          obj9.label = intl2.string(util.t["+T3RI/"]);
          obj9.errorMessage = first3;
          let tmp29 = c28;
          let tmp30 = c28;
          if (c28 == null) {
            tmp30 = str3;
          }
          obj9.value = tmp30;
          obj9.onFocus = onFocus;
          obj9.onChange = function onChange(pronouns) {
            return _undefined(8643).setPendingChanges({ pronouns });
          };
          obj9.maxLength = maxLength2;
          obj9.disabled = isSubmitting;
          items1[3] = colors(UserProfileEditFormTextFieldDefault, obj9);
          let tmp12Result5 = !tmp25;
          if (!tmp25) {
            const obj10 = { badges, catalogBadges, ownsAnyBadge, autoOpen: c1 === constants.BADGES };
            tmp12Result5 = colors(UserProfileBadgesEditButtonDefault, obj10);
          }
          items1[4] = tmp12Result5;
          const obj11 = { inputRef: ref3, label: null, errorMessage: null, value: null, onFocus: null, onChange: null, autoFocus: null, maxLength: null, numberOfLines: 5, disabled: null };
          const tmp6Result5 = UserProfileEditFormTextFieldDefault;
          const intl3 = util.intl;
          obj11.label = intl3.string(util.t.ZzAR2Y);
          obj11.errorMessage = first4;
          let tmp41 = c29;
          if (c29 == null) {
            tmp41 = str4;
          }
          obj11.value = tmp41;
          obj11.onFocus = onFocus;
          obj11.onChange = function onChange(bio) {
            return _undefined(8643).setPendingChanges({ bio });
          };
          obj11.autoFocus = c1 === constants.BIO;
          obj11.maxLength = maxLength;
          obj11.disabled = isSubmitting;
          items1[5] = colors(UserProfileEditFormTextFieldDefault, obj11);
          const obj12 = { user: _undefined, onProfileThemeColorsChanged: null, pendingAvatarSrc: null, pendingThemeColors: null, isTryItOut: null };
          const tmp6Result6 = UserProfileEditFormTextFieldDefault;
          if (tmp25) {
            let fn = UserProfileActionCreators.setTryItOutThemeColors;
          } else {
            fn = (themeColors) => _undefined(8643).setPendingChanges({ themeColors });
          }
          obj12.onProfileThemeColorsChanged = fn;
          obj12.pendingAvatarSrc = pendingAvatarSrc;
          obj12.pendingThemeColors = tmp25 ? tryItOutThemeColors : pendingThemeColors;
          obj12.isTryItOut = tmp25;
          items1[6] = colors(UserProfileEditThemeDefault, obj12);
          const obj13 = { user: _undefined, pendingAvatarDecoration: tmp25 ? c23 : c18, isTryItOut: tmp25 };
          items1[7] = colors(UserProfileAvatarDecorationEditButtonDefault, obj13);
          const obj14 = { user: _undefined, pendingProfileEffect: tmp25 ? c24 : c19, displayProfile, isTryItOut: tmp25 };
          items1[8] = colors(UserProfileEffectEditButtonDefault, obj14);
          const obj15 = { user: _undefined, pendingProfileFrame, displayProfile };
          items1[9] = colors(UserProfileFrameEditButtonDefault, obj15);
          const obj16 = { user: _undefined, pendingNameplate };
          items1[10] = colors(UserProfileNameplateEditButtonDefault, obj16);
          let tmp12Result6 = closure_35;
          if (closure_35) {
            if (!tmp19) {
              tmp19 = tmp25;
            }
            tmp12Result6 = tmp19;
          }
          if (tmp12Result6) {
            const obj17 = { isTryItOut: tmp25 };
            tmp12Result6 = colors(UserProfileTypingIndicatorEditButtonDefault, obj17);
          }
          items1[11] = tmp12Result6;
          const obj18 = {
            ref(arg0) {
                return closure_1_61(ref3.GUILD_TAG, arg0);
              },
            children: null
          };
          const obj19 = { user: _undefined, disabled: isSubmitting, tagStyle: null, pendingPrimaryGuildId: null };
          const obj20 = { backgroundColor: containerBackground2 };
          obj19.tagStyle = obj20;
          obj19.pendingPrimaryGuildId = pendingPrimaryGuildId;
          obj18.children = colors(UserProfilePrimaryGuildEditButtonDefault, obj19);
          items1[12] = colors(React4, obj18);
          obj2.children = items1;
          const items2 = [closure_2_17(React4, obj2), ];
          let tmp12Result7 = closure_45;
          if (closure_45) {
            const obj21 = {
              currentUser: _undefined,
              onLayout: closure_51.onTryItOutSectionLayout,
              onPreviewPremium() {
                    return _undefined(16442).openPremiumTryItOutModal();
                  }
            };
            tmp12Result7 = colors(UserProfilePremiumTryItOutSectionDefault, obj21);
          }
          const obj22 = { children: null };
          items2[1] = tmp12Result7;
          obj22.children = items2;
          const tmpResult = closure_2_17(closure_2_16, obj22);
          const obj23 = { user: _undefined, displayName, badges, catalogBadges, pronouns: null, badgeContainerBackground: null, displayNameAccessibilityRole: "header", canOpenBadgeDirectory: null, pendingDisplayNameStyles: null };
          const tmp6Result7 = UserProfileEditThemeDefault;
          if (tmp29 == null) {
            tmp29 = str3;
          }
          obj23.pronouns = tmp29;
          obj23.badgeContainerBackground = containerBackground;
          obj23.canOpenBadgeDirectory = !tmp24;
          obj23.pendingDisplayNameStyles = tmp24 ? c26 : c33;
          const items3 = [colors(UserProfilePrimaryInfoDefault, obj23), ];
          let tmp12Result8 = tmpResult;
          if (flag2) {
            const obj24 = { value: tmpResult, children: null };
            const obj25 = { value, children: null };
            const obj26 = { ref, style: tabsAnchor.tabsAnchor, onLayout: measureTabsY, children: null };
            const obj27 = { userId: _undefined.id, initialTab, containerBackground, hasCustomProfileTheme, scrollPosition: sharedValue, scrollViewRef: animatedRef, isBoardTabOnScreen: sharedValue1, stickyTranslateY, onStickyTabsLayout };
            obj26.children = colors(UserProfileEditFormTabsDefault, obj27);
            obj25.children = colors(React4, obj26);
            obj24.children = colors(UserProfileEditFormKeyboardAvoidingContextDefault.Provider, obj25);
            tmp12Result8 = colors(UserProfileEditFormMainPageContextDefault.Provider, obj24);
          }
          const obj28 = { children: null };
          items3[1] = tmp12Result8;
          obj28.children = items3;
          return closure_2_17(closure_2_16, obj28);
        }
        tmp12Result = colors(UserProfileDisplayNameStylesEditButtonDefault, { user: _undefined, isTryItOut: flag });
        tmp24 = flag;
        tmp25 = flag;
        const obj29 = { user: _undefined, isTryItOut: flag };
        const tmp6Result = UserProfileEditFormTextFieldDefault;
      }
    })
  ];
  obj25.children = items16;
  items14[1] = isSubmitting(flag2, obj25);
  obj22.children = items14;
  items11[3] = isSubmitting(flag2, obj22);
  obj19.children = items11;
  items10[1] = isSubmitting(c19, obj19);
  if (!tmp29) {
    items10[2] = tmp29;
    obj18.children = items10;
    obj17.children = tmp59(tmp60, obj18);
    return tmp58(tmp4(5247).ThemeContextProvider, obj17);
  } else if (enabled) {
    tmp = UserProfilePremiumTryItOutUpsellDefault;
    obj = {
      isVisible: derivedValue,
      onPreviewPremium() {
          return _undefined(initialTab[65]).openPremiumTryItOutModal();
        }
    };
    let tmp58Result2 = tmp58(tmp, obj);
  } else {
    let obj28 = { isTryItOut: flag, isVisible: derivedValue };
    tmp58Result2 = tmp58(tmp4(16541).UserProfilePremiumUpsellCard, obj28);
  }
}
get_ActivityIndicator = fn(17);
({ View: closure_4, ScrollView } = get_ActivityIndicator);
let UserProfileSections = fn(8713).UserProfileSections;
const FLOATING_UPSELL_HEIGHT = fn(7660).FLOATING_UPSELL_HEIGHT;
const Constants = fn(1071);
({ DISPLAY_NAME_MAX_LENGTH: closure_9, PRONOUNS_MAX_LENGTH: closure_10 } = Constants);
const HexagonCampaignConstants = fn(5211);
({ HexagonCampaignPerk: closure_11, HexagonCampaignPerkAvailability: closure_12 } = HexagonCampaignConstants);
let closure_13 = fn(1081).ProfileCustomizationScrollPositions;
let closure_14 = fn(16491).UserProfileEditAutoFocusElement;
const jsxProd = fn(21);
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = jsxProd);
let closure_18 = [1];
let closure_19 = module_1658.createAnimatedComponent(ScrollView);
const createStyles = fn(5186);
let obj = { stickyHeader: { zIndex: 2 }, tabsAnchor: { marginTop: nativeDefault.space.PX_12 } };
let closure_20 = createStyles.createStyles(obj);
let obj4 = { assetOrigin: fn(7302).AssetOriginTypes.NEW_ASSET, imageUri: _modDef16492, staticImageUri: _modDef16492, description: "", originalAsset: "backgroundColor" };
let closure_25 = { code: "(function UserProfileEditFormTsx1(){let[isBoardTabOnScreen,isTryItOutMobileRefreshEnabled,isScrolledAboveTryItOutSection]=this.__closure;if(isBoardTabOnScreen.get()){return false;}if(isTryItOutMobileRefreshEnabled){return isScrolledAboveTryItOutSection.get();}return true;})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditForm.tsx");

export default function UserProfileEditForm(isTryItOut) {
  let flag = isTryItOut.isTryItOut;
  if (flag === undefined) {
    flag = false;
  }
  const merged = Object.assign(isTryItOut, Object.assign({ isTryItOut: 0 }));
  if (flag) {
    const obj2 = {};
    const merged1 = Object.assign(merged);
    obj2.isTryItOut = true;
    let tmp2Result = colors(UserProfileEditFormContent, obj2);
  } else {
    const obj = {};
    const merged2 = Object.assign(merged);
    tmp2Result = colors(MainUserProfileEditForm, obj);
  }
  return tmp2Result;
};