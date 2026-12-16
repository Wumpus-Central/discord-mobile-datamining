// discord_app/modules/main_tabs_v2/native/you_bar/YouBar.tsx
import apply from "../../../../../_runtime/00012_apply.js";
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import GlobalUtils from "../../../../utils/GlobalUtils.tsx";
import _modDef1660 from "../../../../../_runtime/metro/01660__.js";
import _mod1713 from "../../../../../_runtime/metro/01713__.js";
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import NavigationRouteUtils from "../../helpers/NavigationRouteUtils.native.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import LegacyBaseButton from "../../../../../_runtime/07094_LegacyBaseButton.js";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import transitionToGuild from "../../../routing/transitionToGuild.native.tsx";
import useConjureEntryPointPlacementDefault from "../../../conjure/title_bar/native/useConjureEntryPointPlacement.tsx";
import MainTabsNavigatorPanelContextDefault from "../panels/MainTabsNavigatorPanelContext.tsx";
import getNavigatorCurrentRouteDefault from "../../navigator/getNavigatorCurrentRoute.tsx";
import YouBarBackgroundDefault from "YouBarBackground.tsx";
import YouBarUserDefault from "YouBarUser.tsx";
import YouBarNotificationsButtonDefault from "YouBarNotificationsButton.tsx";
import YouBarFloatingShadeDefault from "YouBarFloatingShade.tsx";
import ConnectionBannerDefault from "../ConnectionBanner.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ClientThemesBackgroundStore from "../../../client_themes/ClientThemesBackgroundStore.tsx";
import SelectedGuildStore from "../../../../stores/SelectedGuildStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Pressable: closure_6 } = get_ActivityIndicator);
const useIsSurveyInviteVisible = fn(18852).useIsSurveyInviteVisible;
const YouBarConstants = fn(17335);
({
  YOU_BAR_HEIGHT: closure_11,
  YOU_BAR_PADDING: closure_12,
  YOU_BAR_SPRING_CONFIG: map1,
  YOU_BAR_AVATAR_LARGE_SIZE: closure_14,
  YOU_BAR_AVATAR_SIZE: closure_15,
  YOU_BAR_BUTTON_HIT_SLOP: closure_16,
} = YouBarConstants);
const ME = fn(1071).ME;
const ContentDismissActionType = fn(5159).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_19, jsxs: closure_20, Fragment: closure_21 } = jsxProd);
const createStyles = fn(5310);
let obj = { dockRimRow: null, dockRim: null, youRow: null, youRowRight: null, youPressable: null };
const rect = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  elevation: nativeDefault.shadows.SHADOW_HIGH.elevation,
};
obj.dockRimRow = rect;
obj.dockRim = { bottom: 0 };
const rect1 = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "transparent",
};
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj.youRow = rect1;
obj.youRowRight = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
let obj3 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj.youPressable = {
  flex: 1,
  marginRight: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.modules.mobile.YOU_BAR_BORDER_RADIUS,
};
let closure_22 = createStyles.createStyles(obj);
let closure_23 = {
  code: "(function YouBarTsx1(){let[withSpring,barMarginBottom,connectionBannerHeight,marginSpringConfig,isPressedValue,isCondensed,YOU_BAR_SPRING_CONFIG]=this.__closure;return{marginBottom:withSpring(barMarginBottom+connectionBannerHeight,marginSpringConfig),transform:[{scale:withSpring(isPressedValue.get()&&!isCondensed?0.98:1,YOU_BAR_SPRING_CONFIG)}]};})",
};
let closure_24 = {
  code: "(function YouBarTsx2(){let[startingTranslateX,translateX]=this.__closure;startingTranslateX.set(translateX.get());})",
};
let closure_25 = {
  code: "(function YouBarTsx3(_,manager){let[startingTranslateX,translateX]=this.__closure;if(Math.abs(startingTranslateX.get()-translateX.get())>=10){manager.fail();}})",
};
let closure_26 = {
  code: "(function YouBarTsx4(_,success){let[scheduleOnRN,handleNavBetweenGuildsAndDMs]=this.__closure;if(!success)return;scheduleOnRN(handleNavBetweenGuildsAndDMs);})",
};
let closure_27 = noop.memo(function YouBar() {
  const tmp = closure_22();
  const mobileQuestDock = require("QuestHooks").useMobileQuestDock();
  let obj = require("QuestHooks");
  const isMobileQuestDockRenderedBase = require("QuestHooks").useIsMobileQuestDockRenderedBase(mobileQuestDock);
  let obj2 = require("QuestHooks");
  const isMobileRTCV2Enabled = require("MobileRTCV2Experiment").useIsMobileRTCV2Enabled("YouBar");
  let obj3 = require("MobileRTCV2Experiment");
  let tmp53Result5 = require("VoicePanelDockLayout").useVoicePanelDockHeight() > 0;
  let str = "quest-bar";
  if (!isMobileQuestDockRenderedBase) {
    let str2 = "survey-card";
    if (!tmp8) {
      let str3 = null;
      if (tmp53Result5) {
        str3 = "voice-panel-dock";
      }
      str2 = str3;
    }
    str = str2;
  }
  if (isMobileRTCV2Enabled) {
    let DOCK_SPACE_SPRING_CONFIG = tmp2(11805).DOCK_SPACE_SPRING_CONFIG;
  } else {
    DOCK_SPACE_SPRING_CONFIG = closure_13;
  }
  let obj4 = require("VoicePanelDockLayout");
  const drawerWidth = require("useDrawerWidth").useDrawerWidth({ whileSliding: "wider" });
  const tmp2Result = require("useDrawerWidth");
  const youBarHorizontalMargin = require("useYouBarMargins").useYouBarHorizontalMargin();
  _require = youBarHorizontalMargin;
  const diff = drawerWidth - 2 * youBarHorizontalMargin;
  const tmp2Result14 = require("useYouBarMargins");
  const youBarBottomMargin = require("useYouBarMargins").useYouBarBottomMargin();
  const tmp2Result15 = require("useYouBarMargins");
  items = [diff, youBarHorizontalMargin];
  const connectionBannerHeight = require("useConnectionBannerHeight").useConnectionBannerHeight();
  const memo = markAsDismissed.useMemo(() => {
    const size = { marginHorizontal, height, padding, width };
    return size;
  }, items);
  const tmp2Result16 = require("useConnectionBannerHeight");
  const sharedValue = require("../../../../../_runtime/metro/01660__.js").useSharedValue(false);
  const tmp2Result17 = require("../../../../../_runtime/metro/01660__.js");
  let items1 = [
    closure_23,
    require("spring/spring").withSpring,
    youBarBottomMargin,
    connectionBannerHeight,
    DOCK_SPACE_SPRING_CONFIG,
    sharedValue,
    null != str,
    closure_13,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  let visibleContent;
  markAsDismissed = undefined;
  let ref;
  let ref2;
  [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items1;
  class YouBarTsx1 {
    constructor() {
      obj = { marginBottom: closure_0(closure_1 + closure_2, visibleContent), transform: null };
      tmp = closure_0;
      num = 1;
      if (markAsDismissed.get()) {
        tmp2 = closure_5;
        num = 1;
        if (!closure_5) {
          num = 0.98;
        }
      }
      obj1 = { scale: tmp(num, closure_6) };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  let items2 = [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  YouBarTsx1.__closure = items2;
  YouBarTsx1.__workletHash = 9061810726804;
  YouBarTsx1.__initData = tmp17;
  const animatedStyle = require("../../../../../_runtime/metro/01660__.js").useAnimatedStyle(YouBarTsx1);
  const tmp2Result18 = require("../../../../../_runtime/metro/01660__.js");
  const waterwheelsDiscoverEnabled = require("WaterwheelsDiscoverExperiment").useWaterwheelsDiscoverEnabled("YouBar");
  const tmp2Result19 = require("WaterwheelsDiscoverExperiment");
  const tmp2Result20 = require("ICYMIExperiment");
  const tmp29 = useConjureEntryPointPlacementDefault("YouBar");
  const tmp27 = require("ICYMIExperiment").useICYMIEnabled("TabsNavigator") && !waterwheelsDiscoverEnabled;
  const youBarCoachmark = require("useYouBarCoachmark").useYouBarCoachmark({ isCondensed: tmp9 });
  visibleContent = youBarCoachmark.visibleContent;
  markAsDismissed = youBarCoachmark.markAsDismissed;
  ({ animatedRef, avatarAnchorRef } = youBarCoachmark);
  const tmp2Result21 = require("useYouBarCoachmark");
  const showAgeNoticePromoSheet = require("AgeNoticeLazy").useShowAgeNoticePromoSheet({
    visibleContent,
    markAsDismissed,
  });
  ref = obj9.useRef(markAsDismissed);
  ref2 = obj9.useRef(visibleContent);
  let items3 = [markAsDismissed, visibleContent];
  const effect = obj9.useEffect(() => {
    closure_6.current = visibleContent;
    closure_5.current = markAsDismissed;
  }, items3);
  const tmp2Result22 = require("AgeNoticeLazy");
  let items4 = [translateX];
  const stateFromStores = require("initialize").useStateFromStores(items4, () => translateX.getCurrentUser());
  const tmp2Result23 = require("initialize");
  const nameplate = require("useNameplate").useNameplate({ user: stateFromStores });
  const tmp2Result24 = require("useNameplate");
  const youBarAccessibilityLabel = require("useYouBarAccessibilityLabel").useYouBarAccessibilityLabel(stateFromStores);
  closure_7 = obj9.useRef(null);
  const effect1 = obj9.useEffect(() => {
    const rootNavigationRef = marginHorizontal(_undefined[30]).getRootNavigationRef();
    if (null != rootNavigationRef) {
      function checkYouScreenPresence() {
        if (null != rootNavigationRef) {
          state = rootNavigationRef.getState();
          let someResult;
          if (state != null) {
            const routes = state.routes;
            if (routes != null) {
              someResult = routes.some((name) => "you" === name.name);
            }
          }
          if (!someResult) {
            if (null != ref.current) {
              if ("press" === ref.current) {
                const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SOFT);
                rootNavigationRef.navigate("you");
              } else {
                GlobalUtils.assertNever(ref.current);
              }
              ref.current = null;
            }
          }
        }
      }
      let result = checkYouScreenPresence();
      closure_1 = rootNavigationRef.addListener("state", checkYouScreenPresence);
      return () => {
        closure_1();
      };
    }
    const obj = marginHorizontal(_undefined[30]);
  }, []);
  let items5 = [sharedValue];
  const memo1 = obj9.useMemo(
    () =>
      apply.debounce(
        () => {
          const rootNavigationRef = c0(dependencyMap[30]).getRootNavigationRef();
          if (null != rootNavigationRef) {
            state = rootNavigationRef.getState();
            let someResult;
            if (state != null) {
              const routes = state.routes;
              if (routes != null) {
                someResult = routes.some((name) => "you" === name.name);
              }
            }
            if (someResult) {
              closure_1_7.current = "press";
            }
          }
          if (null != rootNavigationRef) {
            const result = c0(dependencyMap[31]).triggerHapticFeedback(c0(dependencyMap[31]).HapticFeedbackTypes.SOFT);
            rootNavigationRef.navigate("you");
            const result1 = _undefined.set(false);
            const tmpResult = c0(dependencyMap[31]);
          }
          const obj = c0(dependencyMap[30]);
        },
        500,
        { leading: true, trailing: false },
      ),
    items5,
  );
  const items6 = [sharedValue];
  const items7 = [sharedValue];
  const callback = obj9.useCallback(
    visibleContent(function* () {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === paths) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_128_0 = undefined;
              paths = 1;
              c3 = 1;
              const obj4 = { value: tmp2(paths[35])(paths[34], paths.paths), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            const result = tmp2(paths[31]).triggerHapticFeedback(tmp2(paths[31]).HapticFeedbackTypes.SOFT);
            const result1 = closure_128_0.showYouAccountActionSheet();
            const result2 = closure_129_2.set(false);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp10) {
          c3 = tmp;
          throw tmp10;
        }
      }
    }),
    items6,
  );
  const items8 = [sharedValue];
  const callback1 = obj9.useCallback(() => {
    const result = _undefined.set(true);
  }, items7);
  const callback2 = obj9.useCallback(() => {
    const result = _undefined.set(false);
  }, items8);
  const callback3 = obj9.useCallback(() => {
    const coerceGuildsRouteResult = NavigationRouteUtils.coerceGuildsRoute(getNavigatorCurrentRouteDefault());
    if (null != coerceGuildsRouteResult) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SOFT);
      const params = coerceGuildsRouteResult.params;
      let guildId;
      if (params != null) {
        guildId = params.guildId;
      }
      if (guildId === ME) {
        const lastSelectedGuildId = SelectedGuildStore.getLastSelectedGuildId();
        if (null != lastSelectedGuildId) {
          transitionToGuild.transitionToGuild(lastSelectedGuildId);
          const tmpResult3 = transitionToGuild;
        }
      } else {
        if (ref2.current === dismissible_content.DismissibleContent.YOU_BAR_DM_SWIPE_COACHMARK) {
          ref.current(ContentDismissActionType.TAKE_ACTION);
        }
        transitionToGuild.transitionToGuild(tmp5);
        const tmpResult4 = transitionToGuild;
      }
      const tmpResult = HapticUtils;
    }
  }, []);
  const items9 = [callback3];
  const memo2 = obj9.useMemo(() => {
    const obj = { name: "open-settings", label: null };
    const intl = marginHorizontal(_undefined[40]).intl;
    obj.label = intl.string(marginHorizontal(_undefined[40]).t["3/IlR0"]);
    items = [obj];
    const obj2 = { name: "open-dms", label: null };
    const intl2 = marginHorizontal(_undefined[40]).intl;
    obj2.label = intl2.string(marginHorizontal(_undefined[40]).t.GqXUt1);
    items[1] = obj2;
    return items;
  }, []);
  const callback4 = obj9.useCallback((nativeEvent) => {
    const actionName = nativeEvent.nativeEvent.actionName;
    if ("open-settings" === actionName) {
      openUserSettings.openUserSettings();
    } else if ("open-dms" === actionName) {
      callback3();
    }
  }, items9);
  const context = obj9.useContext(MainTabsNavigatorPanelContextDefault);
  gesture = context.gesture;
  translateX = context.translateX;
  const tmp2Result25 = require("useYouBarAccessibilityLabel");
  const sharedValue1 = require("../../../../../_runtime/metro/01660__.js").useSharedValue(0);
  const items10 = [callback3, gesture, sharedValue1, translateX];
  const memo3 = obj9.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    let result = Gesture.Pan().hitSlop(hitSlop).simultaneousWithExternalGesture(gesture);
    const hitSlopResult = Gesture.Pan().hitSlop(hitSlop);
    const activeOffsetXResult = result.activeOffsetX(50);
    const failOffsetXResult = result.activeOffsetX(50).failOffsetX(-10);
    items = [closure_24, sharedValue1, translateX];
    c0 = undefined;
    c1 = undefined;
    [tmp5, tmp6, tmp7] = items;
    class YouBarTsx2 {
      constructor() {
        result = closure_0.set(closure_1.get());
        return;
      }
    }
    const items1 = [tmp6, tmp7];
    YouBarTsx2.__closure = items1;
    YouBarTsx2.__workletHash = 16283529753051;
    YouBarTsx2.__initData = tmp5;
    const failOffsetYResult = result.activeOffsetX(50).failOffsetX(-10).failOffsetY([-40, 40]);
    const items2 = [closure_25, sharedValue1, translateX];
    c0 = undefined;
    c1 = undefined;
    [tmp8, tmp9, tmp10] = items2;
    class YouBarTsx3 {
      constructor(arg0, arg1) {
        value = closure_0.get();
        if (Math.abs(value - closure_1.get()) >= 10) {
          tmp2 = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp9, tmp10];
    YouBarTsx3.__closure = items3;
    YouBarTsx3.__workletHash = 12226847969400;
    YouBarTsx3.__initData = tmp8;
    const onBeginResult = result.activeOffsetX(50).failOffsetX(-10).failOffsetY([-40, 40]).onBegin(YouBarTsx2);
    const items4 = [closure_26, _mod1713.scheduleOnRN, callback3];
    c0 = undefined;
    c1 = undefined;
    [tmp11, tmp12, tmp13] = items4;
    class YouBarTsx4 {
      constructor(arg0, arg1) {
        if (arg1) {
          tmp = closure_0;
          tmp2 = closure_1;
          tmp3 = closure_0(closure_1);
        }
        return;
      }
    }
    const items5 = [tmp12, tmp13];
    YouBarTsx4.__closure = items5;
    YouBarTsx4.__workletHash = 14643495293573;
    YouBarTsx4.__initData = tmp11;
    return result
      .activeOffsetX(50)
      .failOffsetX(-10)
      .failOffsetY([-40, 40])
      .onBegin(YouBarTsx2)
      .onTouchesMove(YouBarTsx3)
      .onEnd(YouBarTsx4);
  }, items10);
  const AVATAR_SIZE_MAP = tmp2(1189).AVATAR_SIZE_MAP;
  if (null != str) {
    let tmp49 = AVATAR_SIZE_MAP[closure_15];
  } else {
    tmp49 = AVATAR_SIZE_MAP[closure_14];
  }
  const obj5 = { ref: animatedRef, style: null, shouldRasterizeIOS: true, children: null };
  const items11 = [tmp.youRow, memo, animatedStyle];
  obj5.style = items11;
  const items12 = [
    closure_19(YouBarBackgroundDefault, {
      hasNameplate: null != nameplate,
      barWidth: diff,
      condensedReason: str,
      avatarSize: tmp49,
    }),
    ,
    ,
  ];
  let tmp53Result = tmp35;
  if (null != nameplate) {
    const obj6 = { nameplate, barWidth: diff, isQuestRendered: isMobileQuestDockRenderedBase, avatarSize: tmp49 };
    tmp53Result = closure_19(tmp28(18878), obj6);
  }
  items12[1] = tmp53Result;
  const obj7 = { gesture: memo3, children: null };
  const obj8 = {
    style: tmp.youPressable,
    android_ripple: { color: "transparent" },
    accessibilityRole: "button",
    accessibilityLabel: youBarAccessibilityLabel,
    accessibilityHint: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    onPressIn: null,
    onPressOut: null,
    onPress: null,
    onLongPress: null,
    hitSlop: null,
    testID: "you_bar_profile_button",
    children: null,
  };
  let intl = tmp2(1114).intl;
  obj8.accessibilityHint = intl.string(require("util").t.cSgdvE);
  obj8.accessibilityActions = memo2;
  obj8.onAccessibilityAction = callback4;
  obj8.onPressIn = callback1;
  obj8.onPressOut = callback2;
  obj8.onPress = memo1;
  obj8.onLongPress = callback;
  obj8.hitSlop = hitSlop;
  obj8.children = closure_19(YouBarUserDefault, {
    isCondensed: null != str,
    onAvatarPress: memo1,
    avatarCoachmarkAnchorRef: avatarAnchorRef,
  });
  obj7.children = closure_19(ref2, obj8);
  items12[2] = closure_19(require("LegacyBaseButton").GestureDetector, obj7);
  const obj10 = { style: tmp.youRowRight, children: null };
  let placement;
  if (tmp29 != null) {
    placement = tmp29.placement;
  }
  if ("you_bar" === placement) {
    const obj11 = { hasNameplate: tmp35, canUnpin: tmp29.canPin };
    let tmp53Result4 = closure_19(tmp28(18884), obj11);
  } else {
    tmp53Result4 = null;
    if (tmp27) {
      const obj12 = { hasNameplate: tmp35 };
      tmp53Result4 = closure_19(tmp28(18886), obj12);
    }
  }
  const items13 = [tmp53Result4, closure_19(YouBarNotificationsButtonDefault, { hasNameplate: null != nameplate })];
  obj10.children = items13;
  items12[3] = closure_20(ref, obj10);
  obj5.children = items12;
  const children = [closure_20(_modDef1660.View, obj5)];
  let tmp53Result6 = isMobileRTCV2Enabled;
  if (isMobileRTCV2Enabled) {
    const obj13 = { style: null, pointerEvents: "none", collapsable: false, children: null };
    const items15 = [tmp.dockRimRow, memo, animatedStyle];
    obj13.style = items15;
    if (tmp53Result5) {
      const obj14 = { style: tmp.dockRim };
      tmp53Result5 = closure_19(tmp28(13535), obj14);
    }
    obj13.children = tmp53Result5;
    tmp53Result6 = closure_19(tmp28(1660).View, obj13);
  }
  children[1] = tmp53Result6;
  return closure_20(closure_21, { children });
});
let obj4 = {
  flex: 1,
  marginRight: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.modules.mobile.YOU_BAR_BORDER_RADIUS,
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/YouBar.tsx");

export default noop.memo(function YouBarThemed() {
  items = [ClientThemesBackgroundStore];
  const stateFromStores = initialize.useStateFromStores(items, () => gradientPreset.gradientPreset);
  const obj2 = { gradient: stateFromStores, children: null };
  const items1 = [
    closure_1_19(YouBarFloatingShadeDefault, {}),
    closure_1_19(closure_27, {}),
    closure_1_19(ConnectionBannerDefault, {}),
  ];
  obj2.children = items1;
  return nativeID(native.ThemeContextProvider, obj2);
});
