// discord_app/modules/main_tabs_v2/native/tabs/you/YouBannerDecorations.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import utils_PlatformUtils from "../../../../../../discord_common/js/shared/utils/PlatformUtils.tsx";
import dismissible_content from "../../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUnsafeUtils from "../../../../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import useTrialOffer from "../../../../premium/useTrialOffer.tsx";
import QuestTypes from "../../../../quests/QuestTypes.tsx";
import PromotionsHooks from "../../../../premium/promotions/PromotionsHooks.tsx";
import Tracking from "tracking/Tracking.tsx";
import QuestUtils from "../../../../quests/native/QuestUtils.native.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet: hasOwnProperty } = get_ActivityIndicator);
const useIntlLoaderStore = fn(2192).useIntlLoaderStore;
const ContentDismissActionType = fn(4997).ContentDismissActionType;
let closure_9 = fn(1390).PREMIUM_TIER_2_TRIAL_FOR_EVERYONE_TRIAL_ID;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5151);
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
  const tmp6 = navigateToPremium(8693);
  const tmp6Result = navigateToPremium(8693)(id);
  ({ theme, primaryColor, secondaryColor } = navigateToPremium(8768)({
    user: stateFromStores,
    displayProfile: navigateToPremium(8693)(id),
  }));
  const tmp10 = navigateToPremium(9584)({ theme, primaryColor, secondaryColor });
  const tmp11 = closure_12(num, tmp10.baseColor, tmp10.borderColor);
  const tmp9 = navigateToPremium(8768)({ user: stateFromStores, displayProfile: navigateToPremium(8693)(id) });
  const hasPremiumSubscriptionToDisplay = navigateToSettings(2176).useHasPremiumSubscriptionToDisplay();
  const tmp2Result = navigateToSettings(2176);
  const mapleSyrup3Enabled = navigateToSettings(9585).useMapleSyrup3Enabled("YouBannerDecorations");
  const tmp2Result7 = navigateToSettings(9585);
  let tmp14 = navigateToSettings(9519).useUnseenOutboundPromotions().length > 0;
  const tmp2Result8 = navigateToSettings(9519);
  const tmp2Result9 = navigateToSettings(5962);
  const tmp16 = null != navigateToSettings(5962).useTrialOffer(closure_9);
  let result = navigateToSettings(5183).useIsDismissibleContentDismissed_UNSAFE(
    tmp2(4984).DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE,
  );
  let tmp18 = !result;
  if (!result) {
    tmp18 = tmp16;
  }
  if (!tmp14) {
    tmp14 = tmp18;
  }
  dependencyMap = tmp14;
  const tmp19 = navigateToPremium(9586)();
  showBadge = tmp19.showBadge;
  dismissBadge = tmp19.dismissBadge;
  const tmp2Result10 = navigateToSettings(5183);
  const isEligibleForQuests = navigateToSettings(9613).getIsEligibleForQuests();
  const tmp21 = navigateToPremium(9614)("YouBannerDecorations");
  let placement;
  if (tmp21 != null) {
    placement = tmp21.placement;
  }
  const tmp2Result11 = navigateToSettings(9613);
  const tmp23 = null != navigateToSettings(5962).useTrialOffer(closure_9);
  closure_5 = tmp23;
  const items1 = [tmp14, navigateToSettings, tmp23];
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
  let tmp27 = null;
  const callback2 = showBadge.useCallback(() => {
    if (showBadge) {
      dismissBadge(ContentDismissActionType.TAKE_ACTION);
    }
    const obj = QuestUtils;
    obj.openQuestHome({ fromContent: QuestTypes.QuestContent.USER_PROFILE_HEADER });
    const obj2 = { fromContent: QuestTypes.QuestContent.USER_PROFILE_HEADER };
  }, items3);
  if ("you_screen" === placement) {
    tmp27 = closure_10(tmp5(14295), {}, "conjure");
  }
  const items4 = [tmp27, , , ,];
  let tmp29 = null;
  if (isEligibleForQuests) {
    let obj2 = { IconComponent: tmp2(14324).QuestsIcon, accessibilityLabel: null, onPress: null, showRedDot: null };
    const intl = tmp2(1112).intl;
    obj2.accessibilityLabel = intl.string(tmp2(1112).t.JALI2K);
    obj2.onPress = callback2;
    obj2.showRedDot = showBadge;
    tmp29 = closure_10(tmp5(14302), obj2, "quests");
    const tmp5Result = tmp5(14302);
  }
  items4[1] = tmp29;
  items4[2] = closure_10(navigateToPremium(14326), { shopButtonRef, navigateToShop }, "shop");
  if (!hasPremiumSubscriptionToDisplay) {
    const obj3 = { IconComponent: tmp2(8648).NitroWheelIcon, accessibilityLabel: null, label: null, onPress: null };
    const intl2 = tmp2(1112).intl;
    obj3.accessibilityLabel = intl2.string(tmp2(1112).t.Ipxkog);
    const intl3 = tmp2(1112).intl;
    obj3.label = intl3.string(tmp2(1112).t.Ipxkog);
    obj3.onPress = callback1;
    let tmp32Result = closure_10(tmp5(14302), obj3, "nitro");
    const tmp5Result4 = tmp5(14302);
  } else {
    tmp32Result = null;
  }
  items4[3] = tmp32Result;
  const obj4 = {
    ref: settingsButtonRef,
    IconComponent: null,
    accessibilityLabel: null,
    onPress: null,
    showRedDot: null,
    testID: "you_tab_settings_button",
  };
  const tmp2Result12 = navigateToSettings(5962);
  obj4.IconComponent = navigateToSettings(10521).SettingsIcon;
  const intl4 = tmp2(1112).intl;
  obj4.accessibilityLabel = intl4.string(navigateToSettings(1112).t["3D5yo/"]);
  obj4.onPress = callback;
  obj4.showRedDot = tmp14;
  items4[4] = closure_10(navigateToPremium(14302), obj4, "settings");
  const obj5 = { style: tmp11.buttonsFloating, pointerEvents: "box-none", children: null };
  const found = items4.filter((item) => null != item);
  obj5.children = closure_10(navigateToSettings(14304).YouScreenNavIconMeasurer, { children: found }, tmp);
  const obj6 = { style: tmp11.containerFloatingWrap, pointerEvents: "box-none", children: null };
  const tmp5Result5 = navigateToPremium(14302);
  const obj7 = { style: tmp11.containerFloatingGradient };
  const tmp32Result2 = closure_10(dismissBadge, obj5);
  const merged = Object.assign(tmp10.gradientProps);
  obj7.pointerEvents = "none";
  const items5 = [closure_10(navigateToPremium(5697), obj7)];
  const obj8 = { style: tmp11.containerFloating, children: null };
  const items6 = [
    closure_10(dismissBadge, { style: tmp11.endcap, pointerEvents: "none" }),
    closure_10(dismissBadge, { style: tmp11.containerFloatingContent, children: tmp32Result2 }),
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
