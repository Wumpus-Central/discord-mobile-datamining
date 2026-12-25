// discord_app/modules/quests/native/QuestDock/QuestDockHooks.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import setAccessibilityFocus from "../../../a11y/native/setAccessibilityFocus.android.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import ClientThemesOverrides from "../../../client_themes/native/ClientThemesOverrides.tsx";
import captureAdUserAction from "../../../ads/analytics/captureAdUserAction.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import captureAdUserActionTypes from "../../../ads/analytics/captureAdUserActionTypes.tsx";
import AssetUtils from "../../lib/AssetUtils.tsx";
import cheapWorkletShallowEqual from "../../../reanimated/native/cheapWorkletShallowEqual.tsx";
import useSafeAreaInsetsSharedValueDefault from "../../../safe_area/useSafeAreaInsetsSharedValue.native.tsx";
import QuestDockUtils from "QuestDockUtils.tsx";
import QuestDockGestureContext from "QuestDockGestureContext.tsx";
import useYouBarMargins from "../../../main_tabs_v2/native/you_bar/hooks/useYouBarMargins.tsx";
import QuestDockExternalCoordinationContext from "QuestDockExternalCoordinationContext.tsx";
import useYouBarTotalHeight from "../../../main_tabs_v2/native/you_bar/hooks/useYouBarTotalHeight.tsx";
import AdCreativeUtils from "../../../ads/utils/AdCreativeUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import QuestDockStore from "QuestDockStore.tsx";

const require = globalThis.__r;

