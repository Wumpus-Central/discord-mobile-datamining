// discord_app/modules/quests/native/QuestDock/QuestDock.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import MonitoringAgentDefault from "../../../monitoring/MonitoringAgent.tsx";
import MetricEvents from "../../../../../discord_common/js/shared/shared-constants/MetricEvents.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import AdCreativeType from "../../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import useStateFromSharedValueDefault from "../../../reanimated/native/useStateFromSharedValue.tsx";
import hooks_QuestHooks from "../../hooks/QuestHooks.tsx";
import QuestActionCreators from "../../QuestActionCreators.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import QuestRewardUtils from "../../utils/QuestRewardUtils.tsx";
import ThemeContextProvider_RootThemeContextProvider from "../../../../design/components/ThemeContextProvider/native/RootThemeContextProvider.native.tsx";
import QuestContentImpressionTracker from "../QuestContentImpressionTracker.native.tsx";
import QuestDockGestureContext from "QuestDockGestureContext.tsx";
import QuestDockVisibilityContextDefault from "QuestDockVisibilityContext.tsx";
import useQuestDockAnimatedBorderRadiusDefault from "useQuestDockAnimatedBorderRadius.tsx";
import QuestDockGestureDetectorDefault from "QuestDockGestureDetector.tsx";
import QuestDockContentCollapsedDefault from "QuestDockContentCollapsed.tsx";
import QuestDockContentExpandedDefault from "QuestDockContentExpanded.tsx";
import QuestDockDragHandleDefault from "QuestDockDragHandle.tsx";
import QuestBarExpandRateV1Experiment from "../../experiments/QuestBarExpandRateV1Experiment.tsx";
import QuestDockBountyHeaderDefault from "QuestDockBountyHeader.tsx";
import QuestDockBountyBodyDefault from "QuestDockBountyBody.tsx";
import QuestDockBountyBackgroundDefault from "QuestDockBountyBackground.tsx";
import QuestDockPlayableHeaderDefault from "QuestDockPlayableHeader.tsx";
import QuestDockPlayableBodyDefault from "QuestDockPlayableBody.tsx";
import QuestDockPlayableBackgroundDefault from "QuestDockPlayableBackground.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import QuestDockStore from "QuestDockStore.tsx";

