// discord_app/modules/user_settings/profiles/native/ProfileCustomizationSettingScreenV2.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import useKeyboardIsOpenDefault from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import useSafeAreaInsetsKeyboardAwareDefault from "../../../safe_area/useSafeAreaInsetsKeyboardAware.native.tsx";
import useAnalyticsLocationsDefault from "../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import maybeFetchUserProfileDefault from "../../../user_profile/maybeFetchUserProfile.tsx";
import useDisplayProfileDefault from "../../../user_profile/hooks/useDisplayProfile.tsx";
import useMeasuredLayoutDefault from "../../../screen/native/useMeasuredLayout.tsx";
import useProfileThemeDefault from "../../../user_profile/hooks/useProfileTheme.tsx";
import GuildIdentityActionCreators from "../../../guild_identity/GuildIdentityActionCreators.tsx";
import useFetchCollectiblesCategoriesAndPurchasesDefault from "../../../collectibles/hooks/useFetchCollectiblesCategoriesAndPurchases.tsx";
import useUserProfileBannerHeightDefault from "../../../user_profile/hooks/native/useUserProfileBannerHeight.tsx";
import UserProfileFixedBackgroundDefault from "../../../user_profile/native/UserProfileFixedBackground.tsx";
import UserProfileEditFormSharedStylesDefault from "../../../user_profile/native/UserProfileEditFormSharedStyles.tsx";
import useMaybeFetchCollectiblesRecommendationsDefault from "../../../collectibles/hooks/useMaybeFetchCollectiblesRecommendations.tsx";
import useCollectiblesPurchasesLoadFailedToastDefault from "../../../collectibles/native/useCollectiblesPurchasesLoadFailedToast.tsx";
import UserProfileEditorV2RouteContext from "profile_editor_v2/UserProfileEditorV2RouteContext.tsx";
import useProfileSelectionDefault from "useProfileSelection.tsx";
import useUserProfileEditFormDefault from "useUserProfileEditForm.tsx";
import useGuildProfileEditFormDefault from "useGuildProfileEditForm.tsx";
import useStickyEditFormHeadersDefault from "../../../user_profile/native/useStickyEditFormHeaders.tsx";
import useProfileEditorExitHandlingDefault from "useProfileEditorExitHandling.tsx";
import useConfigureProfileEditorScreenDefault from "useConfigureProfileEditorScreen.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../profile_customization/ProfileCustomizationNavigationStore.tsx";
import UserProfileSettingsStore from "../../../user_profile/UserProfileSettingsStore.tsx";
import UserProfileStore from "../../../user_profile/UserProfileStore.tsx";
import WidgetStore from "../../../user_profile/WidgetStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import 01659__ from "../../../../../_runtime/metro/01659__.js";

