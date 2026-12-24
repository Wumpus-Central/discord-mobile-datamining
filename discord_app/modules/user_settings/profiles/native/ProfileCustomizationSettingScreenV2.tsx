// discord_app/modules/user_settings/profiles/native/ProfileCustomizationSettingScreenV2.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import maybeFetchUserProfileDefault from "../../../user_profile/maybeFetchUserProfile.tsx";
import GuildIdentityActionCreators from "../../../guild_identity/GuildIdentityActionCreators.tsx";
import UserProfileEditorV2RouteContext from "profile_editor_v2/UserProfileEditorV2RouteContext.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../profile_customization/ProfileCustomizationNavigationStore.tsx";
import UserProfileSettingsStore from "../../../user_profile/UserProfileSettingsStore.tsx";
import UserProfileStore from "../../../user_profile/UserProfileStore.tsx";
import WidgetStore from "../../../user_profile/WidgetStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import 01662__ from "../../../../../_runtime/metro/01662__.js";

require = fn;
function ProfilePreviewBanner(user) {
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingBanner, hideEditButton } = user);
  ({ pendingAvatarSrc, pendingThemeColors, pendingAccentColor, disabled } = user);
  if (hideEditButton === undefined) {
    hideEditButton = false;
  }
  const analyticsLocations = guildId(7834)(guildId(7861).EDIT_BANNER).analyticsLocations;
  const tmp3 = guildId(7834);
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
    result = tmp(2183).canUsePremiumGuildMemberProfile(user);
    const tmpResult = tmp(2183);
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
  const tmpResult3 = guildId(17013);
  obj2.showRemoveBanner = user(8909).showRemoveBanner(pendingBanner, banner);
  const tmp4Result = user(8909);
  const intl = tmp4(1114).intl;
  const string = intl.string;
  const t = tmp4(1114).t;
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
  if (result) {
    result = !hideEditButton;
  }
  obj4.showEditButton = result;
  obj4.onPressEdit = tmpResult1Result;
  obj4.editButtonAccessibilityLabel = stringResult;
  obj4.editDisabled = disabled;
  obj3.children = closure_20(guildId(17021), obj4);
  return closure_20(user(7834).AnalyticsLocationProvider, obj3);
}
function ProfilePreviewFrame(user) {
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingChanges, disabled, hideEditButtons } = user);
  if (hideEditButtons === undefined) {
    hideEditButtons = false;
  }
  const tmp = closure_24();
  const tmp4 = guildId(9076)();
  const tmp5 = guildId(17023)();
  const customStatusActivity = user(9077).useCustomStatusActivity();
  const obj = user(9077);
  const tmp9 = guildId(17024)(user.id, displayProfile);
  let pendingBadges = tmp9.pendingBadges;
  const tmp8 = guildId(9082)(displayProfile);
  const themeContext = user(5431).useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  const obj2 = user(5431);
  const userProfileColors = user(8985).useUserProfileColors({ theme, primaryColor, secondaryColor });
  const obj4 = { backgroundColor: userProfileColors.avatarBackground };
  let num = 0;
  if (null == customStatusActivity) {
    num = closure_19;
  }
  const obj3 = user(8985);
  const pendingAvatarSrc = user(9081).getPendingAvatarSrc({ userId: user.id, image: pendingChanges.pendingAvatar });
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
  const tmp6Result = user(9081);
  const userPrimaryGuild = user(8905).useUserPrimaryGuild(pendingChanges.pendingPrimaryGuildId);
  const obj6 = { style: null, children: null };
  const items1 = [tmp.previewFrame, user.animatedStyle];
  obj6.style = items1;
  let str3 = guildId;
  if (guildId == null) {
    str3 = "main";
  }
  const items2 = [closure_20(ProfilePreviewBanner, { user, guildId, displayProfile, pendingAvatarSrc, pendingBanner: pendingChanges.pendingBanner, pendingThemeColors: pendingChanges.pendingThemeColors, pendingAccentColor: pendingChanges.pendingAccentColor, disabled, hideEditButton: hideEditButtons }, "" + user.id + "-" + str3), ];
  const obj8 = { style: null, children: null };
  const items3 = [, , , ];
  ({ profileContentWrapper: arr4[0], profileContent: arr4[1] } = tmp4);
  items3[2] = { paddingTop: num };
  items3[3] = tmp.previewContent;
  obj8.style = items3;
  const obj9 = { style: null, children: closure_20(guildId(17027), { user, guildId, disabled, disableStatus: false, statusStyle: obj4, isUserProfileEditingRefresh: true, hideEditButton: hideEditButtons }) };
  const items4 = [, , , ];
  ({ avatarBackground: arr5[0], avatarPosition: arr5[1] } = tmp4);
  items4[2] = tmp5.avatarContainer;
  items4[3] = obj4;
  obj9.style = items4;
  const items5 = [closure_20(closure_8, obj9), closure_20(guildId(15227), { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble }), ];
  const obj11 = { user, guildId, displayName: pendingGlobalName, pronouns: str2, badges: null, catalogBadges: null, badgeContainerBackground: null, displayNameAccessibilityRole: "header", pendingDisplayNameStyles: null, primaryGuildOverride: null, canOpenBadgeDirectory: null, showsBadgeUnreadDot: null };
  const obj10 = { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble };
  const obj7 = { user, guildId, displayProfile, pendingAvatarSrc, pendingBanner: pendingChanges.pendingBanner, pendingThemeColors: pendingChanges.pendingThemeColors, pendingAccentColor: pendingChanges.pendingAccentColor, disabled, hideEditButton: hideEditButtons };
  const tmp6Result4 = user(8905);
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
  items5[2] = closure_20(guildId(15240), obj11);
  obj8.children = items5;
  items2[1] = closure_21(closure_8, obj8);
  obj6.children = items2;
  return closure_21(guildId(1662).View, obj6);
}
function ProfileCustomizationSettingScreenV2Body(currentUser) {
  currentUser = currentUser.currentUser;
  let field;
  let handleSubmit;
  handleSubmit2 = undefined;
  let id;
  let sharedValue1;
  let handleHeaderLayout;
  let id1;
  field(17031)();
  field(17033)(field(8912)().fetchPurchasesError);
  let tmp5 = closure_24();
  const tmp6 = field(17023)();
  const insets = field(7518)({ includeKeyboardHeight: true }).insets;
  let obj = currentUser(5431);
  const token = currentUser(5916).useToken(field(575).colors.BACKGROUND_BASE_LOWEST);
  field = id1.useField("subsection");
  dependencyMap = tmp10;
  let obj2 = currentUser(5916);
  const userProfileEditorV2Route = currentUser(17034).useUserProfileEditorV2Route();
  const route = userProfileEditorV2Route.route;
  let tmp51Result6 = userProfileEditorV2Route.navModel.isVisible && !field(7159)();
  const obj3 = currentUser(17034);
  if (tmp51Result6) {
    const _Math = Math;
    let bottom = Math.max(tmp14, insets.bottom);
  } else {
    bottom = insets.bottom;
  }
  const sum = PX_16 + bottom;
  const tmp13 = id(sharedValue1.useState(0), 2);
  ({ hasGuilds, handleSelectMainProfile, handleSelectGuild } = field(17036)());
  const tmp18 = field(17036)();
  const tmpResult3 = field(7861);
  const tmp21 = field(17037)();
  handleSubmit = tmp21.handleSubmit;
  const tmp22 = handleSubmit2(tmp21, route);
  const tmp23 = field(17042)();
  ({ guild, handleSubmit: handleSubmit2 } = tmp23);
  const tmp24 = handleSubmit2(tmp23, handleSubmit);
  const tmpResult = field(7834);
  items = [UserProfileSettingsStore, WidgetStore];
  const stateFromStoresObject = currentUser(504).useStateFromStoresObject(items, () => {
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
  const callback = obj4.useCallback(() => {
    if (closure_2) {
      let tmp2 = handleSubmit2();
    } else {
      tmp2 = handleSubmit();
    }
    return tmp2;
  }, items1);
  const effect = obj4.useEffect(() => {
    AppAnalyticsUtilsDefault.trackWithMetadata(constants2.SETTINGS_PANE_VIEWED, { settings_type: "user", subsection: field, destination_pane: constants3.SETTINGS_CUSTOMIZE_PROFILE });
  }, items2);
  let tmp30 = null;
  if (field === constants.GUILD) {
    tmp30 = guild;
  }
  id = undefined;
  if (tmp30 != null) {
    id = tmp30.id;
  }
  let isDisabled = tmp25;
  if (null != tmp30) {
    isDisabled = tmp24.isDisabled;
  }
  const tmp7Result = currentUser(504);
  const items3 = [UserProfileSettingsStore];
  const stateFromStores = currentUser(504).useStateFromStores(items3, () => UserProfileSettingsStore.getPendingChanges(id));
  const tmp33 = field(9000)(currentUser.id, id);
  const obj5 = { user: currentUser, displayProfile: tmp33, pendingThemeColors: stateFromStores.pendingThemeColors };
  const tmp7Result5 = currentUser(504);
  const tmp35 = field(9068)();
  ({ width, height } = tmp35);
  let num = 0;
  ({ ref, onLayout } = tmp35);
  if (undefined !== height) {
    num = height;
  }
  const tmp34 = field(9074)({ user: currentUser, displayProfile: tmp33, pendingThemeColors: stateFromStores.pendingThemeColors });
  const tmp36 = field(16219)(width);
  const animatedRef = currentUser(1662).useAnimatedRef();
  const tmp7Result6 = currentUser(1662);
  const sharedValue = currentUser(1662).useSharedValue(0);
  const tmp7Result7 = currentUser(1662);
  sharedValue1 = currentUser(1662).useSharedValue(0);
  const tmp40 = field(17044)(sharedValue, animatedRef);
  handleHeaderLayout = tmp40.handleHeaderLayout;
  const measureTabsY = tmp40.measureTabsY;
  const items4 = [handleHeaderLayout, sharedValue1];
  ({ headerStyle, headerTranslateY, scrollHandler, tabsAnchorRef, tabsTranslateY, handleTabsBarLayout } = tmp40);
  const callback1 = obj4.useCallback((nativeEvent) => {
    handleHeaderLayout(nativeEvent);
    const layout = nativeEvent.nativeEvent.layout;
    const result = sharedValue1.set(layout.y + layout.height);
  }, items4);
  const tmp7Result8 = currentUser(1662);
  id1 = undefined;
  ({ isCosmeticSheetOpen, previewAndContentStyle, previewFrameStyle, previewBackgroundStyle, profileSelectorStyle } = field(17045)({ containerWidth: width, headerTranslateY, previewTop: sharedValue1, scrollPosition: sharedValue }));
  if (guild != null) {
    id1 = guild.id;
  }
  const items5 = [id1];
  const effect1 = obj4.useEffect(() => {
    if (null != id1) {
      const guildIdentitySettings = GuildIdentityActionCreators.initGuildIdentitySettings(tmp);
    }
  }, items5);
  const items6 = [currentUser, id];
  const effect2 = obj4.useEffect(() => {
    if (null != id) {
      GuildIdentityActionCreators.setCurrentGuild(id);
    }
    maybeFetchUserProfileDefault(currentUser.id, currentUser.getAvatarURL(id, 80), { guildId: id });
  }, items6);
  const items7 = [route, field === constants.GUILD];
  const callback2 = obj4.useCallback(() => {
    if (!closure_2) {
      if ("content" === route.section) {
        if (route.tab === UserProfileSections.WIDGETS) {
          if (WidgetStore.hasUnsavedChanges()) {
            return tmp.WIDGETS;
          }
        }
      }
    }
  }, items7);
  const obj6 = { hasUnsavedChanges, onSave: callback, isSubmitting: tmp22.isSubmitting || tmp24.isSubmitting, shouldBlockExit: tmp22.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 };
  const tmp42 = field(17045)({ containerWidth: width, headerTranslateY, previewTop: sharedValue1, scrollPosition: sharedValue });
  ({ saveAndClose, guardUnsavedChanges } = field(17046)({ hasUnsavedChanges, onSave: callback, isSubmitting: tmp22.isSubmitting || tmp24.isSubmitting, shouldBlockExit: tmp22.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 }));
  const obj7 = { onSave: saveAndClose, saveButtonDisabled: null, isSubmitting: null, showTitleAndBackButton: true, backgroundColor: null };
  let hasInvalidWidgetChanges = !hasUnsavedChanges;
  const tmp47 = field(17046)({ hasUnsavedChanges, onSave: callback, isSubmitting: tmp22.isSubmitting || tmp24.isSubmitting, shouldBlockExit: tmp22.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 });
  if (hasUnsavedChanges) {
    hasInvalidWidgetChanges = stateFromStoresObject.hasInvalidWidgetChanges;
  }
  obj7.saveButtonDisabled = hasInvalidWidgetChanges;
  obj7.isSubmitting = tmp22.isSubmitting || tmp24.isSubmitting;
  obj7.backgroundColor = token;
  field(17047)(obj7);
  let str = id;
  ({ theme, primaryColor, secondaryColor } = tmp34);
  if (id == null) {
    str = "main";
  }
  const combined = "" + currentUser.id + "-" + str;
  const obj8 = { value: tmpResult(field === constants.GUILD ? tmpResult3.USER_SETTINGS_GUILD_PROFILE : tmpResult3.USER_SETTINGS_USER_PROFILE).analyticsLocations, children: null };
  const obj9 = { ref, style: tmp5.container, onLayout, children: null };
  const obj10 = { theme, primaryColor, secondaryColor, children: null };
  const obj11 = { style: null, children: closure_20(field(16222), { gradientHeight: num, bannerHeight: tmp36, style: { top: "auto", height: num } }) };
  const items8 = [tmp5.previewBackground, previewBackgroundStyle];
  obj11.style = items8;
  const items9 = [closure_20(field(1662).View, obj11), , ];
  const obj13 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: measureTabsY, scrollEventThrottle: 16, contentContainerStyle: { paddingBottom: sum }, keyboardShouldPersistTaps: "handled", children: null };
  const obj14 = { style: null };
  const items10 = [tmp6.bounceOffset, tmp5.bounceOffset];
  obj14.style = items10;
  const items11 = [closure_20(handleHeaderLayout, obj14), , ];
  const obj15 = { style: null, onLayout: callback1, children: null };
  const items12 = [tmp5.stickyProfileSelector, headerStyle, profileSelectorStyle];
  obj15.style = items12;
  let tmp51Result = null;
  if (hasGuilds) {
    const obj16 = { theme: obj.useThemeContext().theme, children: null };
    const obj17 = { children: null };
    const obj18 = { style: tmp5.profileSelector, children: null };
    const obj19 = { guild: tmp30, onBeforeOpen: guardUnsavedChanges, onSelectMainProfile: handleSelectMainProfile, onSelectGuild: handleSelectGuild };
    obj18.children = closure_20(tmp(17051), obj19);
    obj17.children = closure_20(tmp52, obj18);
    obj16.children = closure_20(tmp7(14989).DisableCustomTheme, obj17);
    tmp51Result = closure_20(tmp7(5431).ThemeContextProvider, obj16);
  }
  obj15.children = tmp51Result;
  items11[1] = closure_20(field(1662).View, obj15);
  const obj20 = { style: null, children: null };
  const items13 = [tmp5.previewAndContent, previewAndContentStyle];
  obj20.style = items13;
  const items14 = [closure_20(ProfilePreviewFrame, { user: currentUser, guildId: id, displayProfile: tmp33, pendingChanges: stateFromStores, animatedStyle: previewFrameStyle, disabled: tmp22.isSubmitting || tmp24.isSubmitting, hideEditButtons: isCosmeticSheetOpen }), ];
  if ("styles" === route.section) {
    let tmp51Result4 = !tmp10;
    if (tmp10) {
      tmp51Result4 = null != id;
    }
    if (tmp51Result4) {
      const obj21 = { guildId: id, editingDisabled: isDisabled };
      tmp51Result4 = closure_20(tmp(17054), obj21, combined);
    }
    let tmp51Result5 = tmp51Result4;
  } else {
    const obj22 = { tab: route.tab, editingDisabled: isDisabled, scrollPosition: sharedValue, scrollViewRef: animatedRef, tabsAnchorRef, measureTabsY, tabsTranslateY, handleTabsBarLayout };
    tmp51Result5 = closure_20(tmp(17077), obj22, combined);
  }
  items14[1] = tmp51Result5;
  obj20.children = items14;
  items11[2] = closure_21(field(1662).View, obj20);
  obj13.children = items11;
  items9[1] = closure_21(closure_23, obj13);
  if (tmp51Result6) {
    const obj23 = { currentUser, onHeightChange: tmp13[1] };
    tmp51Result6 = closure_20(tmp(17100), obj23);
  }
  items9[2] = tmp51Result6;
  obj10.children = items9;
  obj9.children = closure_21(currentUser(5431).ThemeContextProvider, obj10);
  obj8.children = closure_20(handleHeaderLayout, obj9);
  return closure_20(currentUser(7834).AnalyticsLocationProvider, obj8);
}
let closure_3 = ["handleSubmit"];
let closure_4 = ["guild", "handleSubmit"];
get_ActivityIndicator = fn(17);
({ View: closure_8, ScrollView } = get_ActivityIndicator);
const constants = fn(1081).ProfileCustomizationSubsection;
const Constants = fn(1071);
({ AnalyticEvents: closure_16, AnalyticsSections: closure_17 } = Constants);
const UserProfileSections = fn(8981).UserProfileSections;
let closure_19 = fn(7887).PROFILE_CONTENT_WITHOUT_STATUS_TOP_PADDING;
const jsxProd = fn(21);
({ jsx: closure_20, jsxs: closure_21 } = jsxProd);
const xl = nativeDefault.radii.xl;
const PX_16 = nativeDefault.space.PX_16;
let closure_23 = module_1662.createAnimatedComponent(ScrollView);
const createStyles = fn(5398);
let obj = { container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, bounceOffset: null, previewBackground: null, stickyProfileSelector: null, profileSelector: null, previewAndContent: null, previewFrame: null, previewContent: null };
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.bounceOffset = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.previewBackground = { position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden" };
obj.stickyProfileSelector = { zIndex: 2 };
let obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.profileSelector = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.previewAndContent = { transformOrigin: "top" };
obj.previewFrame = { overflow: "hidden", borderTopLeftRadius: xl, borderTopRightRadius: xl };
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.previewContent = { paddingBottom: nativeDefault.space.PX_16 };
let closure_24 = createStyles.createStyles(obj);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreenV2.tsx");

export default function ProfileCustomizationSettingScreenV2(defaultSection) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { currentUser: stateFromStores, defaultSection: defaultSection.defaultSection, children: null };
    const obj3 = { currentUser: stateFromStores };
    obj2.children = nativeID(ProfileCustomizationSettingScreenV2Body, obj3);
    tmp4 = nativeID(UserProfileEditorV2RouteContext.UserProfileEditorV2RouteProvider, obj2);
  }
  return tmp4;
};