require = fn;
function useActionSheetPressHandler(bountyCreative, stack, arg2) {
  _require = bountyCreative;
  closure_1 = stack;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let QUEST_BAR_MOBILE = obj.surfaceId;
  if (QUEST_BAR_MOBILE === undefined) {
    QUEST_BAR_MOBILE = require("QuestTypes").QuestContent.QUEST_BAR_MOBILE;
  }
  let QUEST_BAR_MOBILE2 = obj.sourceQuestContent;
  if (QUEST_BAR_MOBILE2 === undefined) {
    QUEST_BAR_MOBILE2 = require("QuestTypes").QuestContent.QUEST_BAR_MOBILE;
  }
  const onClose = obj.onClose;
  const onNavigateAway = obj.onNavigateAway;
  const questImpressionId = require("ContentImpressionTrackerHooks").useQuestImpressionId();
  items = [bountyCreative, questImpressionId, stack, QUEST_BAR_MOBILE, QUEST_BAR_MOBILE2, onClose, onNavigateAway];
  return onClose.useCallback(() => {
    const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL };
    const obj = captureAdUserAction;
    const merged = Object.assign(AdCreativeUtils.getCreativeAnalyticsParams(creative));
    obj2.questContentCTA = AnalyticsTypes.QuestContentCTA.OPEN_CONTEXT_MENU;
    obj2.surfaceId = QUEST_BAR_MOBILE;
    obj2.sourceQuestContent = QUEST_BAR_MOBILE2;
    obj2.impressionId = questImpressionId;
    obj.captureAdUserAction(obj2);
    ActionSheetActionCreatorsDefault.openLazy(
      asyncRequireImpl(17689, dependencyMap.paths),
      "QuestDockContextMenuActionSheet",
      { creative, impressionId: questImpressionId, onClose, onNavigateAway },
      closure_1,
    );
  }, items);
}
const QuestConstants = fn(6271);
({ DEFAULT_PORTRAIT_ASPECT_RATIO: closure_6, QuestDockMode } = QuestConstants);
const QuestDockConstants = fn(17680);
({
  QUEST_DOCK_CLOSED_HEIGHT: closure_8,
  QUEST_DOCK_COLLAPSED_HEIGHT: closure_9,
  QUEST_DOCK_EXTERNAL_OFFSET_CLOSED: closure_10,
  QUEST_DOCK_EXTERNAL_OFFSET_COLLAPSED_WITH_YOU_BAR: closure_11,
  QUEST_DOCK_EXTERNAL_OFFSET_EXPANDED_WITH_YOU_BAR: closure_12,
  QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED: map1,
} = QuestDockConstants);
({
  CLOSED: closure_14,
  COLLAPSED: closure_15,
  EXPANDED: closure_16,
  RESET_TO_PREVIOUS: closure_17,
  SOFT_DISMISSED: closure_18,
} = QuestDockMode);
let closure_19 = {
  code: "(function QuestDockHooksTsx1(){let[restingQuestDockMode,minExpandedContentHeight,windowDimensions,safeArea,youBarHorizontalMargin]=this.__closure;return{restingQuestDockMode:restingQuestDockMode.get(),minExpandedContentHeight:minExpandedContentHeight.get(),windowWidth:windowDimensions.get().width,windowHeight:windowDimensions.get().height,safeArea:safeArea.get(),youBarHorizontalMargin:youBarHorizontalMargin};})",
};
let closure_20 = {
  code: "(function QuestDockHooksTsx2(props,previous){let[cheapWorkletShallowEqual,QUEST_DOCK_MODE_RESET_TO_PREVIOUS,scheduleOnRN,setRestingQuestDockMode,QUEST_DOCK_MODE_COLLAPSED,questDockWrapperSpecs,getQuestDockCollapsedWidth,youBarHorizontalMargin,QUEST_DOCK_COLLAPSED_HEIGHT,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,getQuestDockClosedWidth,QUEST_DOCK_CLOSED_HEIGHT,QUEST_DOCK_MODE_EXPANDED,getQuestDockExpandedHeightLimits,youBarHeight,QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,getQuestDockExpandedWidth]=this.__closure;var _previous$restingQues;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{restingQuestDockMode:restingQuestDockMode,minExpandedContentHeight:minExpandedContentHeight,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea}=props;switch(restingQuestDockMode){case QUEST_DOCK_MODE_RESET_TO_PREVIOUS:if((previous===null||previous===void 0?void 0:previous.restingQuestDockMode)===QUEST_DOCK_MODE_RESET_TO_PREVIOUS)return;scheduleOnRN(setRestingQuestDockMode,(_previous$restingQues=previous===null||previous===void 0?void 0:previous.restingQuestDockMode)!==null&&_previous$restingQues!==void 0?_previous$restingQues:QUEST_DOCK_MODE_COLLAPSED);return;case QUEST_DOCK_MODE_COLLAPSED:questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:0,width:getQuestDockCollapsedWidth(windowWidth,safeArea.left,safeArea.right,youBarHorizontalMargin),height:QUEST_DOCK_COLLAPSED_HEIGHT});activeQuestDockMode.set(QUEST_DOCK_MODE_COLLAPSED);break;case QUEST_DOCK_MODE_CLOSED:case QUEST_DOCK_MODE_SOFT_DISMISSED:questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:0,width:getQuestDockClosedWidth(windowWidth,safeArea.left,safeArea.right,youBarHorizontalMargin),height:QUEST_DOCK_CLOSED_HEIGHT});activeQuestDockMode.set(restingQuestDockMode);break;case QUEST_DOCK_MODE_EXPANDED:const minContentHeight=minExpandedContentHeight;const{minHeight:minHeight,maxHeight:maxHeight}=getQuestDockExpandedHeightLimits(windowHeight,safeArea.top,minContentHeight);const heightMidpoint=(maxHeight+minHeight)/2;let height;if(questDockWrapperSpecs.get().height<=QUEST_DOCK_COLLAPSED_HEIGHT){height=maxHeight;}else if(previous!=null&&questDockWrapperSpecs.get().height===getQuestDockExpandedHeightLimits(previous.windowHeight,previous.safeArea.top,minContentHeight).maxHeight){height=maxHeight;}else if(questDockWrapperSpecs.get().height>=heightMidpoint){height=maxHeight;}else{height=maxHeight;}questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:youBarHeight>0?youBarHeight:QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,width:getQuestDockExpandedWidth(windowWidth,safeArea.left,safeArea.right),height:height});activeQuestDockMode.set(QUEST_DOCK_MODE_EXPANDED);break;}})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockHooks.tsx");