require = fn;
function QuestDockWithGestureAnimation(arg0) {
  ({ layoutVariant, withAndroidOffscreenAlphaCompositingWorkaround } = arg0);
  let isAndroidResult = undefined !== withAndroidOffscreenAlphaCompositingWorkaround;
  ({ backgroundColor, expandedHeight, collapsedContent, expandedContent, backgroundContent } = arg0);
  if (isAndroidResult) {
    isAndroidResult = withAndroidOffscreenAlphaCompositingWorkaround;
  }
  if (isAndroidResult) {
    isAndroidResult = require("PlatformUtils").isAndroid();
    let obj = require("PlatformUtils");
  }
  let str = "fixed";
  if ("flush" === layoutVariant) {
    str = "content";
  }
  let str2 = "overlay";
  if ("flush" === layoutVariant) {
    str2 = "default";
  }
  const questDockCreative = require("QuestDockCreativeContext").useQuestDockCreative();
  const obj2 = require("QuestDockCreativeContext");
  const questDockAdCreativeId = require("AdCreativeUtils").getQuestDockAdCreativeId(questDockCreative);
  _require = questDockAdCreativeId;
  let obj3 = require("AdCreativeUtils");
  const questDockExpandHandler = require("QuestDockHooks").useQuestDockExpandHandler(questDockCreative);
  const tmp10 = closure_30();
  const context = noop.useContext(require("QuestDockGestureContext").QuestDockGestureContext);
  ({ questDockWrapperSpecs, activeQuestDockMode, windowDimensions } = context);
  const context1 = noop.useContext(
    require("QuestDockExternalCoordinationContext").QuestDockExternalCoordinationContext,
  );
  const setRestingQuestDockMode = context1.setRestingQuestDockMode;
  dependencyMap = setRestingQuestDockMode;
  items = [setRestingQuestDockMode, questDockAdCreativeId];
  const id = noop.useId();
  const callback = noop.useCallback(() => {
    _undefined2(QuestDockMode.COLLAPSED, c0);
  }, items);
  const isVisibleToUser = noop.useContext(QuestDockVisibilityContextDefault).isVisibleToUser;
  const MobileQuestDockClosedStateExperiment =
    require("MobileQuestDockClosedStateExperiment").MobileQuestDockClosedStateExperiment;
  const obj4 = require("QuestDockHooks");
  const obj6 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const questDockDismissalReset = require("QuestDockHooks").useQuestDockDismissalReset({
    autoCloseEnabled: MobileQuestDockClosedStateExperiment.useConfig(obj6, { autoTrackExposure: isVisibleToUser })
      .autoCloseEnabled,
    creativeId: questDockAdCreativeId,
  });
  obj7 = require("QuestDockHooks");
  const questDockModeAnimatedReaction = require("QuestDockHooks").useQuestDockModeAnimatedReaction();
  const obj8 = require("QuestDockHooks");
  const isScreenReaderEnabled = require("useIsScreenReaderEnabled").useIsScreenReaderEnabled();
  const obj9 = require("useIsScreenReaderEnabled");
  const items1 = [closure_31, context1.restingQuestDockMode, closure_28];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items1;
  class QuestDockTsx1 {
    constructor() {
      return closure_0.get() === closure_1;
    }
  }
  const items2 = [tmp21, tmp22];
  QuestDockTsx1.__closure = items2;
  QuestDockTsx1.__workletHash = 2264714263765;
  QuestDockTsx1.__initData = tmp20;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(QuestDockTsx1);
  const tmp24 = useStateFromSharedValueDefault(derivedValue);
  const obj10 = require("../../../../../_runtime/metro/01662__.js");
  const items3 = [closure_32, activeQuestDockMode, closure_28];
  _require = undefined;
  importDefault = undefined;
  [tmp25, tmp26, tmp27] = items3;
  class QuestDockTsx2 {
    constructor() {
      return closure_0.get() === closure_1;
    }
  }
  const items4 = [tmp26, tmp27];
  QuestDockTsx2.__closure = items4;
  QuestDockTsx2.__workletHash = 9407165374294;
  QuestDockTsx2.__initData = tmp25;
  const derivedValue1 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(QuestDockTsx2);
  const tmp29 = useStateFromSharedValueDefault(derivedValue1) && isVisibleToUser;
  const items5 = [tmp29];
  const effect = obj5.useEffect(() => {
    if (c3) {
      const result = QuestActionCreators.updateQuestDockExpandedOnScreen({ isExpandedOnScreen: true });
      return () => backgroundColor(_undefined2[25]).updateQuestDockExpandedOnScreen({ isExpandedOnScreen: false });
    }
  }, items5);
  const tmp5Result = require("../../../../../_runtime/metro/01662__.js");
  const youBarTotalHeight = require("useYouBarTotalHeight").useYouBarTotalHeight();
  const tmp5Result11 = require("useYouBarTotalHeight");
  const token = require("useToken").useToken(tmp15(575).modules.mobile.QUEST_DOCK_BORDER_RADIUS);
  const tmp33 = useQuestDockAnimatedBorderRadiusDefault(token);
  const tmp5Result12 = require("useToken");
  const items6 = [
    closure_33,
    backgroundColor,
    require("spring/spring").withSpring,
    tmp33,
    closure_16,
    questDockWrapperSpecs,
    closure_15,
    require("QuestDockUtils").roundToNearestPixel,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43] = items6;
  class QuestDockTsx3 {
    constructor() {
      size = {
        backgroundColor: closure_0,
        borderBottomRightRadius: closure_1(closure_2.get(), closure_3),
        borderBottomLeftRadius: closure_1(closure_2.get(), closure_3),
        height: closure_4.get().height,
        width: closure_4.get().width,
        opacity: closure_1(1, closure_5),
        transform: null,
      };
      obj1 = { translateX: closure_1(closure_4.get().x + -1 * closure_6(closure_4.get().width / 2), closure_5) };
      items = [,];
      items[0] = obj1;
      obj4 = { translateY: closure_1(closure_4.get().y, closure_5) };
      items[1] = obj4;
      size.transform = items;
      return size;
    }
  }
  const items7 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43];
  QuestDockTsx3.__closure = items7;
  QuestDockTsx3.__workletHash = 6773388487365;
  QuestDockTsx3.__initData = tmp36;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestDockTsx3);
  const tmp5Result13 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  c4 = sharedValue;
  const tmp5Result14 = require("../../../../../_runtime/metro/01662__.js");
  const items8 = [
    closure_34,
    require("spring/spring").withSpring,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    sharedValue,
    require("springPresets").springStandard,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp46, tmp47, tmp48, tmp49, tmp50] = items8;
  class QuestDockTsx4 {
    constructor() {
      obj = { transform: null };
      obj1 = { scale: closure_0(closure_1(closure_2.get(), [1, 0], [1, 1]), closure_3) };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items9 = [tmp47, tmp48, tmp49, tmp50];
  QuestDockTsx4.__closure = items9;
  QuestDockTsx4.__workletHash = 8862471858418;
  QuestDockTsx4.__initData = tmp46;
  const items10 = [setRestingQuestDockMode, questDockAdCreativeId, questDockExpandHandler];
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestDockTsx4);
  const items11 = [sharedValue];
  const callback1 = obj5.useCallback(() => {
    _undefined2(QuestDockMode.EXPANDED, c0);
    _undefined();
  }, items10);
  const items12 = [sharedValue];
  const callback2 = obj5.useCallback(() => {
    const result = _undefined3.set(1);
  }, items11);
  const callback3 = obj5.useCallback(() => {
    const result = _undefined3.set(0);
  }, items12);
  const tmp5Result15 = require("../../../../../_runtime/metro/01662__.js");
  const items13 = [
    closure_35,
    require("spring/spring").withSpring,
    activeQuestDockMode,
    closure_28,
    closure_15,
    windowDimensions,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60] = items13;
  class QuestDockTsx5 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (closure_1.get() === closure_2) {
        num = 1;
      }
      obj = { opacity: tmp(num, closure_3), height: closure_4.get().height };
      return obj;
    }
  }
  const items14 = [tmp56, tmp57, tmp58, tmp59, tmp60];
  QuestDockTsx5.__closure = items14;
  QuestDockTsx5.__workletHash = 17445413535248;
  QuestDockTsx5.__initData = tmp55;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestDockTsx5);
  const tmp5Result16 = require("../../../../../_runtime/metro/01662__.js");
  const items15 = [closure_36, activeQuestDockMode, closure_28];
  _require = undefined;
  importDefault = undefined;
  [tmp62, tmp63, tmp64] = items15;
  class QuestDockTsx6 {
    constructor() {
      pointerEvents = "none";
      if (closure_0.get() === closure_1) {
        pointerEvents = "auto";
      }
      return { pointerEvents };
    }
  }
  const items16 = [tmp63, tmp64];
  QuestDockTsx6.__closure = items16;
  QuestDockTsx6.__workletHash = 10449400228010;
  QuestDockTsx6.__initData = tmp62;
  const animatedProps = require("../../../../../_runtime/metro/01662__.js").useAnimatedProps(QuestDockTsx6);
  const tmp5Result17 = require("../../../../../_runtime/metro/01662__.js");
  const items17 = [closure_37, questDockWrapperSpecs, windowDimensions, useSafeAreaInsetsDefault().top];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp66, tmp67, tmp68, tmp69] = items17;
  class QuestDockTsx7 {
    constructor() {
      value = closure_0.get();
      return closure_1.get().height - closure_2 - value.height;
    }
  }
  const items18 = [tmp67, tmp68, tmp69];
  QuestDockTsx7.__closure = items18;
  QuestDockTsx7.__workletHash = 15515676447867;
  QuestDockTsx7.__initData = tmp66;
  const derivedValue2 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(QuestDockTsx7);
  const tmp5Result18 = require("../../../../../_runtime/metro/01662__.js");
  const tmp71 = useStateFromSharedValueDefault(derivedValue2);
  const items19 = [
    closure_38,
    require("spring/spring").withSpring,
    activeQuestDockMode,
    closure_27,
    closure_29,
    closure_15,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp72, tmp73, tmp74, tmp75, tmp76, tmp77] = items19;
  class QuestDockTsx8 {
    constructor() {
      obj = closure_1;
      tmp = closure_0;
      if (closure_1.get() === closure_2) {
        num = 0;
      } else {
        tmp2 = closure_3;
        num = 1;
      }
      obj1 = { opacity: tmp(num, closure_4) };
      return obj1;
    }
  }
  const items20 = [tmp73, tmp74, tmp75, tmp76, tmp77];
  QuestDockTsx8.__closure = items20;
  QuestDockTsx8.__workletHash = 11633836061202;
  QuestDockTsx8.__initData = tmp72;
  const animatedStyle3 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestDockTsx8);
  const tmp5Result19 = require("../../../../../_runtime/metro/01662__.js");
  const items21 = [
    closure_39,
    "insetHeader" === layoutVariant,
    activeQuestDockMode,
    closure_28,
    closure_17,
    token,
    tmp33,
    require("spring/spring").withSpring,
    closure_16,
    closure_19,
    questDockWrapperSpecs,
    closure_18,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  noop = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  [tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90] = items21;
  class QuestDockTsx9 {
    constructor() {
      tmp = closure_0;
      if (closure_0) {
        tmp2 = closure_1;
        tmp3 = closure_2;
        if (closure_1.get() === closure_2) {
          tmp4 = closure_3;
        }
        size = {
          borderTopLeftRadius: null,
          borderTopRightRadius: null,
          borderBottomLeftRadius: null,
          borderBottomRightRadius: null,
          opacity: null,
          height: null,
          width: null,
          transform: null,
          borderBottomWidth: null,
        };
        size.borderTopLeftRadius = tmp4;
        if (tmp) {
          tmp5 = closure_1;
          tmp6 = closure_2;
          if (closure_1.get() === closure_2) {
            tmp7 = closure_3;
          }
          size.borderTopRightRadius = tmp7;
          if (tmp) {
            tmp8 = closure_1;
            tmp9 = closure_2;
            if (closure_1.get() === closure_2) {
              value1 = closure_3;
            }
            size.borderBottomLeftRadius = value1;
            if (tmp) {
              tmp12 = closure_1;
              tmp13 = closure_2;
              if (closure_1.get() === closure_2) {
                value = closure_3;
              }
              size.borderBottomRightRadius = value;
              tmp16 = closure_6;
              obj2 = closure_1;
              tmp17 = closure_2;
              num = 1;
              num2 = 1;
              if (closure_1.get() === closure_2) {
                num2 = 0;
              }
              tmp18 = closure_7;
              size.opacity = tmp16(num2, closure_7);
              if (obj2.get() === tmp17) {
                if (tmp) {
                  height = closure_8;
                }
                size.height = height;
                if (obj2.get() === tmp17) {
                  if (tmp) {
                    tmp21 = closure_9;
                    tmp22 = closure_10;
                    num3 = 2;
                    width = closure_9.get().width - 2 * closure_10;
                  }
                  size.width = width;
                  num4 = 0;
                  num5 = 0;
                  if (tmp) {
                    num6 = 0;
                    if (obj2.get() === tmp17) {
                      num6 = closure_10;
                    }
                    num5 = tmp16(num6, tmp18);
                  }
                  obj1 = { translateX: null };
                  obj1.translateX = num5;
                  items = [,];
                  items[0] = obj1;
                  num7 = 0;
                  if (tmp) {
                    num8 = 0;
                    if (obj2.get() === tmp17) {
                      num8 = closure_10;
                    }
                    num7 = tmp16(num8, tmp18);
                  }
                  obj5 = { translateY: null };
                  obj5.translateY = num7;
                  items[1] = obj5;
                  size.transform = items;
                  tmp23 = closure_5;
                  num9 = 0;
                  if (closure_5.get() > 0) {
                    num9 = 1;
                  }
                  size.borderBottomWidth = num9;
                  return size;
                }
                tmp20 = closure_9;
                width = closure_9.get().width;
              }
              tmp19 = closure_9;
              height = closure_9.get().height;
            }
            tmp14 = closure_5;
            value = closure_5.get();
          }
          tmp10 = closure_5;
          value1 = closure_5.get();
        }
        tmp7 = closure_4;
      }
      tmp4 = closure_4;
      return;
    }
  }
  const items22 = [tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90];
  QuestDockTsx9.__closure = items22;
  QuestDockTsx9.__workletHash = 16025438669463;
  QuestDockTsx9.__initData = tmp79;
  const items23 = [tmp10.wrapper];
  let gestureWrapper = isScreenReaderEnabled;
  const animatedStyle4 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestDockTsx9);
  if (isScreenReaderEnabled) {
    gestureWrapper = tmp10.gestureWrapper;
  }
  const obj11 = { style: items23, pointerEvents: "box-none", children: null };
  items23[1] = gestureWrapper;
  let gestureWrapper2 = isScreenReaderEnabled;
  if (isScreenReaderEnabled) {
    gestureWrapper2 = tmp10.gestureWrapper;
  }
  const obj12 = { style: null, pointerEvents: "box-none", children: null };
  const items24 = [gestureWrapper2, animatedStyle1];
  obj12.style = items24;
  const tmp5Result20 = require("../../../../../_runtime/metro/01662__.js");
  const obj13 = {
    nativeID: id,
    accessible: false,
    accessibilityViewIsModal: null,
    onAccessibilityEscape: null,
    style: null,
    layout: null,
    children: null,
  };
  let tmp97 = isScreenReaderEnabled;
  if (tmp97) {
    tmp97 = tmp24;
  }
  obj13.accessibilityViewIsModal = tmp97;
  obj13.onAccessibilityEscape = callback;
  const items25 = [
    tmp10.questDockWrapper,
    { bottom: youBarTotalHeight - tmp10.questDockHeaderBorder.borderWidth },
    animatedStyle,
  ];
  obj13.style = items25;
  obj13.layout = require("QuestDockUtils").dimensionsLayoutTransition;
  const obj14 = {
    style: tmp10.nestedPressable,
    onPressIn: callback2,
    onPressOut: callback3,
    onPress: callback1,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityHint: null,
  };
  let str3 = "auto";
  let str4 = "auto";
  if (tmp24) {
    str4 = "none";
  }
  obj14.pointerEvents = str4;
  obj14.accessibilityElementsHidden = tmp24;
  if (tmp24) {
    str3 = "no-hide-descendants";
  }
  obj14.importantForAccessibility = str3;
  const intl = tmp5(1114).intl;
  obj14.accessibilityLabel = intl.string(require("util").t.rjVPdM);
  let str5 = "";
  if (!tmp24) {
    const intl2 = tmp5(1114).intl;
    str5 = intl2.string(tmp5(1114).t.n0MlOB);
  }
  const obj15 = { children: null };
  const obj16 = { children: null };
  obj14.accessibilityHint = str5;
  const items26 = [closure_24(c9, obj14), , ,];
  const obj17 = { style: null, layout: require("QuestDockUtils").dimensionsLayoutTransition, pointerEvents: "none" };
  const items27 = [tmp10.questDockHeaderBorder, animatedStyle4];
  obj17.style = items27;
  items26[1] = closure_24(_modDef1662.View, obj17);
  const obj18 = { style: null, needsOffscreenAlphaCompositing: isAndroidResult, children: null };
  const items28 = [tmp10.questDockContentWrapper, animatedStyle3];
  obj18.style = items28;
  const obj19 = { style: tmp10.questDockContentWrapper, pointerEvents: "box-none", children: null };
  const items29 = [
    closure_24(QuestDockContentCollapsedDefault, {
      hideOnExpand: "flush" === layoutVariant,
      children: collapsedContent,
    }),
    closure_24(QuestDockContentExpandedDefault, { expandedHeightMode: str, expandedHeight, children: expandedContent }),
  ];
  obj19.children = items29;
  const items30 = [closure_25(c8, obj19), backgroundContent];
  obj18.children = items30;
  items26[2] = closure_25(_modDef1662.View, obj18);
  items26[3] = closure_24(QuestDockDragHandleDefault, { isExpanded: tmp24, variant: str2 });
  obj13.children = items26;
  obj16.children = closure_25(require("AccessibilityView").AccessibilityViewAnimated, obj13);
  obj12.children = closure_24(QuestDockGestureDetectorDefault, obj16);
  obj11.children = closure_24(_modDef1662.View, obj12);
  const items31 = [closure_24(c8, obj11)];
  const obj20 = {
    style: animatedStyle2,
    animatedProps,
    children: closure_24(require("Backdrop").Backdrop, {
      onDismiss: callback,
      accessibleDismissStyle: { height: tmp71 },
    }),
  };
  items31[1] = closure_24(_modDef1662.View, obj20);
  obj15.children = items31;
  return closure_25(closure_26, obj15);
}
function QuestDockModeChangeTracker(mode) {
  const tmp = _objectWithoutProperties(mode, closure_3);
  const obj2 = { mode: mode.mode };
  const merged = Object.assign(tmp);
  obj2.questContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
  obj2.sourceQuestContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
  const questBarOrDockModeChangeTracking = hooks_QuestHooks.useQuestBarOrDockModeChangeTracking(obj2);
  return null;
}
function QuestBarRenderedTriggerPointWrapper() {
  const effect = noop.useEffect(() => {
    const QuestBarRenderedTriggerPoint = require("QuestBarRenderedTriggerPoint").QuestBarRenderedTriggerPoint;
    QuestBarRenderedTriggerPoint.trigger();
  }, []);
  return null;
}
function QuestDockWithEntranceAnimation(adCreativeType) {
  ({ renderModeChangeTracker: c0, adCreativeId } = adCreativeType);
  importDefault = adCreativeId;
  adCreativeType = adCreativeType.adCreativeType;
  ({
    backgroundImageUrl,
    iconUrl,
    layoutVariant: c3,
    theme: asyncGeneratorStep,
    backgroundColor: _slicedToArray,
    expandedHeight: _objectWithoutProperties,
    collapsedContent: noop,
    expandedContent: closure_8,
    backgroundContent: closure_9,
    withAndroidOffscreenAlphaCompositingWorkaround: closure_10,
  } = adCreativeType);
  ({ renderImpressionTracker, trackAssetLoadingFailure } = adCreativeType);
  const context = noop.useContext(QuestDockVisibilityContextDefault);
  ({ isRendered, isVisibleToUser } = context);
  items = [closure_12];
  const items1 = [adCreativeId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => QuestDockStore.getPrevRestingQuestDockMode(c1),
    items1,
  );
  closure_12 = _slicedToArray(
    noop.useState(() => performance.now()),
    1,
  )[0];
  noop.useRef(false);
  let obj2 = require("initialize");
  const tmp6 = closure_43();
  [tmp8, QuestsExperimentLocations] = noop.useState({ width: 0, height: 0 });
  const tmp7 = _slicedToArray(noop.useState({ width: 0, height: 0 }), 2);
  const isEligibleForQuests = require("QuestsEligibility").getIsEligibleForQuests();
  let obj3 = require("QuestsEligibility");
  let result = require("QuestDockUtils").isQuestDockBillableVisible(isVisibleToUser, stateFromStores);
  let obj4 = require("QuestDockUtils");
  const items2 = [closure_46, require("spring/spring").withSpring, isRendered, obj7, tmp8.height];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15] = items2;
  class QuestDockTsx10 {
    constructor() {
      tmp = closure_0;
      num = 0;
      tmp2 = closure_1;
      if (closure_1) {
        num = 1;
      }
      obj = { opacity: tmp(num, closure_2, "animate-always"), transform: null };
      tmp3 = closure_2;
      num2 = 0;
      if (!tmp2) {
        num2 = closure_3;
      }
      obj1 = { translateY: tmp(num2, tmp3) };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp12, tmp13, tmp14, tmp15];
  QuestDockTsx10.__closure = items3;
  QuestDockTsx10.__workletHash = 11643885627783;
  QuestDockTsx10.__initData = tmp11;
  closure_129_6 = undefined;
  closure_129_0 = adCreativeId;
  closure_129_1 = adCreativeType;
  closure_129_2 = backgroundImageUrl;
  closure_129_3 = iconUrl;
  closure_129_4 = trackAssetLoadingFailure;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestDockTsx10);
  [first, closure_129_6] = noop.useState(constants.PENDING);
  closure_129_5 = first;
  closure_129_7 = noop.useEffectEvent((arg0) => {
    if (theme != null) {
      tmp(arg0);
    }
  });
  const items4 = [backgroundImageUrl, iconUrl];
  const effect = noop.useEffect(() => {
    function prefetchWithErrorReporting(arg0) {
      const self = this;
      const apply = closure_1.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    closure_1 = async function _prefetchWithErrorReporting(arg0) {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp3;
              closure_1 = tmp7;
              closure_129_0 = closure_0;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj4 = { value: closure_2_10.prefetch(closure_0), done: false };
              return obj4;
            }
          } else if (1 === tmp7) {
            c4 = 0;
            collapsedContent(closure_129_0);
            c6 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            c6 = 3;
            return { value: true, done: true };
          }
        } catch (tmp16) {
          closure_3 = tmp16;
          if (tmp4 === c4) {
            c6 = tmp2;
            throw tmp16;
          } else {
            c5 = tmp;
          }
        }
      }
    };
    closure_2 = async function _preloadQuestDockAssets() {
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
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              items = [];
              if (null != c2) {
                items.push(prefetchWithErrorReporting(tmp24));
              }
              if (null != c3) {
                items.push(prefetchWithErrorReporting(tmp15));
              }
              c2 = 1;
              c3 = 1;
              const obj4 = { value: Promise.all(items), done: false };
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
            if (closure_128_0.every((item) => true === item)) {
              let FAILED = constants.SUCCEEDED;
            } else {
              FAILED = constants.FAILED;
            }
            expandedHeight(FAILED);
            c3 = 3;
          }
        } catch (tmp19) {
          c3 = tmp;
          throw tmp19;
        }
      }
    };
    (function preloadQuestDockAssets() {
      const self = this;
      const apply = closure_2.apply;
      if (typeof apply === "unknown") {
        HermesBuiltin.applyArguments(self);
      } else {
        apply(self, arguments);
      }
    })();
  }, items4);
  const items5 = [first, adCreativeId, adCreativeType];
  const effect1 = noop.useEffect(() => {
    if (backgroundColor === constants.FAILED) {
      const obj2 = { name: MetricEvents.MetricEvents.QUEST_CONTENT_RENDERING_FAILURE, tags: null };
      const _HermesInternal = HermesInternal;
      items = ["ad_creative_id:" + c0, , ,];
      const _HermesInternal2 = HermesInternal;
      items[1] = "ad_creative_type:" + AdCreativeType.AdCreativeType[c1];
      const obj = MonitoringAgentDefault;
      const _HermesInternal3 = HermesInternal;
      items[2] = "quest_content:" + AnalyticsTypes.getQuestContentName(QuestTypes.QuestContent.QUEST_BAR_MOBILE);
      items[3] = "reason:asset_loading_error";
      obj2.tags = items;
      obj.increment(obj2);
    }
  }, items5);
  let tmp22 = !isEligibleForQuests;
  if (isEligibleForQuests) {
    tmp22 = first !== constants.SUCCEEDED;
  }
  closure_15 = tmp22;
  const items6 = [tmp22];
  const effect2 = noop.useEffect(() => {
    let result = QuestActionCreators.updateQuestDockVisibilityEligibility({ isEligibleToBeVisible: !closure_15 });
    return () => {
      const result = _undefined(closure_1_2[25]).updateQuestDockVisibilityEligibility({ isEligibleToBeVisible: false });
    };
  }, items6);
  let tmp24 = null;
  if (!tmp22) {
    const obj6 = { pointerEvents: "box-none", style: null, onLayout: null, children: null };
    const items7 = [tmp6.wrapperAnimated, animatedStyle];
    obj6.style = items7;
    obj6.onLayout = function onLayout(height) {
      const size = { height: height.nativeEvent.layout.height, width: height.nativeEvent.layout.width };
      QuestsExperimentLocations(size);
      if (!ref.current) {
        tmp2.current = true;
        const _Math = Math;
        if (Math.random() < 0.1) {
          const _Math2 = Math;
          const _performance = performance;
          const rounded = Math.round(performance.now() - closure_12);
          const obj = { name: MetricEvents.MetricEvents.QUEST_BAR_MOBILE_TIME_TO_FIRST_PAINT, tags: null };
          const _HermesInternal = HermesInternal;
          items = ["ad_creative_id:" + c1];
          const _HermesInternal2 = HermesInternal;
          items[1] = "ad_creative_type:" + AdCreativeType.AdCreativeType[c2];
          obj.tags = items;
          MonitoringAgentDefault.distribution(obj, rounded);
        }
      }
    };
    obj7 = {
      children() {
        const obj = { children: null };
        items = [_undefined({ mode: stateFromStores }), set(QuestBarRenderedTriggerPointWrapper, {})];
        const obj3 = { expandedHeight, creativeId, children: null };
        const obj4 = { theme, children: null };
        const obj5 = {
          enabled: null != theme,
          children: set(QuestDockWithGestureAnimation, {
            backgroundColor,
            layoutVariant,
            expandedHeight,
            collapsedContent,
            expandedContent,
            backgroundContent,
            withAndroidOffscreenAlphaCompositingWorkaround: closure_1_10,
          }),
        };
        obj4.children = set(ThemeContextProvider_RootThemeContextProvider.DisableCustomTheme, obj5);
        obj3.children = set(native.ThemeContextProvider, obj4);
        items[2] = set(QuestDockGestureContext.QuestDockGestureContextProvider, obj3);
        obj.children = items;
        return closure_2_25(closure_2_26, obj);
      },
      overrideVisibility: result,
    };
    obj6.children = renderImpressionTracker(obj7);
    tmp24 = closure_24(_modDef1662.View, obj6);
  }
  return tmp24;
}
class QuestDockQuestContent {
  constructor(arg0) {
    quest = global.quest;
    obj = closure_0(closure_2[47]);
    items = [];
    items[0] = closure_11;
    stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
    obj2 = closure_0(closure_2[51]);
    questOrbRewardQuantityForUser = obj2.getQuestOrbRewardQuantityForUser(quest.config, stateFromStores);
    if (null != questOrbRewardQuantityForUser) {
      tmp6 = jsx;
      tmp7 = ExpandRateV1ExperimentEligibleQuestDockQuestContent;
      obj1 = { quest: null, orbCount: null };
      obj1.quest = quest;
      obj1.orbCount = questOrbRewardQuantityForUser;
      tmp5 = jsx(ExpandRateV1ExperimentEligibleQuestDockQuestContent, obj1, quest.id);
    } else {
      tmp3 = jsx;
      tmp4 = QuestDockQuestContentWithAssets;
      obj5 = { quest: null };
      obj5.quest = quest;
      tmp5 = jsx(QuestDockQuestContentWithAssets, obj5);
    }
    return tmp5;
  }
}
function ExpandRateV1ExperimentEligibleQuestDockQuestContent(arg0) {
  ({ quest, orbCount } = arg0);
  const questBarExpandRateV1Config = QuestBarExpandRateV1Experiment.useQuestBarExpandRateV1Config(
    QuestsExperimentLocations.QUESTS_BAR_MOBILE,
  );
  return set(QuestDockQuestContentWithAssets, {
    quest,
    squareAsset: questBarExpandRateV1Config.squareAsset,
    rewardMessage: questBarExpandRateV1Config.rewardMessage,
    orbCount,
  });
}
function QuestDockQuestContentWithAssets(quest) {
  quest = quest.quest;
  let str = quest.squareAsset;
  if (str === undefined) {
    str = "default";
  }
  let str2 = quest.rewardMessage;
  if (str2 === undefined) {
    str2 = "generic";
  }
  const onImpression = quest(9931).useQuestBarImpressionSurvey(quest);
  const obj = quest(9931);
  const questDockAppThemedBackgroundColor = quest(17677).useQuestDockAppThemedBackgroundColor();
  const obj2 = quest(17677);
  const obj3 = quest(17674);
  const userStatus = quest.userStatus;
  let enrolledAt;
  const questGameLogotypeAssetUrl = quest(17674).useQuestGameLogotypeAssetUrl(quest);
  if (userStatus != null) {
    enrolledAt = userStatus.enrolledAt;
  }
  let DARK;
  if (null == enrolledAt) {
    DARK = ThemeTypes.DARK;
  }
  let url = questGameLogotypeAssetUrl;
  if ("advertiser" === str) {
    url = tmp(10047).getQuestAsset(quest, tmp(10047).QuestAssetType.GAME_TILE, ThemeTypes.DARK).url;
    const tmpResult = tmp(10047);
  }
  const obj5 = { quest, children: null };
  const obj6 = {
    adCreativeId: quest.id,
    adCreativeType: quest(6278).AdCreativeType.QUEST,
    backgroundImageUrl: obj3.useQuestDockHeroAsset(quest).staticUrl,
    iconUrl: url,
    trackAssetLoadingFailure(asset_id) {
      AnalyticsUtilsDefault.track(AnalyticEvents.QUEST_ASSET_LOADING_FAILURE, {
        quest_id: quest.id,
        source: QuestsExperimentLocations.QUESTS_BAR_MOBILE,
        asset_id,
      });
    },
    layoutVariant: null,
    theme: null,
    backgroundColor: null,
    expandedHeight: null,
    collapsedContent: null,
    expandedContent: null,
    backgroundContent: null,
    renderImpressionTracker: null,
    renderModeChangeTracker: null,
  };
  let str3 = "insetHeader";
  if (null != enrolledAt) {
    str3 = "flush";
  }
  obj6.layoutVariant = str3;
  obj6.theme = DARK;
  obj6.backgroundColor = questDockAppThemedBackgroundColor;
  obj6.expandedHeight = expandedHeight;
  if (null != enrolledAt) {
    let tmp10Result = closure_24(tmp12(17789), {});
    let tmp14 = tmp12;
  } else {
    obj7 = { squareAsset: str, rewardMessage: str2, orbCount: quest.orbCount };
    tmp10Result = closure_24(tmp12(17790), obj7);
    tmp14 = tmp12;
  }
  obj6.collapsedContent = tmp10Result;
  obj6.expandedContent = closure_24(tmp14(null != enrolledAt ? 17800 : 17801), {});
  let tmp10Result2 = null;
  if (null == enrolledAt) {
    tmp10Result2 = closure_24(tmp14(17806), {});
  }
  obj6.backgroundContent = tmp10Result2;
  obj6.renderImpressionTracker = function renderImpressionTracker(arg0) {
    ({ children, overrideVisibility } = arg0);
    return set(QuestContentImpressionTracker.BillableAdPlacementImpressionTrackerNative, {
      questOrQuests: quest,
      overrideVisibility,
      questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      onImpression,
      children,
    });
  };
  obj6.renderModeChangeTracker = function renderModeChangeTracker(mode) {
    return set(QuestDockModeChangeTracker, { questId: quest.id, mode: mode.mode });
  };
  obj5.children = closure_24(QuestDockWithEntranceAnimation, obj6);
  return closure_24(quest(17714).QuestDockQuestProvider, obj5);
}
function QuestDockBountyContent(bounty) {
  bounty = bounty.bounty;
  const bountyPreviewImageUrl = bounty(17677).useBountyPreviewImageUrl(bounty);
  let obj = bounty(17677);
  const questDockAppThemedBackgroundColor = bounty(17677).useQuestDockAppThemedBackgroundColor();
  const obj2 = bounty(17677);
  const questDockBountySmokeCollapsedPlaceholderUrl = bounty(17810).getQuestDockBountySmokeCollapsedPlaceholderUrl();
  const obj4 = { bounty, children: null };
  const obj3 = bounty(17810);
  obj4.children = closure_24(QuestDockWithEntranceAnimation, {
    adCreativeId: bounty.id,
    adCreativeType: bounty(6278).AdCreativeType.BOUNTY,
    backgroundImageUrl: questDockBountySmokeCollapsedPlaceholderUrl,
    iconUrl: bounty.productIcon,
    trackAssetLoadingFailure(asset_id) {
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.AD_ASSET_LOADING_FAILURE, {
        source: QuestsExperimentLocations.QUESTS_BAR_MOBILE,
        ad_creative_id: bounty.id,
        ad_creative_type: AdCreativeType.AdCreativeType.BOUNTY,
        asset_id,
      });
    },
    layoutVariant: "insetHeader",
    theme: ThemeTypes.DARK,
    backgroundColor: questDockAppThemedBackgroundColor,
    expandedHeight: expandedHeight2,
    collapsedContent: closure_24(QuestDockBountyHeaderDefault, {}),
    expandedContent: closure_24(QuestDockBountyBodyDefault, {}),
    backgroundContent: closure_24(QuestDockBountyBackgroundDefault, { previewImageUrl: bountyPreviewImageUrl }),
    withAndroidOffscreenAlphaCompositingWorkaround: true,
    renderImpressionTracker(arg0) {
      ({ children, overrideVisibility } = arg0);
      return set(QuestContentImpressionTracker.BillableAdPlacementImpressionTrackerNative, {
        adContentId: bounty.id,
        adCreativeType: AdCreativeType.AdCreativeType.BOUNTY,
        overrideVisibility,
        questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        children,
      });
    },
    renderModeChangeTracker(mode) {
      return set(QuestDockModeChangeTracker, {
        adCreativeType: AdCreativeType.AdCreativeType.BOUNTY,
        adContentId: bounty.id,
        mode: mode.mode,
      });
    },
  });
  return closure_24(bounty(17714).QuestDockBountyProvider, obj4);
}
function QuestDockPlayableContent(playable) {
  playable = playable.playable;
  const bountyPreviewImageUrl = playable(17677).useBountyPreviewImageUrl(playable);
  let obj = playable(17677);
  const questDockAppThemedBackgroundColor = playable(17677).useQuestDockAppThemedBackgroundColor();
  const obj2 = playable(17677);
  const questDockBountySmokeCollapsedPlaceholderUrl = playable(17810).getQuestDockBountySmokeCollapsedPlaceholderUrl();
  const obj4 = { playable, children: null };
  const obj3 = playable(17810);
  obj4.children = closure_24(QuestDockWithEntranceAnimation, {
    adCreativeId: playable.id,
    adCreativeType: playable(6278).AdCreativeType.PLAYABLE,
    backgroundImageUrl: questDockBountySmokeCollapsedPlaceholderUrl,
    iconUrl: playable.productIcon,
    trackAssetLoadingFailure(asset_id) {
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.AD_ASSET_LOADING_FAILURE, {
        source: QuestsExperimentLocations.QUESTS_BAR_MOBILE,
        ad_creative_id: playable.id,
        ad_creative_type: AdCreativeType.AdCreativeType.PLAYABLE,
        asset_id,
      });
    },
    layoutVariant: "insetHeader",
    theme: ThemeTypes.DARK,
    backgroundColor: questDockAppThemedBackgroundColor,
    expandedHeight: expandedHeight2,
    collapsedContent: closure_24(QuestDockPlayableHeaderDefault, {}),
    expandedContent: closure_24(QuestDockPlayableBodyDefault, {}),
    backgroundContent: closure_24(QuestDockPlayableBackgroundDefault, { previewImageUrl: bountyPreviewImageUrl }),
    withAndroidOffscreenAlphaCompositingWorkaround: true,
    renderImpressionTracker(arg0) {
      ({ children, overrideVisibility } = arg0);
      return set(QuestContentImpressionTracker.BillableAdPlacementImpressionTrackerNative, {
        adContentId: playable.id,
        adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE,
        overrideVisibility,
        questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        children,
      });
    },
    renderModeChangeTracker(mode) {
      return set(QuestDockModeChangeTracker, {
        adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE,
        adContentId: playable.id,
        mode: mode.mode,
      });
    },
  });
  return closure_24(playable(17714).QuestDockPlayableProvider, obj4);
}
let closure_3 = ["mode"];
get_ActivityIndicator = fn(17);
({ View: closure_8, StyleSheet, Pressable: closure_9, Image: closure_10 } = get_ActivityIndicator);
const QuestConstants = fn(6271);
const QuestDockMode = QuestConstants.QuestDockMode;
const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
const QuestDockConstants = fn(17680);
({
  QUEST_DOCK_MODE_CHANGE_PHYSICS: closure_15,
  QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED: closure_16,
  QUEST_DOCK_CONTENT_BORDER_RADII: closure_17,
  QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED: closure_18,
  QUEST_DOCK_COLLAPSED_HEIGHT: closure_19,
  QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT: closure_20,
  QUEST_DOCK_PORTRAIT_MEDIA_EXPANDED_HEIGHT: closure_21,
} = QuestDockConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const ThemeTypes = fn(1082).ThemeTypes;
const jsxProd = fn(21);
({ jsx: closure_24, jsxs: closure_25, Fragment: closure_26 } = jsxProd);
({ CLOSED: closure_27, EXPANDED: closure_28, SOFT_DISMISSED: closure_29 } = QuestDockMode);
let createStyles = fn(5398);
let obj = {
  wrapper: { position: "absolute", left: "50%", bottom: 0, zIndex: 1 },
  gestureWrapper: null,
  questDockWrapper: null,
  questDockContentWrapper: null,
  questDockHeaderBorder: null,
  nestedPressable: null,
};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj.gestureWrapper = {};
const rect = {
  position: "absolute",
  bottom: 0,
  left: "50%",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.modules.mobile.QUEST_DOCK_BORDER_RADIUS,
  zIndex: 1,
};
obj.questDockWrapper = rect;
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.justifyContent = "flex-end";
obj4.zIndex = 4;
obj.questDockContentWrapper = obj4;
let obj5 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj5.bottom = undefined;
obj5.right = undefined;
obj5.borderWidth = 1;
obj5.borderColor = nativeDefault.colors.BORDER_MUTED;
obj5.zIndex = 5;
obj.questDockHeaderBorder = obj5;
let obj6 = {};
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj6.zIndex = 6;
obj.nestedPressable = obj6;
let closure_30 = createStyles.createStyles(obj);
let closure_31 = {
  code: "(function QuestDockTsx1(){let[restingQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;return restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED;})",
};
let closure_32 = {
  code: "(function QuestDockTsx2(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;return activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED;})",
};
let closure_33 = {
  code: "(function QuestDockTsx3(){let[backgroundColor,withSpring,bottomBorderRadius,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED,questDockWrapperSpecs,QUEST_DOCK_MODE_CHANGE_PHYSICS,roundToNearestPixel]=this.__closure;return{backgroundColor:backgroundColor,borderBottomRightRadius:withSpring(bottomBorderRadius.get(),QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED),borderBottomLeftRadius:withSpring(bottomBorderRadius.get(),QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED),height:questDockWrapperSpecs.get().height,width:questDockWrapperSpecs.get().width,opacity:withSpring(1,QUEST_DOCK_MODE_CHANGE_PHYSICS),transform:[{translateX:withSpring(questDockWrapperSpecs.get().x+roundToNearestPixel(questDockWrapperSpecs.get().width/2)*-1,QUEST_DOCK_MODE_CHANGE_PHYSICS)},{translateY:withSpring(questDockWrapperSpecs.get().y,QUEST_DOCK_MODE_CHANGE_PHYSICS)}]};})",
};
let closure_34 = {
  code: "(function QuestDockTsx4(){let[withSpring,interpolate,isPressed,springStandard]=this.__closure;return{transform:[{scale:withSpring(interpolate(isPressed.get(),[1,0],[1,1]),springStandard)}]};})",
};
let closure_35 = {
  code: "(function QuestDockTsx5(){let[withSpring,activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_MODE_CHANGE_PHYSICS,windowDimensions]=this.__closure;return{opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?1:0,QUEST_DOCK_MODE_CHANGE_PHYSICS),height:windowDimensions.get().height};})",
};
let closure_36 = {
  code: "(function QuestDockTsx6(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;return{pointerEvents:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?'auto':'none'};})",
};
let closure_37 = {
  code: "(function QuestDockTsx7(){let[questDockWrapperSpecs,windowDimensions,safeAreaTop]=this.__closure;const specs=questDockWrapperSpecs.get();const windowHeight=windowDimensions.get().height;return windowHeight-safeAreaTop-specs.height;})",
};
let closure_38 = {
  code: "(function QuestDockTsx8(){let[withSpring,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED||activeQuestDockMode.get()===QUEST_DOCK_MODE_SOFT_DISMISSED?0:1,QUEST_DOCK_MODE_CHANGE_PHYSICS)};})",
};
let closure_39 = {
  code: "(function QuestDockTsx9(){let[hasInsetHeaderTile,activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_CONTENT_BORDER_RADII,questDockBorderRadius,bottomBorderRadius,withSpring,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED,QUEST_DOCK_COLLAPSED_HEIGHT,questDockWrapperSpecs,QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED]=this.__closure;return{borderTopLeftRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:questDockBorderRadius,borderTopRightRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:questDockBorderRadius,borderBottomLeftRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:bottomBorderRadius.get(),borderBottomRightRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:bottomBorderRadius.get(),opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?0:1,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED),height:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?hasInsetHeaderTile?QUEST_DOCK_COLLAPSED_HEIGHT:questDockWrapperSpecs.get().height:questDockWrapperSpecs.get().height,width:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED&&hasInsetHeaderTile?questDockWrapperSpecs.get().width-QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED*2:questDockWrapperSpecs.get().width,transform:[{translateX:hasInsetHeaderTile?withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED:0,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED):0},{translateY:hasInsetHeaderTile?withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED:0,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED):0}],borderBottomWidth:bottomBorderRadius.get()>0?1:0};})",
};
createStyles = fn(5398);
let closure_43 = createStyles.createStyles(() => ({
  wrapperAnimated: { position: "absolute", bottom: 0, padding: 0, width: "100%" },
}));
let obj7 = {};
const merged4 = Object.assign(fn(5942).SUBTLE_SPRING);
obj7.overshootClamping = true;
obj7.damping = 54;
const constants = { PENDING: "pending", SUCCEEDED: "succeeded", FAILED: "failed" };
let closure_46 = {
  code: "(function QuestDockTsx10(){let[withSpring,isRendered,ENTRANCE_ANIMATION_SPING_CONFIG,componentHeight]=this.__closure;return{opacity:withSpring(isRendered?1:0,ENTRANCE_ANIMATION_SPING_CONFIG,'animate-always'),transform:[{translateY:withSpring(isRendered?0:componentHeight,ENTRANCE_ANIMATION_SPING_CONFIG)}]};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDock.tsx");

export default noop.memo(function QuestDockWithVisibilityContext() {
  mobileQuestDock = mobileQuestDock(isMobileQuestDockVisibleToUser[53]).useMobileQuestDock();
  let obj = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  const isMobileQuestDockRenderedBase = mobileQuestDock(
    isMobileQuestDockVisibleToUser[53],
  ).useIsMobileQuestDockRenderedBase(mobileQuestDock);
  let obj2 = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  isMobileQuestDockVisibleToUser = mobileQuestDock(
    isMobileQuestDockVisibleToUser[53],
  ).useIsMobileQuestDockVisibleToUser(mobileQuestDock, isMobileQuestDockRenderedBase);
  items = [isMobileQuestDockRenderedBase, isMobileQuestDockVisibleToUser];
  const memo = noop.useMemo(
    () => ({ isRendered: isMobileQuestDockRenderedBase, isVisibleToUser: isMobileQuestDockVisibleToUser }),
    items,
  );
  let obj3 = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  const tmp7Result = isMobileQuestDockRenderedBase(isMobileQuestDockVisibleToUser[69])(
    mobileQuestDock(isMobileQuestDockVisibleToUser[41]).AdPlacement.MOBILE_HOME_DOCK_AREA,
  );
  const tmp9 = isMobileQuestDockRenderedBase(isMobileQuestDockVisibleToUser[70])();
  const tmp10 = !tmp9;
  const tmp7 = isMobileQuestDockRenderedBase(isMobileQuestDockVisibleToUser[69]);
  const items1 = [mobileQuestDock];
  const isMobileQuestDockVisibleToUser1 = mobileQuestDock(
    isMobileQuestDockVisibleToUser[53],
  ).useIsMobileQuestDockVisibleToUser(mobileQuestDock, tmp10);
  const memo1 = noop.useMemo(() => {
    const type = mobileQuestDock.type;
    if (AdCreativeType.AdCreativeType.BOUNTY === type) {
      const obj2 = { bounty: mobileQuestDock.bounty };
      return set(QuestDockBountyContent, obj2);
    } else if (AdCreativeType.AdCreativeType.PLAYABLE === type) {
      const obj3 = { playable: mobileQuestDock.playable };
      return set(QuestDockPlayableContent, obj3);
    } else if (AdCreativeType.AdCreativeType.QUEST === type) {
      const obj = { quest: mobileQuestDock.quest };
      return set(QuestDockQuestContent, obj);
    } else if (AdCreativeType.AdCreativeType.NO_FILL === type) {
      return null;
    }
  }, items1);
  if (mobileQuestDock.type === mobileQuestDock(isMobileQuestDockVisibleToUser[45]).AdCreativeType.NO_FILL) {
    let tmp16 = null;
    if (null != tmp7Result) {
      tmp16 = null;
      if (!tmp9) {
        const obj5 = { noFillDecision: tmp7Result, visible: isMobileQuestDockVisibleToUser1 };
        tmp16 = closure_24(tmp6(tmp[71]), obj5, tmp7Result.decisionId);
      }
    }
    let tmp14 = tmp16;
  } else {
    const obj6 = { value: memo, children: memo1 };
    tmp14 = closure_24(tmp6(tmp[20]).Provider, obj6);
  }
  return tmp14;
});
export { QuestDockQuestContent };
