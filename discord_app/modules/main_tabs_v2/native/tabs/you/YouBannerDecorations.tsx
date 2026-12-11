// discord_app/modules/main_tabs_v2/native/tabs/you/YouBannerDecorations.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import utils_PlatformUtils from "../../../../../../discord_common/js/shared/utils/PlatformUtils.tsx";
import dismissible_content from "../../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUnsafeUtils from "../../../../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import useTrialOffer from "../../../../premium/hooks/useTrialOffer.tsx";
import QuestTypes from "../../../../quests/QuestTypes.tsx";
import PromotionsHooks from "../../../../premium/promotions/PromotionsHooks.tsx";
import Tracking from "tracking/Tracking.tsx";
import QuestUtils from "../../../../quests/native/QuestUtils.native.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet: hasOwnProperty } = get_ActivityIndicator);
const useIntlLoaderStore = fn(2197).useIntlLoaderStore;
const ContentDismissActionType = fn(5088).ContentDismissActionType;
let closure_9 = fn(1391).PREMIUM_TIER_2_TRIAL_FOR_EVERYONE_TRIAL_ID;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5242);
let closure_12 = createStyles.createStyles((arg0, backgroundColor, borderColor) => {
  const obj = {
    containerFloatingWrap: null,
    containerFloatingGradient: null,
    containerFloating: null,
    containerFloatingContent: null,
    endcap: null,
    buttonsFloating: null,
  };
  const obj2 = {};
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  obj2.top = undefined;
  obj2.alignItems = "center";
  obj2.paddingHorizontal = nativeDefault.space.PX_16;
  obj.containerFloatingWrap = obj2;
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj.containerFloatingGradient = {};
  const obj3 = {};
  const space = nativeDefault.space;
  if (isIOSResult) {
    let PX_24 = space.PX_24;
  } else {
    PX_24 = space.PX_4 + arg0;
  }
  isIOSResult = utils_PlatformUtils.isIOS();
  const merged2 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  obj.containerFloating = {
    marginBottom: PX_24,
    maxWidth: "100%",
    paddingVertical: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor,
    flexDirection: "row",
    borderColor,
    borderWidth: 1,
  };
  obj.containerFloatingContent = { maxWidth: "100%", flexDirection: "row" };
  const obj5 = {
    marginBottom: PX_24,
    maxWidth: "100%",
    paddingVertical: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor,
    flexDirection: "row",
    borderColor,
    borderWidth: 1,
  };
  obj.endcap = { width: nativeDefault.space.PX_16, flexShrink: 1 };
  const obj6 = { width: nativeDefault.space.PX_16, flexShrink: 1 };
  obj.buttonsFloating = {
    flexDirection: "row",
    flexShrink: 1,
    alignItems: "flex-start",
    gap: nativeDefault.space.PX_8,
  };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/tabs/you/YouBannerDecorations.tsx");

export default noop.memo(function YouBannerDecorations(navigateToSettings) {
  navigateToSettings = navigateToSettings.navigateToSettings;
  const navigateToPremium = navigateToSettings.navigateToPremium;
  let num = navigateToSettings.paddingBottom;
  ({ navigateToShop, shopButtonRef, settingsButtonRef } = navigateToSettings);
  if (num === undefined) {
    num = 0;
  }
  dependencyMap = undefined;
  let showBadge;
  let dismissBadge;
  closure_5 = undefined;
  const tmp = useIntlLoaderStore((isLoading) => {
    let currentLocale;
    if (!isLoading.isLoading) {
      currentLocale = navigateToSettings(isBadged[14]).intl.currentLocale;
    }
    return currentLocale;
  });
  items = [UserStore];
  const stateFromStores = navigateToSettings(504).useStateFromStores(items, () => currentUser.getCurrentUser());
  let id;
  let obj = navigateToSettings(504);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const tmp6 = navigateToPremium(8804);
  const tmp6Result = navigateToPremium(8804)(id);
  ({ theme, primaryColor, secondaryColor } = navigateToPremium(8878)({
    user: stateFromStores,
    displayProfile: navigateToPremium(8804)(id),
  }));
  const tmp10 = navigateToPremium(9693)({ theme, primaryColor, secondaryColor });
  const tmp11 = closure_12(num, tmp10.baseColor, tmp10.borderColor);
  const tmp9 = navigateToPremium(8878)({ user: stateFromStores, displayProfile: navigateToPremium(8804)(id) });
  let tmp12 = navigateToSettings(9628).useUnseenOutboundPromotions().length > 0;
  const tmp2Result = navigateToSettings(9628);
  const tmp2Result5 = navigateToSettings(6056);
  const tmp14 = null != navigateToSettings(6056).useTrialOffer(closure_9);
  let result = navigateToSettings(5273).useIsDismissibleContentDismissed_UNSAFE(
    tmp2(5074).DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE,
  );
  let tmp16 = !result;
  if (!result) {
    tmp16 = tmp14;
  }
  if (!tmp12) {
    tmp12 = tmp16;
  }
  dependencyMap = tmp12;
  const tmp17 = navigateToPremium(9694)();
  showBadge = tmp17.showBadge;
  dismissBadge = tmp17.dismissBadge;
  const tmp2Result6 = navigateToSettings(5273);
  const isEligibleForQuests = navigateToSettings(9721).getIsEligibleForQuests();
  const tmp19 = navigateToPremium(9722)("YouBannerDecorations");
  let placement;
  if (tmp19 != null) {
    placement = tmp19.placement;
  }
  const tmp2Result7 = navigateToSettings(9721);
  const tmp21 = null != navigateToSettings(6056).useTrialOffer(closure_9);
  closure_5 = tmp21;
  const items1 = [tmp12, navigateToSettings, tmp21];
  const items2 = [navigateToPremium];
  const callback = showBadge.useCallback(() => {
    const result = Tracking.trackYouTabSettingsIconPress({ isBadged });
    navigateToSettings();
    let tmp5 = closure_5;
    if (closure_5) {
      tmp5 = !DismissibleContentUnsafeUtils.UNSAFE_isDismissibleContentDismissed(
        dismissible_content.DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE,
      );
      const tmpResult = DismissibleContentUnsafeUtils;
    }
    if (tmp5) {
      const result1 = DismissibleContentUnsafeUtils.UNSAFE_markDismissibleContentAsDismissed(
        dismissible_content.DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE,
      );
      const tmpResult2 = DismissibleContentUnsafeUtils;
    }
    const obj2 = { isBadged };
  }, items1);
  const items3 = [showBadge, dismissBadge];
  const callback1 = showBadge.useCallback(() => {
    const result = Tracking.trackYouTabNitroIconPress();
    navigateToPremium();
  }, items2);
  let tmp25 = null;
  const callback2 = showBadge.useCallback(() => {
    if (showBadge) {
      dismissBadge(ContentDismissActionType.TAKE_ACTION);
    }
    const obj = QuestUtils;
    obj.openQuestHome({ fromContent: QuestTypes.QuestContent.USER_PROFILE_HEADER });
    const obj2 = { fromContent: QuestTypes.QuestContent.USER_PROFILE_HEADER };
  }, items3);
  if ("you_screen" === placement) {
    tmp25 = closure_10(tmp5(14606), {}, "conjure");
  }
  const items4 = [tmp25, , , ,];
  let tmp27 = null;
  if (isEligibleForQuests) {
    let obj2 = { IconComponent: tmp2(14633).QuestsIcon, accessibilityLabel: null, onPress: null, showRedDot: null };
    const intl = tmp2(1113).intl;
    obj2.accessibilityLabel = intl.string(tmp2(1113).t.JALI2K);
    obj2.onPress = callback2;
    obj2.showRedDot = showBadge;
    tmp27 = closure_10(tmp5(14613), obj2, "quests");
    const tmp5Result = tmp5(14613);
  }
  items4[1] = tmp27;
  items4[2] = closure_10(navigateToPremium(14635), { shopButtonRef, navigateToShop }, "shop");
  const obj3 = { IconComponent: null, accessibilityLabel: null, label: null, onPress: null };
  const tmp2Result8 = navigateToSettings(6056);
  obj3.IconComponent = navigateToSettings(8759).NitroWheelIcon;
  const intl2 = tmp2(1113).intl;
  obj3.accessibilityLabel = intl2.string(navigateToSettings(1113).t.Ipxkog);
  const intl3 = tmp2(1113).intl;
  obj3.label = intl3.string(navigateToSettings(1113).t.Ipxkog);
  obj3.onPress = callback1;
  items4[3] = closure_10(navigateToPremium(14613), obj3, "nitro");
  const obj4 = {
    ref: settingsButtonRef,
    IconComponent: null,
    accessibilityLabel: null,
    onPress: null,
    showRedDot: null,
    testID: "you_tab_settings_button",
  };
  const tmp5Result4 = navigateToPremium(14613);
  obj4.IconComponent = navigateToSettings(10742).SettingsIcon;
  const intl4 = tmp2(1113).intl;
  obj4.accessibilityLabel = intl4.string(navigateToSettings(1113).t["3D5yo/"]);
  obj4.onPress = callback;
  obj4.showRedDot = tmp12;
  items4[4] = closure_10(navigateToPremium(14613), obj4, "settings");
  const obj5 = { style: tmp11.buttonsFloating, pointerEvents: "box-none", children: null };
  const found = items4.filter((item) => null != item);
  obj5.children = closure_10(navigateToSettings(14615).YouScreenNavIconMeasurer, { children: found }, tmp);
  const obj6 = { style: tmp11.containerFloatingWrap, pointerEvents: "box-none", children: null };
  const tmp5Result5 = navigateToPremium(14613);
  const obj7 = { style: tmp11.containerFloatingGradient };
  const tmp33 = closure_10(dismissBadge, obj5);
  const merged = Object.assign(tmp10.gradientProps);
  obj7.pointerEvents = "none";
  const items5 = [closure_10(navigateToPremium(5789), obj7)];
  const obj8 = { style: tmp11.containerFloating, children: null };
  const items6 = [
    closure_10(dismissBadge, { style: tmp11.endcap, pointerEvents: "none" }),
    closure_10(dismissBadge, { style: tmp11.containerFloatingContent, children: tmp33 }),
    closure_10(dismissBadge, { style: tmp11.endcap, pointerEvents: "none" }),
  ];
  obj8.children = items6;
  items5[1] = closure_11(dismissBadge, obj8);
  obj6.children = items5;
  return closure_11(dismissBadge, obj6);
});
export function getFloatingNavBottomMargin(bottom) {
  const space = nativeDefault.space;
  if (isIOSResult) {
    let PX_24 = space.PX_24;
  } else {
    PX_24 = space.PX_4 + bottom;
  }
  return PX_24;
}
export function useHasSettingsBadge() {
  let tmp = PromotionsHooks.useUnseenOutboundPromotions().length > 0;
  const tmp2 = null != useTrialOffer.useTrialOffer(closure_9);
  const result = DismissibleContentUnsafeUtils.useIsDismissibleContentDismissed_UNSAFE(
    dismissible_content.DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE,
  );
  let tmp4 = !result;
  if (!result) {
    tmp4 = tmp2;
  }
  if (!tmp) {
    tmp = tmp4;
  }
  return tmp;
}