export function useIsQuestDockExpanded() {
  items = [QuestDockStore];
  return initialize.useStateFromStores(items, () => QuestDockStore.prevRestingQuestDockMode === constants.EXPANDED);
}
export function useQuestDockModeAnimatedReaction() {
  const context = noop.useContext(QuestDockGestureContext.QuestDockGestureContext);
  ({ questDockWrapperSpecs, windowDimensions, activeQuestDockMode, minExpandedContentHeight } = context);
  const context1 = noop.useContext(QuestDockExternalCoordinationContext.QuestDockExternalCoordinationContext);
  ({ restingQuestDockMode, setRestingQuestDockMode } = context1);
  let tmp5 = useSafeAreaInsetsSharedValueDefault();
  youBarHorizontalMargin = useYouBarMargins.useYouBarHorizontalMargin();
  const youBarTotalHeight = useYouBarTotalHeight.useYouBarTotalHeight();
  items = [closure_19, restingQuestDockMode, minExpandedContentHeight, windowDimensions, tmp5, youBarHorizontalMargin];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
  class QuestDockHooksTsx1 {
    constructor() {
      obj = {
        restingQuestDockMode: closure_0.get(),
        minExpandedContentHeight: closure_1.get(),
        windowWidth: closure_2.get().width,
        windowHeight: closure_2.get().height,
        safeArea: closure_3.get(),
        youBarHorizontalMargin: closure_4,
      };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10, tmp11, tmp12, tmp13];
  QuestDockHooksTsx1.__closure = items1;
  QuestDockHooksTsx1.__workletHash = 11315308449480;
  QuestDockHooksTsx1.__initData = tmp8;
  const items2 = [
    closure_20,
    cheapWorkletShallowEqual.cheapWorkletShallowEqual,
    closure_1_17,
    _mod1715.scheduleOnRN,
    setRestingQuestDockMode,
    colors,
    questDockWrapperSpecs,
    QuestDockUtils.getQuestDockCollapsedWidth,
    youBarHorizontalMargin,
    React6,
    activeQuestDockMode,
    gesture,
    collapsedCategories,
    QuestDockUtils.getQuestDockClosedWidth,
    height,
    closure_1_16,
    QuestDockUtils.getQuestDockExpandedHeightLimits,
    youBarTotalHeight,
    height2,
    QuestDockUtils.getQuestDockExpandedWidth,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  c17 = undefined;
  c18 = undefined;
  [
    tmp14,
    tmp15,
    tmp16,
    tmp17,
    tmp18,
    tmp19,
    tmp20,
    tmp21,
    tmp22,
    tmp23,
    tmp24,
    tmp25,
    tmp26,
    tmp27,
    tmp28,
    tmp29,
    tmp30,
    tmp31,
    tmp32,
    tmp33,
  ] = items2;
  class QuestDockHooksTsx2 {
    constructor(arg0, arg1) {
      tmp2 = arg1;
      tmp = closure_0;
      if (!tmp(arg0, tmp2)) {
        ({ restingQuestDockMode, minExpandedContentHeight, windowWidth, safeArea } = arg0);
        if (closure_1 === restingQuestDockMode) {
          restingQuestDockMode1 = undefined;
          if (arg1 != null) {
            restingQuestDockMode1 = arg1.restingQuestDockMode;
          }
          if (restingQuestDockMode1 === tmp4) {
            return;
          } else {
            restingQuestDockMode2 = undefined;
            tmp35 = closure_2;
            tmp36 = closure_3;
            if (arg1 != null) {
              restingQuestDockMode2 = arg1.restingQuestDockMode;
            }
            if (restingQuestDockMode2 == null) {
              restingQuestDockMode2 = closure_4;
            }
            tmp35Result = tmp35(tmp36, restingQuestDockMode2);
            return;
          }
        } else if (closure_4 === restingQuestDockMode) {
          tmp24 = closure_5;
          obj1 = {};
          tmp25 = obj1;
          merged = Object.assign(closure_5.get());
          num3 = 0;
          obj1.x = 0;
          obj1.y = 0;
          tmp27 = closure_6;
          tmp28 = closure_7;
          tmp29 = windowWidth;
          obj1.width = closure_6(windowWidth, safeArea.left, safeArea.right, closure_7);
          tmp30 = closure_8;
          obj1.height = closure_8;
          result = closure_5.set(obj1);
          tmp32 = closure_9;
          result1 = closure_9.set(tmp39);
        } else {
          tmp40 = closure_10;
          if (closure_10 !== restingQuestDockMode) {
            tmp41 = closure_11;
            if (closure_11 !== restingQuestDockMode) {
              if (closure_14 === restingQuestDockMode) {
                tmp43 = closure_15;
                tmp44 = closure_15(tmp3, safeArea.top, minExpandedContentHeight);
                minHeight = tmp44.minHeight;
                obj4 = closure_5;
                tmp45 = closure_8;
                tmp6 = closure_5.get().height <= closure_8;
                if (!tmp6) {
                  tmp5 = null != arg1;
                  if (tmp5) {
                    tmp5 =
                      obj4.get().height ===
                      tmp43(arg1.windowHeight, arg1.safeArea.top, minExpandedContentHeight).maxHeight;
                  }
                  tmp6 = tmp5;
                }
                if (!tmp6) {
                  height = obj4.get().height;
                }
                obj = {};
                tmp7 = obj;
                merged1 = Object.assign(obj4.get());
                num = 0;
                obj.x = 0;
                tmp9 = closure_16;
                if (closure_16 <= 0) {
                  tmp9 = closure_17;
                }
                obj.y = tmp9;
                tmp10 = closure_18;
                obj.width = closure_18(windowWidth, safeArea.left, safeArea.right);
                obj.height = tmp44.maxHeight;
                result2 = obj4.set(obj);
                tmp12 = closure_9;
                result3 = closure_9.set(tmp42);
              }
            }
          }
          tmp14 = closure_5;
          obj5 = {};
          tmp15 = obj5;
          merged2 = Object.assign(closure_5.get());
          num2 = 0;
          obj5.x = 0;
          obj5.y = 0;
          tmp17 = closure_12;
          tmp18 = closure_7;
          tmp19 = windowWidth;
          obj5.width = closure_12(windowWidth, safeArea.left, safeArea.right, closure_7);
          tmp20 = closure_13;
          obj5.height = closure_13;
          result4 = closure_5.set(obj5);
          tmp22 = closure_9;
          result5 = closure_9.set(restingQuestDockMode);
        }
      }
      return;
    }
  }
  const items3 = [
    tmp15,
    tmp16,
    tmp17,
    tmp18,
    tmp19,
    tmp20,
    tmp21,
    tmp22,
    tmp23,
    tmp24,
    tmp25,
    tmp26,
    tmp27,
    tmp28,
    tmp29,
    tmp30,
    tmp31,
    tmp32,
    tmp33,
  ];
  QuestDockHooksTsx2.__closure = items3;
  QuestDockHooksTsx2.__workletHash = 3169369818757;
  QuestDockHooksTsx2.__initData = tmp14;
  const animatedReaction = _mod1662.useAnimatedReaction(QuestDockHooksTsx1, QuestDockHooksTsx2);
}
export function useQuestDockExternalOffset() {
  items = [QuestDockStore];
  const tmp = _slicedToArray(
    first(504).useStateFromStoresArray(items, () => {
      items = [,];
      ({ prevRestingQuestDockMode: arr[0], isEligibleToBeVisible: arr[1] } = QuestDockStore);
      return items;
    }),
    2,
  );
  first = tmp[0];
  closure_1 = tmp3;
  const items1 = [tmp[1], first];
  return noop.useMemo(() => {
    if (closure_1) {
      if (QuestDockMode.COLLAPSED === first) {
        return closure_2_11;
      } else if (QuestDockMode.EXPANDED === first) {
        return application_id;
      } else {
        if (QuestDockMode.CLOSED !== first) {
          if (QuestDockMode.SOFT_DISMISSED !== first) {
            return 0;
          }
        }
        return refs;
      }
    } else {
      return 0;
    }
  }, items1);
}
export function useQuestDockDismissalReset(autoCloseEnabled) {
  autoCloseEnabled = autoCloseEnabled.autoCloseEnabled;
  const creativeId = autoCloseEnabled.creativeId;
  let restingQuestDockMode;
  let activeQuestDockMode;
  const context = activeQuestDockMode.useContext(
    autoCloseEnabled(restingQuestDockMode[7]).QuestDockExternalCoordinationContext,
  );
  restingQuestDockMode = context.restingQuestDockMode;
  const setRestingQuestDockMode = context.setRestingQuestDockMode;
  activeQuestDockMode = activeQuestDockMode.useContext(
    autoCloseEnabled(restingQuestDockMode[6]).QuestDockGestureContext,
  ).activeQuestDockMode;
  items = [setRestingQuestDockMode, restingQuestDockMode, activeQuestDockMode, autoCloseEnabled, creativeId];
  const effect = activeQuestDockMode.useEffect(() => {
    function maybeReset() {
      if (obj.isSoftDismissed(questDockSoftDismissedAt.getQuestDockSoftDismissedAt(creativeId))) {
        if (closure_1_2.get() !== constants.SOFT_DISMISSED) {
          setRestingQuestDockMode(tmp13.SOFT_DISMISSED, creativeId);
        }
      } else {
        let tmp3 = !closure_0;
        if (!closure_0) {
          tmp3 = closure_1_2.get() === constants.CLOSED;
        }
        let tmp8 = activeQuestDockMode.get() === constants.SOFT_DISMISSED;
        if (!tmp8) {
          tmp8 = closure_1_2.get() === constants.SOFT_DISMISSED;
        }
        if (!tmp3) {
          tmp3 = tmp8;
        }
        if (tmp3) {
          setRestingQuestDockMode(constants.COLLAPSED, creativeId);
        }
      }
      obj = autoCloseEnabled(restingQuestDockMode[14]);
    }
    maybeReset();
    const interval = setInterval(maybeReset, 5 * creativeId(restingQuestDockMode[15]).Millis.MINUTE);
    return () => {
      clearInterval(closure_0);
    };
  }, items);
}
export { useActionSheetPressHandler };
export function useActionSheetPressHandlerWithFocus(questCreative, stack, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const ref = noop.useRef(null);
  const obj2 = { onPress: null, menuButtonRef: null };
  const obj3 = {};
  const merged = Object.assign(obj);
  obj3.onClose = noop.useCallback(() => {
    const result = setAccessibilityFocus.setAccessibilityFocus({ ref, delay: 300 });
  }, []);
  obj2.onPress = useActionSheetPressHandler(questCreative, stack, obj3);
  obj2.menuButtonRef = ref;
  return obj2;
}
export function useQuestDockExpandHandler(questDockCreative) {
  _require = questDockCreative;
  const getQuestImpressionId = require("ContentImpressionTrackerHooks").useGetQuestImpressionId();
  items = [questDockCreative, getQuestImpressionId];
  return noop.useCallback(() => {
    const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL };
    const obj = captureAdUserAction;
    const merged = Object.assign(AdCreativeUtils.getCreativeAnalyticsParams(closure_0));
    obj2.questContentCTA = AnalyticsTypes.QuestContentCTA.EXPAND;
    obj2.surfaceId = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
    obj2.sourceQuestContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
    obj2.impressionId = getQuestImpressionId();
    obj.captureAdUserAction(obj2);
  }, items);
}
export function useBountyPreviewImageUrl(bounty) {
  const width = useWindowDimensionsDefault().width;
  const result = width / timestampProducer;
  if (null != bounty.imagePreview) {
    const size = { assetUrl: bounty.imagePreview, width, height: result };
    let scaledImageUrl = AssetUtils.getScaledImageUrl(size);
  } else {
    scaledImageUrl = null;
    if (null != bounty.videoPreview) {
      const size1 = { assetUrl: bounty.videoPreview, width, height: result };
      scaledImageUrl = AssetUtils.getScaledFirstFrameImageUrl(size1);
    }
  }
  return scaledImageUrl;
}
export function useQuestDockAppThemedBackgroundColor() {
  const gradientBottom = ClientThemesOverrides.useGradientBottom();
  let backgroundColor;
  const token = useToken.useToken(nativeDefault.colors.BACKGROUND_SURFACE_HIGH);
  if (gradientBottom != null) {
    backgroundColor = gradientBottom.backgroundColor;
  }
  if (backgroundColor == null) {
    backgroundColor = token;
  }
  return backgroundColor;
}