require = fn;
function ProfilePreviewBanner(user) {
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingBanner } = user);
  ({ pendingAvatarSrc, pendingThemeColors, pendingAccentColor, disabled } = user);
  const analyticsLocations = guildId(7661)(guildId(7688).EDIT_BANNER).analyticsLocations;
  const tmp3 = guildId(7661);
  items = [UserProfileStore];
  const stateFromStores = user(504).useStateFromStores(items, () => {
    let guildMemberProfile = null;
    if (null != guildId) {
      guildMemberProfile = UserProfileStore.getGuildMemberProfile(user.id, tmp);
    }
    return guildMemberProfile;
  });
  let result = !tmp6;
  if (null != guildId) {
    result = tmp(2180).canUsePremiumGuildMemberProfile(user);
    const tmpResult = tmp(2180);
  }
  if (null != guildId) {
    let banner1;
    if (stateFromStores != null) {
      banner1 = stateFromStores.banner;
    }
    let banner = banner1;
  } else if (displayProfile != null) {
    banner = displayProfile.banner;
  }
  const obj2 = { user, guildId, analyticsLocations, showRemoveBanner: null };
  const obj = user(504);
  const tmpResult3 = guildId(16520);
  obj2.showRemoveBanner = user(8706).showRemoveBanner(pendingBanner, banner);
  const tmp4Result = user(8706);
  const intl = tmp4(1113).intl;
  const string = intl.string;
  const t = tmp4(1113).t;
  if (null != guildId) {
    let stringResult = string(t["95hPAe"]);
  } else {
    stringResult = string(t.VqsHy0);
  }
  const obj3 = { value: analyticsLocations, children: null };
  const obj4 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: null, showEditButton: null, onPressEdit: null, editButtonAccessibilityLabel: null, editDisabled: null, isUserProfileEditingRefresh: true };
  let banner2;
  const tmpResult1Result = tmpResult3(obj2);
  if (displayProfile != null) {
    banner2 = displayProfile.banner;
  }
  let num;
  if (null == banner2) {
    num = 12;
  }
  obj4.bannerSafeArea = num;
  obj4.showEditButton = result;
  obj4.onPressEdit = tmpResult1Result;
  obj4.editButtonAccessibilityLabel = stringResult;
  obj4.editDisabled = disabled;
  obj3.children = closure_20(guildId(16529), obj4);
  return closure_20(user(7661).AnalyticsLocationProvider, obj3);
}
function ProfilePreviewFrame(user) {
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingChanges, disabled } = user);
  const tmp = closure_25();
  const tmp4 = guildId(8869)();
  const tmp5 = guildId(16531)();
  const customStatusActivity = user(8870).useCustomStatusActivity();
  const obj = user(8870);
  const tmp9 = guildId(16532)(user.id, displayProfile);
  let pendingBadges = tmp9.pendingBadges;
  const tmp8 = guildId(8874)(displayProfile);
  const themeContext = user(5298).useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  const obj2 = user(5298);
  const userProfileColors = user(8778).useUserProfileColors({ theme, primaryColor, secondaryColor });
  const obj4 = { backgroundColor: userProfileColors.avatarBackground };
  let num = 0;
  if (null == customStatusActivity) {
    num = closure_19;
  }
  const obj3 = user(8778);
  const pendingAvatarSrc = user(8709).getPendingAvatarSrc({ userId: user.id, image: pendingChanges.pendingAvatar });
  user(504);
  [][0] = GuildMemberStore;
  items = [guildId, user.id];
  if (null != guildId) {
    let str = pendingChanges.pendingNickname;
    if (str == null) {
      str = tmp15;
    }
    if (str == null) {
      str = "";
    }
    let pendingGlobalName = str;
  } else {
    pendingGlobalName = pendingChanges.pendingGlobalName;
  }
  let str2;
  if (displayProfile != null) {
    str2 = displayProfile.getPreviewPronouns(pendingChanges.pendingPronouns);
  }
  if (str2 == null) {
    str2 = "";
  }
  const obj5 = { userId: user.id, image: pendingChanges.pendingAvatar };
  const tmp6Result = user(8709);
  const obj6 = { style: tmp.previewFrame, children: null };
  let str3 = guildId;
  const userPrimaryGuild = user(8705).useUserPrimaryGuild(pendingChanges.pendingPrimaryGuildId);
  if (guildId == null) {
    str3 = "main";
  }
  const items1 = [closure_20(ProfilePreviewBanner, { user, guildId, displayProfile, pendingAvatarSrc, pendingBanner: pendingChanges.pendingBanner, pendingThemeColors: pendingChanges.pendingThemeColors, pendingAccentColor: pendingChanges.pendingAccentColor, disabled }, "" + user.id + "-" + str3), ];
  const obj8 = { style: null, children: null };
  const items2 = [, , , ];
  ({ profileContentWrapper: arr3[0], profileContent: arr3[1] } = tmp4);
  items2[2] = { paddingTop: num };
  items2[3] = tmp.previewContent;
  obj8.style = items2;
  const obj9 = { style: null, children: closure_20(guildId(16534), { user, guildId, disabled, disableStatus: false, statusStyle: obj4, isUserProfileEditingRefresh: true }) };
  const items3 = [, , , ];
  ({ avatarBackground: arr4[0], avatarPosition: arr4[1] } = tmp4);
  items3[2] = tmp5.avatarContainer;
  items3[3] = obj4;
  obj9.style = items3;
  const items4 = [closure_20(closure_8, obj9), closure_20(guildId(14784), { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble }), ];
  const obj11 = { user, guildId, displayName: pendingGlobalName, pronouns: str2, badges: null, catalogBadges: null, badgeContainerBackground: null, displayNameAccessibilityRole: "header", pendingDisplayNameStyles: null, primaryGuildOverride: null, canOpenBadgeDirectory: null, showsBadgeUnreadDot: null };
  const obj10 = { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble };
  const obj7 = { user, guildId, displayProfile, pendingAvatarSrc, pendingBanner: pendingChanges.pendingBanner, pendingThemeColors: pendingChanges.pendingThemeColors, pendingAccentColor: pendingChanges.pendingAccentColor, disabled };
  const tmp6Result4 = user(8705);
  if (null != guildId) {
    pendingBadges = tmp8;
  }
  obj11.badges = pendingBadges;
  let pendingCatalogBadges;
  if (null == guildId) {
    pendingCatalogBadges = tmp9.pendingCatalogBadges;
  }
  obj11.catalogBadges = pendingCatalogBadges;
  obj11.badgeContainerBackground = userProfileColors.containerBackground;
  obj11.pendingDisplayNameStyles = pendingChanges.pendingDisplayNameStyles;
  obj11.primaryGuildOverride = userPrimaryGuild;
  obj11.canOpenBadgeDirectory = null == guildId;
  obj11.showsBadgeUnreadDot = null != guildId;
  items4[2] = closure_20(guildId(14797), obj11);
  obj8.children = items4;
  items1[1] = closure_21(closure_8, obj8);
  obj6.children = items1;
  return closure_21(closure_8, obj6);
}
function ProfileCustomizationSettingScreenV2Body(currentUser) {
  currentUser = currentUser.currentUser;
  _require = currentUser;
  importDefault = undefined;
  dependencyMap = undefined;
  let route;
  let handleSubmit;
  handleSubmit2 = undefined;
  let id;
  let sharedValue1;
  let handleHeaderLayout;
  let id1;
  useMaybeFetchCollectiblesRecommendationsDefault();
  useCollectiblesPurchasesLoadFailedToastDefault(useFetchCollectiblesCategoriesAndPurchasesDefault().fetchPurchasesError);
  let tmp5 = closure_25();
  const tmp6 = UserProfileEditFormSharedStylesDefault();
  let obj = require("native");
  const token = require("useToken").useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj2 = require("useToken");
  [bottom, tmp10] = id(sharedValue1.useState(0), 2);
  const tmp11 = useKeyboardIsOpenDefault();
  let tmp53Result4 = !tmp11;
  if (tmp11) {
    bottom = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets.bottom;
  }
  const sum = bottom + PX_16;
  const field = id1.useField("subsection");
  importDefault = field;
  dependencyMap = tmp15;
  const tmp9 = id(sharedValue1.useState(0), 2);
  route = require("UserProfileEditorV2RouteContext").useUserProfileEditorV2Route().route;
  const tmp7Result = require("UserProfileEditorV2RouteContext");
  ({ hasGuilds, handleSelectMainProfile, handleSelectGuild } = useProfileSelectionDefault());
  const tmp16 = useProfileSelectionDefault();
  const tmpResult4 = AnalyticsLocationDefault;
  const tmp19 = useUserProfileEditFormDefault();
  handleSubmit = tmp19.handleSubmit;
  const tmp20 = handleSubmit2(tmp19, route);
  const tmp21 = useGuildProfileEditFormDefault();
  ({ guild, handleSubmit: handleSubmit2 } = tmp21);
  const tmp22 = handleSubmit2(tmp21, handleSubmit);
  const tmpResult = useAnalyticsLocationsDefault;
  items = [UserProfileSettingsStore, WidgetStore];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(items, () => {
    let hasUnsavedChangesResult = WidgetStore.hasUnsavedChanges();
    let showNoticeResult = hasUnsavedChangesResult;
    if (!hasUnsavedChangesResult) {
      showNoticeResult = UserProfileSettingsStore.showNotice();
    }
    const obj2 = { hasUnsavedChanges: showNoticeResult, hasInvalidWidgetChanges: null };
    if (hasUnsavedChangesResult) {
      hasUnsavedChangesResult = !WidgetStore.canSaveChanges();
    }
    obj2.hasInvalidWidgetChanges = hasUnsavedChangesResult;
    return obj2;
  });
  const hasUnsavedChanges = stateFromStoresObject.hasUnsavedChanges;
  const items1 = [field === constants.GUILD, handleSubmit, handleSubmit2];
  const items2 = [field];
  const callback = obj3.useCallback(() => {
    if (c2) {
      let tmp2 = handleSubmit2();
    } else {
      tmp2 = handleSubmit();
    }
    return tmp2;
  }, items1);
  const effect = obj3.useEffect(() => {
    AppAnalyticsUtilsDefault.trackWithMetadata(constants2.SETTINGS_PANE_VIEWED, { settings_type: "user", subsection, destination_pane: constants3.SETTINGS_CUSTOMIZE_PROFILE });
  }, items2);
  let tmp28 = null;
  if (field === constants.GUILD) {
    tmp28 = guild;
  }
  id = undefined;
  if (tmp28 != null) {
    id = tmp28.id;
  }
  const tmp7Result7 = require("initialize");
  const items3 = [UserProfileSettingsStore];
  const stateFromStores = require("initialize").useStateFromStores(items3, () => UserProfileSettingsStore.getPendingChanges(id));
  const tmp31 = useDisplayProfileDefault(currentUser.id, id);
  const obj4 = { user: currentUser, displayProfile: tmp31, pendingThemeColors: stateFromStores.pendingThemeColors };
  const tmp7Result8 = require("initialize");
  const tmp33 = useMeasuredLayoutDefault();
  const height = tmp33.height;
  let num = 0;
  ({ ref, onLayout, width } = tmp33);
  if (undefined !== height) {
    num = height;
  }
  const tmp32 = useProfileThemeDefault({ user: currentUser, displayProfile: tmp31, pendingThemeColors: stateFromStores.pendingThemeColors });
  const tmp34 = useUserProfileBannerHeightDefault(width);
  const animatedRef = require("../../../../../_runtime/metro/01659__.js").useAnimatedRef();
  const tmp7Result9 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const tmp7Result10 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const tmp38 = useStickyEditFormHeadersDefault(sharedValue, animatedRef);
  handleHeaderLayout = tmp38.handleHeaderLayout;
  const measureTabsY = tmp38.measureTabsY;
  const items4 = [handleHeaderLayout, sharedValue1];
  ({ headerStyle, scrollHandler, tabsAnchorRef, tabsTranslateY, handleTabsBarLayout } = tmp38);
  const callback1 = obj3.useCallback((nativeEvent) => {
    handleHeaderLayout(nativeEvent);
    const layout = nativeEvent.nativeEvent.layout;
    const result = sharedValue1.set(layout.y + layout.height);
  }, items4);
  const tmp7Result11 = require("../../../../../_runtime/metro/01659__.js");
  const items5 = [closure_28, sharedValue1, sharedValue, xl];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp40, tmp41, tmp42, tmp43] = items5;
  class ProfileCustomizationSettingScreenV2Tsx1 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      bound = Math.min(closure_2, Math.max(0, value + closure_2 - value1));
      obj = { top: Math.max(0, value - value1), borderTopLeftRadius: bound, borderTopRightRadius: bound };
      return obj;
    }
  }
  const items6 = [tmp41, tmp42, tmp43];
  ProfileCustomizationSettingScreenV2Tsx1.__closure = items6;
  ProfileCustomizationSettingScreenV2Tsx1.__workletHash = 7571175928607;
  ProfileCustomizationSettingScreenV2Tsx1.__initData = tmp40;
  id1 = undefined;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ProfileCustomizationSettingScreenV2Tsx1);
  if (guild != null) {
    id1 = guild.id;
  }
  const items7 = [id1];
  const effect1 = obj3.useEffect(() => {
    if (null != id1) {
      const guildIdentitySettings = GuildIdentityActionCreators.initGuildIdentitySettings(tmp);
    }
  }, items7);
  const items8 = [currentUser, id];
  const effect2 = obj3.useEffect(() => {
    if (null != id) {
      GuildIdentityActionCreators.setCurrentGuild(id);
    }
    maybeFetchUserProfileDefault(_undefined.id, _undefined.getAvatarURL(id, 80), { guildId: id });
  }, items8);
  const items9 = [route, field === constants.GUILD];
  const callback2 = obj3.useCallback(() => {
    if (!c2) {
      if ("content" === route.section) {
        if (route.tab === UserProfileSections.WIDGETS) {
          if (WidgetStore.hasUnsavedChanges()) {
            return tmp.WIDGETS;
          }
        }
      }
    }
  }, items9);
  const obj5 = { hasUnsavedChanges, onSave: callback, isSubmitting: tmp20.isSubmitting || tmp22.isSubmitting, shouldBlockExit: tmp20.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 };
  const tmp7Result12 = require("../../../../../_runtime/metro/01659__.js");
  ({ saveAndClose, guardUnsavedChanges } = useProfileEditorExitHandlingDefault({ hasUnsavedChanges, onSave: callback, isSubmitting: tmp20.isSubmitting || tmp22.isSubmitting, shouldBlockExit: tmp20.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 }));
  const obj6 = { onSave: saveAndClose, saveButtonDisabled: null, isSubmitting: null, showTitleAndBackButton: true, backgroundColor: null };
  let hasInvalidWidgetChanges = !hasUnsavedChanges;
  const tmp49 = useProfileEditorExitHandlingDefault({ hasUnsavedChanges, onSave: callback, isSubmitting: tmp20.isSubmitting || tmp22.isSubmitting, shouldBlockExit: tmp20.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 });
  if (hasUnsavedChanges) {
    hasInvalidWidgetChanges = stateFromStoresObject.hasInvalidWidgetChanges;
  }
  obj6.saveButtonDisabled = hasInvalidWidgetChanges;
  obj6.isSubmitting = tmp20.isSubmitting || tmp22.isSubmitting;
  obj6.backgroundColor = token;
  useConfigureProfileEditorScreenDefault(obj6);
  let str = id;
  ({ theme, primaryColor, secondaryColor } = tmp32);
  if (id == null) {
    str = "main";
  }
  const combined = "" + currentUser.id + "-" + str;
  const obj7 = { value: tmpResult(field === constants.GUILD ? tmpResult4.USER_SETTINGS_GUILD_PROFILE : tmpResult4.USER_SETTINGS_USER_PROFILE).analyticsLocations, children: null };
  const obj8 = { ref, style: tmp5.container, onLayout, children: null };
  const obj9 = { theme, primaryColor, secondaryColor, children: null };
  const obj10 = { style: null, children: closure_20(UserProfileFixedBackgroundDefault, { gradientHeight: num, bannerHeight: tmp34, style: { top: "auto", height: num } }) };
  const items10 = [tmp5.previewBackground, animatedStyle];
  obj10.style = items10;
  const items11 = [closure_20(module_1659.View, obj10), , ];
  const obj12 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: measureTabsY, scrollEventThrottle: 16, contentContainerStyle: { paddingBottom: sum }, keyboardShouldPersistTaps: "handled", children: null };
  const obj13 = { style: null };
  const items12 = [tmp6.bounceOffset, tmp5.bounceOffset];
  obj13.style = items12;
  const items13 = [closure_20(handleHeaderLayout, obj13), , , ];
  const obj14 = { style: null, onLayout: callback1, children: null };
  const items14 = [tmp5.stickyProfileSelector, headerStyle];
  obj14.style = items14;
  let tmp53Result = null;
  if (hasGuilds) {
    const obj15 = { theme: obj.useThemeContext().theme, children: null };
    const obj16 = { children: null };
    const obj17 = { style: tmp5.profileSelector, children: null };
    const obj18 = { guild: tmp28, onBeforeOpen: guardUnsavedChanges, onSelectMainProfile: handleSelectMainProfile, onSelectGuild: handleSelectGuild };
    obj17.children = closure_20(tmp(16558), obj18);
    obj16.children = closure_20(tmp54, obj17);
    obj15.children = closure_20(tmp7(14548).DisableCustomTheme, obj16);
    tmp53Result = closure_20(tmp7(5298).ThemeContextProvider, obj15);
  }
  obj14.children = tmp53Result;
  items13[1] = closure_20(module_1659.View, obj14);
  items13[2] = closure_20(ProfilePreviewFrame, { user: currentUser, guildId: id, displayProfile: tmp31, pendingChanges: stateFromStores, disabled: tmp20.isSubmitting || tmp22.isSubmitting });
  if ("styles" === route.section) {
    const obj19 = { editingDisabled: tmp23 };
    let tmp53Result3 = closure_20(tmp(16561), obj19, combined);
  } else {
    const obj20 = { tab: route.tab, editingDisabled: null, scrollPosition: null, scrollViewRef: null, tabsAnchorRef: null, measureTabsY: null, tabsTranslateY: null, handleTabsBarLayout: null };
    let isDisabled = tmp23;
    if (null != tmp28) {
      isDisabled = tmp22.isDisabled;
    }
    obj20.editingDisabled = isDisabled;
    obj20.scrollPosition = sharedValue;
    obj20.scrollViewRef = animatedRef;
    obj20.tabsAnchorRef = tabsAnchorRef;
    obj20.measureTabsY = measureTabsY;
    obj20.tabsTranslateY = tabsTranslateY;
    obj20.handleTabsBarLayout = handleTabsBarLayout;
    tmp53Result3 = closure_20(tmp(16577), obj20, combined);
    const tmpResult6 = tmp(16577);
  }
  items13[3] = tmp53Result3;
  obj12.children = items13;
  items11[1] = closure_21(closure_24, obj12);
  if (!tmp11) {
    const obj21 = { currentUser, isGuildProfile: tmp15, onHeightChange: tmp10 };
    tmp53Result4 = closure_20(tmp(16600), obj21);
  }
  items11[2] = tmp53Result4;
  obj9.children = items11;
  obj8.children = closure_21(require("native").ThemeContextProvider, obj9);
  obj7.children = closure_20(handleHeaderLayout, obj8);
  return closure_20(require("useAnalyticsLocations").AnalyticsLocationProvider, obj7);
}
let closure_3 = ["handleSubmit"];
let closure_4 = ["guild", "handleSubmit"];
get_ActivityIndicator = fn(17);
({ View: closure_8, ScrollView } = get_ActivityIndicator);
const constants = fn(1081).ProfileCustomizationSubsection;
const Constants = fn(1071);
({ AnalyticEvents: closure_16, AnalyticsSections: closure_17 } = Constants);
const UserProfileSections = fn(8774).UserProfileSections;
let closure_19 = fn(7713).PROFILE_CONTENT_WITHOUT_STATUS_TOP_PADDING;
const jsxProd = fn(21);
({ jsx: closure_20, jsxs: closure_21 } = jsxProd);
const xl = nativeDefault.radii.xl;
const PX_16 = nativeDefault.space.PX_16;
let closure_24 = module_1659.createAnimatedComponent(ScrollView);
const createStyles = fn(5238);
let obj = { container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, bounceOffset: null, previewBackground: null, stickyProfileSelector: null, profileSelector: null, previewFrame: null, previewContent: null };
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.bounceOffset = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.previewBackground = { position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden" };
obj.stickyProfileSelector = { zIndex: 2 };
let obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.profileSelector = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.previewFrame = { overflow: "hidden", borderTopLeftRadius: xl, borderTopRightRadius: xl };
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.previewContent = { paddingBottom: nativeDefault.space.PX_16 };
let closure_25 = createStyles.createStyles(obj);
let closure_28 = { code: "(function ProfileCustomizationSettingScreenV2Tsx1(){let[previewTop,scrollPosition,PREVIEW_CORNER_RADIUS]=this.__closure;const top=previewTop.get();const scrollY=scrollPosition.get();const radius=Math.min(PREVIEW_CORNER_RADIUS,Math.max(0,top+PREVIEW_CORNER_RADIUS-scrollY));return{top:Math.max(0,top-scrollY),borderTopLeftRadius:radius,borderTopRightRadius:radius};})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreenV2.tsx");

export default function ProfileCustomizationSettingScreenV2(defaultSection) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { defaultSection: defaultSection.defaultSection, children: null };
    const obj3 = { currentUser: stateFromStores };
    obj2.children = nativeID(ProfileCustomizationSettingScreenV2Body, obj3);
    tmp4 = nativeID(UserProfileEditorV2RouteContext.UserProfileEditorV2RouteProvider, obj2);
  }
  return tmp4;
};