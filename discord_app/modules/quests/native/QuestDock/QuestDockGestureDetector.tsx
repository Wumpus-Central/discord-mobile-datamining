// discord_app/modules/quests/native/QuestDock/QuestDockGestureDetector.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import LegacyBaseButton from "../../../../../_runtime/07189_LegacyBaseButton.js";
import useSafeAreaInsetsSharedValueDefault from "../../../safe_area/useSafeAreaInsetsSharedValue.native.tsx";
import QuestDockUtils from "QuestDockUtils.tsx";
import QuestDockVisibilityContextDefault from "QuestDockVisibilityContext.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function useQuestDockSwipeGesture() {
  const questDockCreative = require("QuestDockCreativeContext").useQuestDockCreative();
  const obj = require("QuestDockCreativeContext");
  const questDockAdCreativeId = require("AdCreativeUtils").getQuestDockAdCreativeId(questDockCreative);
  _require = questDockAdCreativeId;
  let obj2 = require("AdCreativeUtils");
  const questDockExpandHandler = require("QuestDockHooks").useQuestDockExpandHandler(questDockCreative);
  const context = noop.useContext(require("QuestDockGestureContext").QuestDockGestureContext);
  dependencyMap = questDockWrapperSpecs;
  const activeQuestDockMode = context.activeQuestDockMode;
  noop = activeQuestDockMode;
  const windowDimensions = context.windowDimensions;
  const minExpandedContentHeight = context.minExpandedContentHeight;
  const contentScrollOffset = context.contentScrollOffset;
  const panGestureRef = context.panGestureRef;
  const tmp7 = useSafeAreaInsetsSharedValueDefault();
  closure_8 = tmp7;
  const context1 = noop.useContext(
    require("QuestDockExternalCoordinationContext").QuestDockExternalCoordinationContext,
  );
  const restingQuestDockMode = context1.restingQuestDockMode;
  const setRestingQuestDockMode = context1.setRestingQuestDockMode;
  const questDockOffset = context1.questDockOffset;
  const isVisibleToUser = noop.useContext(QuestDockVisibilityContextDefault).isVisibleToUser;
  let obj3 = require("QuestDockHooks");
  let point = {
    absoluteX: 0,
    absoluteY: 0,
    x: 0,
    y: 0,
    height: 0,
    isDrawer: restingQuestDockMode.get() === windowDimensions.EXPANDED,
    active: false,
  };
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(point);
  const obj4 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const obj6 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(isVisibleToUser);
  let obj7 = require("../../../../../_runtime/metro/01662__.js");
  const token = require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  let obj8 = require("useToken");
  let sum = token + require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT);
  let obj9 = require("useToken");
  const sum1 = sum + require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_BOTTOM);
  const obj10 = require("useToken");
  const youBarTotalHeight = require("useYouBarTotalHeight").useYouBarTotalHeight();
  const obj11 = require("useYouBarTotalHeight");
  const youBarHorizontalMargin = require("useYouBarMargins").useYouBarHorizontalMargin();
  items = [isVisibleToUser, sharedValue2];
  const effect = noop.useEffect(() => {
    const result = sharedValue2.set(isVisibleToUser);
  }, items);
  let items1 = [
    restingQuestDockMode,
    sharedValue,
    tmp7,
    sharedValue1,
    windowDimensions,
    context.questDockWrapperSpecs,
    setRestingQuestDockMode,
    questDockAdCreativeId,
    activeQuestDockMode,
    minExpandedContentHeight,
    contentScrollOffset,
    panGestureRef,
    sum1,
    youBarTotalHeight,
    youBarHorizontalMargin,
    questDockOffset,
    questDockExpandHandler,
  ];
  const memo = noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const withRefResult = Gesture.Pan().withRef(panGestureRef);
    const manualActivationResult = Gesture.Pan().withRef(panGestureRef).manualActivation(false);
    let result = Gesture.Pan()
      .withRef(panGestureRef)
      .manualActivation(false)
      .maxPointers(1)
      .shouldCancelWhenOutside(false);
    items = [closure_26, sharedValue1, sharedValue, c2, restingQuestDockMode, experimental_accessibilityOrder];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
    class QuestDockGestureDetectorTsx1 {
      constructor(arg0) {
        result = closure_0.set(0);
        point = {
          absoluteX: arg0.changedTouches[0].absoluteX,
          absoluteY: arg0.changedTouches[0].absoluteY,
          x: closure_2.get().x,
          y: closure_2.get().y,
          height: closure_2.get().height,
          isDrawer: closure_3.get() === closure_4,
          active: false,
        };
        result1 = closure_1.set(point);
        return;
      }
    }
    const items1 = [tmp9, tmp10, tmp11, tmp12, tmp13];
    QuestDockGestureDetectorTsx1.__closure = items1;
    QuestDockGestureDetectorTsx1.__workletHash = 9670673514750;
    QuestDockGestureDetectorTsx1.__initData = tmp8;
    const maxPointersResult = Gesture.Pan().withRef(panGestureRef).manualActivation(false).maxPointers(1);
    const items2 = [
      closure_27,
      BEGAN,
      sharedValue,
      sharedValue1,
      state,
      contentScrollOffset,
      restingQuestDockMode,
      QuestDockMode,
      windowDimensions,
      sum1,
      closure_2_17,
      experimental_accessibilityOrder,
      nativeID2,
      React5,
      React6,
      nativeID,
      c2,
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
    [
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
    class QuestDockGestureDetectorTsx2 {
      constructor(arg0, arg1) {
        if (arg0.state === closure_0) {
          obj3 = closure_1;
          if (!closure_1.get().active) {
            tmp = closure_2;
            num = 1;
            result = closure_2.set(closure_2.get() + 1);
            tmp3 = closure_3;
            first = arg0.changedTouches[0];
            absoluteY = first.absoluteY;
            tmp4 = closure_2.get() <= closure_3;
            diff = obj3.get().absoluteY - absoluteY;
            tmp7 = globalThis;
            _Math = Math;
            absolute = Math.abs(diff);
            tmp9 = closure_4;
            value = closure_4.get();
            obj = closure_5;
            tmp12 = closure_6;
            tmp13 = null;
            tmp14 = null != value;
            value1 = closure_5.get();
            tmp15 = closure_7;
            tmp16 = closure_8;
            if (value1 === closure_6.EXPANDED) {
              if (tmp14) {
                if (obj3.get().absoluteY > closure_7.get().height - obj3.get().height + closure_8) {
                  if (tmp14) {
                    num2 = 0;
                    if (value <= 0) {
                      tmp36 = closure_9;
                    }
                    tmp34 = arg1;
                    failResult = arg1.fail();
                  }
                }
              }
            }
            tmp17 = closure_10;
            tmp18 = obj.get() === closure_10 && tmp4;
            if (tmp18) {
              num3 = 0;
              tmp18 = diff >= 0;
            }
            if (!tmp18) {
              tmp20 = obj.get() === closure_11;
              tmp19 = closure_11;
              if (tmp20) {
                tmp21 = closure_12;
                tmp20 = diff > closure_12;
              }
              if (!tmp20) {
                tmp22 = obj.get() === tmp17;
                if (tmp22) {
                  tmp23 = diff < -closure_12 || diff > closure_12;
                  tmp22 = tmp23;
                }
                tmp20 = tmp22;
              }
              if (!tmp20) {
                tmp24 = obj.get() === tmp19;
                if (tmp24) {
                  num4 = 0;
                  tmp24 = diff < 0;
                }
                if (tmp24) {
                  tmp25 = closure_13;
                  tmp24 = absolute > closure_13;
                }
                tmp20 = tmp24;
              }
              if (!tmp20) {
                tmp26 = closure_14;
                tmp27 = obj.get() === closure_14;
                if (tmp27) {
                  num5 = 0;
                  tmp27 = diff > 0;
                }
                if (tmp27) {
                  tmp28 = closure_13;
                  tmp27 = diff > closure_13;
                }
                tmp20 = tmp27;
              }
              if (!tmp20) {
                tmp29 = closure_14;
                tmp30 = obj.get() === closure_14;
                if (tmp30) {
                  num6 = 0;
                  tmp30 = diff < 0;
                }
                if (tmp30) {
                  tmp31 = closure_13;
                  tmp30 = absolute > closure_13;
                }
                tmp20 = tmp30;
              }
              if (tmp20) {
                point = {
                  absoluteX: null,
                  absoluteY: null,
                  x: null,
                  y: null,
                  height: null,
                  isDrawer: null,
                  active: true,
                };
                point.absoluteX = first.absoluteX;
                point.absoluteY = absoluteY;
                tmp32 = closure_15;
                point.x = closure_15.get().x;
                point.y = closure_15.get().y;
                point.height = closure_15.get().height;
                point.isDrawer = obj.get() === tmp17;
                result1 = obj3.set(point);
              }
            }
          }
        }
        return;
      }
    }
    const items3 = [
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
    QuestDockGestureDetectorTsx2.__closure = items3;
    QuestDockGestureDetectorTsx2.__workletHash = 14232622612765;
    QuestDockGestureDetectorTsx2.__initData = tmp17;
    const onTouchesDownResult = result.onTouchesDown(QuestDockGestureDetectorTsx1);
    const items4 = [
      closure_28,
      sharedValue,
      minExpandedContentHeight,
      c3,
      experimental_accessibilityOrder,
      closure_2_16,
      refs,
      c2,
      youBarTotalHeight,
      QuestDockUtils.getQuestDockExpandedWidth,
      windowDimensions,
      _undefined9,
      closure_2_11,
      nativeID,
      timestampProducer,
      colors,
      QuestDockUtils.getQuestDockClosedWidth,
      youBarHorizontalMargin,
      hasOwnProperty,
      gesture,
      questDockOffset,
      _mod1715.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      IMPACT_MEDIUM,
      metroImportDefault,
      QuestDockUtils.getQuestDockCollapsedWidth,
      nativeID2,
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
    c19 = undefined;
    c20 = undefined;
    c21 = undefined;
    c22 = undefined;
    c23 = undefined;
    c24 = undefined;
    c25 = undefined;
    [
      tmp35,
      tmp36,
      tmp37,
      tmp38,
      tmp39,
      tmp40,
      tmp41,
      tmp42,
      tmp43,
      tmp44,
      tmp45,
      tmp46,
      tmp47,
      tmp48,
      tmp49,
      tmp50,
      tmp51,
      tmp52,
      tmp53,
      tmp54,
      tmp55,
      tmp56,
      tmp57,
      tmp58,
      tmp59,
      tmp60,
      tmp61,
    ] = items4;
    class QuestDockGestureDetectorTsx3 {
      constructor(arg0) {
        obj = closure_0;
        diff = arg0.absoluteY - closure_0.get().absoluteY;
        obj2 = closure_1;
        value = closure_1.get();
        diff1 = closure_0.get().height - diff;
        tmp4 = diff1 > value;
        if (tmp4) {
          tmp5 = closure_2;
          tmp6 = closure_3;
          tmp4 = closure_2.get() === closure_3;
        }
        sum = diff1;
        if (tmp4) {
          tmp8 = closure_4;
          sum = value + (diff1 - value) * closure_4;
        }
        if (obj2.get() > 0) {
          tmp11 = globalThis;
          _Math = Math;
          tmp12 = closure_5;
          bound = Math.min(obj2.get(), closure_5);
          tmp9 = closure_5;
        } else {
          tmp9 = closure_5;
          bound = closure_5;
        }
        if (sum >= bound) {
          if (!obj.get().isDrawer) {
            obj1 = {};
            tmp55 = obj1;
            merged = Object.assign(obj.get());
            flag2 = true;
            obj1.isDrawer = true;
            result = obj.set(obj1);
          }
          obj10 = {};
          tmp58 = closure_6;
          tmp59 = obj10;
          merged1 = Object.assign(closure_6.get());
          obj10.x = 0;
          num5 = 0;
          if (closure_7 > 0) {
            num5 = closure_7;
          }
          obj10.y = num5;
          tmp61 = closure_8;
          tmp62 = closure_9;
          tmp63 = closure_10;
          obj10.width = closure_8(closure_9.get().width, closure_10.get().left, closure_10.get().right);
          tmp64 = globalThis;
          _Math4 = Math;
          obj10.height = Math.min(sum, closure_9.get().height);
          obj10.prevDeltaY = diff;
          result1 = closure_6.set(obj10);
          tmp66 = closure_2;
          tmp67 = closure_3;
          result2 = closure_2.set(closure_3);
        } else {
          tmp69 = closure_11;
          if (sum < closure_11) {
            obj6 = closure_2;
            if (closure_2.get() === closure_12) {
              tmp75 = globalThis;
              _Math5 = Math;
              num8 = 1;
              result3 = (1 - Math.min(sum, 0) / closure_13) * (closure_13 - sum);
              obj11 = {};
              tmp76 = closure_13;
              tmp78 = closure_6;
              tmp79 = obj11;
              merged2 = Object.assign(closure_6.get());
              obj11.x = 0;
              num3 = 0;
              if (0 < result3) {
                tmp43 = closure_14;
                num3 = result3 * closure_14;
              }
              obj11.y = num3;
              tmp45 = closure_9;
              tmp44 = closure_15;
              width2 = closure_9.get().width;
              tmp46 = closure_10;
              left2 = closure_10.get().left;
              right2 = closure_10.get().right;
              tmp47 = closure_7;
              num4 = 0;
              if (closure_7 > 0) {
                num4 = closure_16;
              }
              tmp48 = width2;
              tmp49 = left2;
              tmp50 = right2;
              tmp51 = num4;
              obj11.width = tmp44(width2, left2, right2, num4);
              tmp52 = sum;
              if (0 < result3) {
                tmp52 = tmp76;
              }
              obj11.height = tmp52;
              obj11.prevDeltaY = diff;
              result4 = closure_6.set(obj11);
              result5 = obj6.set(tmp42);
            }
          } else {
            tmp70 = closure_17;
            num6 = -1;
            tmp71 = closure_18;
            num7 = 1;
            result6 = -1 * (sum - closure_17) * (1 - sum / tmp9 / closure_18);
            tmp74 = closure_7;
            num = 0;
            tmp73 = closure_19;
            if (closure_7 > 0) {
              tmp13 = globalThis;
              _Math2 = Math;
              num = -Math.min(result6, 0);
            }
            result7 = closure_19.set(num);
            if (obj.get().isDrawer) {
              obj12 = {};
              tmp15 = obj12;
              merged3 = Object.assign(obj.get());
              flag = false;
              obj12.isDrawer = false;
              result8 = obj.set(obj12);
            }
            obj4 = closure_6;
            tmp18 = tmp70 !== closure_6.get().height;
            if (tmp18) {
              tmp19 = closure_2;
              tmp20 = closure_3;
              tmp18 = closure_2.get() !== closure_3;
            }
            if (tmp18) {
              tmp21 = closure_20;
              tmp22 = closure_21;
              tmp23 = closure_22;
              tmp24 = closure_20(closure_21, closure_22);
            }
            obj13 = {};
            tmp25 = obj13;
            merged4 = Object.assign(obj4.get());
            obj13.x = 0;
            tmp27 = closure_23;
            bound1 = result6;
            result9 = -1 * closure_23;
            if (tmp74 > 0) {
              tmp30 = globalThis;
              _Math3 = Math;
              bound1 = Math.min(result6, 0);
            }
            obj13.y = result9 + bound1;
            tmp32 = closure_9;
            tmp31 = closure_24;
            width = closure_9.get().width;
            tmp33 = closure_10;
            left = closure_10.get().left;
            right = closure_10.get().right;
            num2 = 0;
            if (tmp74 > 0) {
              num2 = closure_16;
            }
            tmp34 = width;
            tmp35 = left;
            tmp36 = right;
            tmp37 = num2;
            obj13.width = tmp31(width, left, right, num2);
            obj13.height = tmp70;
            obj13.prevDeltaY = diff;
            result10 = obj4.set(obj13);
            tmp39 = closure_2;
            tmp40 = closure_25;
            result11 = closure_2.set(closure_25);
          }
        }
        return;
      }
    }
    const items5 = [
      tmp36,
      tmp37,
      tmp38,
      tmp39,
      tmp40,
      tmp41,
      tmp42,
      tmp43,
      tmp44,
      tmp45,
      tmp46,
      tmp47,
      tmp48,
      tmp49,
      tmp50,
      tmp51,
      tmp52,
      tmp53,
      tmp54,
      tmp55,
      tmp56,
      tmp57,
      tmp58,
      tmp59,
      tmp60,
      tmp61,
    ];
    QuestDockGestureDetectorTsx3.__closure = items5;
    QuestDockGestureDetectorTsx3.__workletHash = 9807111089533;
    QuestDockGestureDetectorTsx3.__initData = tmp35;
    const onTouchesMoveResult = result
      .onTouchesDown(QuestDockGestureDetectorTsx1)
      .onTouchesMove(QuestDockGestureDetectorTsx2);
    const items6 = [
      closure_29,
      windowDimensions,
      application_id,
      restingQuestDockMode,
      experimental_accessibilityOrder,
      dependencyMap,
      sharedValue,
      nativeID2,
      closure_2_11,
      set,
      nativeID,
      _mod1715.scheduleOnRN,
      c1,
      setRestingQuestDockMode,
      c0,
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
    [tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76] = items6;
    class QuestDockGestureDetectorTsx4 {
      constructor(arg0) {
        velocityY = arg0.velocityY;
        diff = arg0.absoluteY - closure_0.get().height;
        absolute = Math.abs(velocityY);
        tmp4 = closure_1;
        if (absolute <= closure_1) {
          if (absolute < tmp4) {
            tmp5 = closure_5;
            tmp13 = closure_9;
            tmp14 = obj2.get() === closure_9;
            if (tmp14) {
              tmp15 = closure_3;
              tmp14 = tmp8 !== closure_3;
            }
            if (tmp14) {
              num3 = 0;
              tmp14 = diff < 0;
            }
            if (tmp14) {
              tmp16 = closure_7;
              tmp14 = tmp3 > closure_7;
            }
            if (tmp14) {
              tmp8 = closure_6;
            }
            tmp17 = closure_3;
            if (tmp8 === closure_3) {
              tmp18 = closure_10;
              tmp19 = closure_11;
              tmp20 = closure_10(closure_11);
            }
            tmp21 = closure_10;
            tmp22 = closure_12;
            tmp23 = closure_13;
            tmp24 = closure_10(closure_12, tmp8, closure_13);
            return;
          }
          obj = closure_2;
          tmp6 = closure_6;
          if (closure_2.get() !== closure_6) {
            if (velocityY <= tmp4) {
              num2 = 0;
              if (velocityY < 0) {
                if (absolute > tmp4) {
                  tmp9 = closure_9;
                  tmp8 = tmp6;
                }
              }
              if (obj.get() === tmp6) {
                tmp6 = closure_4;
              } else {
                tmp10 = closure_9;
              }
              tmp8 = tmp6;
            } else {
              tmp8 = tmp6;
            }
          } else {
            if (velocityY <= tmp4) {
              tmp7 = closure_7;
            }
            tmp8 = closure_8;
          }
          obj2 = obj;
        } else {
          num = 0;
        }
        tmp11 = closure_2;
        tmp12 = closure_3;
        if (closure_2.get() === closure_3) {
          tmp12 = closure_4;
        }
        tmp8 = tmp12;
        obj2 = tmp11;
        return;
      }
    }
    const items7 = [tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76];
    QuestDockGestureDetectorTsx4.__closure = items7;
    QuestDockGestureDetectorTsx4.__workletHash = 4355185567069;
    QuestDockGestureDetectorTsx4.__initData = tmp62;
    return result
      .onTouchesDown(QuestDockGestureDetectorTsx1)
      .onTouchesMove(QuestDockGestureDetectorTsx2)
      .onChange(QuestDockGestureDetectorTsx3)
      .onEnd(QuestDockGestureDetectorTsx4);
  }, items1);
  const obj12 = require("useYouBarMargins");
  let items2 = [closure_30, activeQuestDockMode, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  [tmp19, tmp20, tmp21] = items2;
  class QuestDockGestureDetectorTsx5 {
    constructor() {
      obj = { mode: closure_0.get(), isVisible: closure_1.get() };
      return obj;
    }
  }
  let items3 = [tmp20, tmp21];
  QuestDockGestureDetectorTsx5.__closure = items3;
  QuestDockGestureDetectorTsx5.__workletHash = 4342354480469;
  QuestDockGestureDetectorTsx5.__initData = tmp19;
  let items4 = [
    closure_31,
    closure_20,
    require("../../../../../_runtime/metro/01715__.js").scheduleOnRN,
    require("HapticUtils").triggerHapticFeedback,
    IMPACT_MEDIUM,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp22, tmp23, tmp24, tmp25, tmp26] = items4;
  class QuestDockGestureDetectorTsx6 {
    constructor(arg0, arg1) {
      mode = undefined;
      if (arg1 != null) {
        mode = arg1.mode;
      }
      isVisible = arg0.mode !== mode;
      if (isVisible) {
        tmp2 = closure_0;
        isVisible = arg0.mode !== closure_0;
      }
      if (isVisible) {
        mode1 = undefined;
        if (arg1 != null) {
          mode1 = arg1.mode;
        }
        tmp4 = closure_0;
        isVisible = mode1 !== closure_0;
      }
      if (isVisible) {
        isVisible = arg0.isVisible;
      }
      if (isVisible) {
        tmp5 = closure_1;
        tmp6 = closure_2;
        tmp7 = closure_3;
        tmp8 = closure_1(closure_2, closure_3);
      }
      return;
    }
  }
  let items5 = [tmp23, tmp24, tmp25, tmp26];
  QuestDockGestureDetectorTsx6.__closure = items5;
  QuestDockGestureDetectorTsx6.__workletHash = 138272050341;
  QuestDockGestureDetectorTsx6.__initData = tmp22;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    QuestDockGestureDetectorTsx5,
    QuestDockGestureDetectorTsx6,
  );
  return memo;
}
const QuestDockMode = fn(6271).QuestDockMode;
const QuestDockConstants = fn(17680);
({
  QUEST_DOCK_COLLAPSED_HEIGHT: hasOwnProperty,
  QUEST_DOCK_CLOSED_HEIGHT: closure_6,
  QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED: metroImportDefault,
  QUEST_DOCK_GESTURE_VERTICAL_DELTA_MINIMUM: closure_8,
  QUEST_DOCK_GESTURE_CLOSED_VERTICAL_DELTA_MINIMUM: closure_9,
  QUEST_DOCK_GESTURE_MODE_TRANSITION_HEIGHT: closure_10,
  QUEST_DOCK_GESTURE_MODE_CLOSED_TRANSITION_HEIGHT: closure_11,
  QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY: closure_12,
  QUEST_DOCK_GESTURE_TOUCH_MOVE_COUNT_THRESHOLD: map1,
  QUEST_DOCK_GESTURE_COLLAPSED_Y_OFFSET_FACTOR: closure_14,
  QUEST_DOCK_GESTURE_CLOSED_Y_OFFSET_FACTOR: closure_15,
  QUEST_DOCK_GESTURE_EXPANDED_EXCESS_HEIGHT_FACTOR: closure_16,
  QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD: closure_17,
} = QuestDockConstants);
const jsx = fn(21).jsx;
const IMPACT_MEDIUM = fn(5836).HapticFeedbackTypes.IMPACT_MEDIUM;
({
  CLOSED: closure_20,
  COLLAPSED: closure_21,
  EXPANDED: closure_22,
  RESET_TO_PREVIOUS: closure_23,
  SOFT_DISMISSED: closure_24,
} = QuestDockMode);
const BEGAN = fn(7189).State.BEGAN;
let closure_26 = {
  code: "(function QuestDockGestureDetectorTsx1(event){let[touchMoveCount,initialGestureOffset,questDockWrapperSpecs,restingQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;touchMoveCount.set(0);initialGestureOffset.set({absoluteX:event.changedTouches[0].absoluteX,absoluteY:event.changedTouches[0].absoluteY,x:questDockWrapperSpecs.get().x,y:questDockWrapperSpecs.get().y,height:questDockWrapperSpecs.get().height,isDrawer:restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED,active:false});})",
};
let closure_27 = {
  code: "(function QuestDockGestureDetectorTsx2(event,manager){let[GESTURE_STATE_BEGAN,initialGestureOffset,touchMoveCount,QUEST_DOCK_GESTURE_TOUCH_MOVE_COUNT_THRESHOLD,contentScrollOffset,restingQuestDockMode,QuestDockMode,windowDimensions,handleHeight,QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_MODE_COLLAPSED,QUEST_DOCK_GESTURE_VERTICAL_DELTA_MINIMUM,QUEST_DOCK_GESTURE_CLOSED_VERTICAL_DELTA_MINIMUM,QUEST_DOCK_MODE_CLOSED,questDockWrapperSpecs]=this.__closure;if(event.state!==GESTURE_STATE_BEGAN||initialGestureOffset.get().active){return;}touchMoveCount.set(touchMoveCount.get()+1);const isDragging=touchMoveCount.get()<=QUEST_DOCK_GESTURE_TOUCH_MOVE_COUNT_THRESHOLD;const{absoluteY:absoluteY,absoluteX:absoluteX}=event.changedTouches[0];const computed=initialGestureOffset.get().absoluteY-absoluteY;const computedAbsolute=Math.abs(computed);const scrollOffset=contentScrollOffset.get();const isExpanded=restingQuestDockMode.get()===QuestDockMode.EXPANDED;const isScrollable=scrollOffset!=null;const startedInScrollContent=initialGestureOffset.get().absoluteY>windowDimensions.get().height-initialGestureOffset.get().height+handleHeight;const contentWantsGesture=isScrollable&&(scrollOffset>0||computed>QUEST_DOCK_EXTERNAL_SCROLL_DELTA_THRESHOLD);if(isExpanded&&isScrollable&&startedInScrollContent&&contentWantsGesture){manager.fail();return;}if(restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED&&isDragging&&computed>=0){return;}if(restingQuestDockMode.get()===QUEST_DOCK_MODE_COLLAPSED&&computed>QUEST_DOCK_GESTURE_VERTICAL_DELTA_MINIMUM||restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED&&(computed<-QUEST_DOCK_GESTURE_VERTICAL_DELTA_MINIMUM||computed>QUEST_DOCK_GESTURE_VERTICAL_DELTA_MINIMUM)||restingQuestDockMode.get()===QUEST_DOCK_MODE_COLLAPSED&&computed<0&&computedAbsolute>QUEST_DOCK_GESTURE_CLOSED_VERTICAL_DELTA_MINIMUM||restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED&&computed>0&&computed>QUEST_DOCK_GESTURE_CLOSED_VERTICAL_DELTA_MINIMUM||restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED&&computed<0&&computedAbsolute>QUEST_DOCK_GESTURE_CLOSED_VERTICAL_DELTA_MINIMUM){initialGestureOffset.set({absoluteX:absoluteX,absoluteY:absoluteY,x:questDockWrapperSpecs.get().x,y:questDockWrapperSpecs.get().y,height:questDockWrapperSpecs.get().height,isDrawer:restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED,active:true});}})",
};
let closure_28 = {
  code: "(function QuestDockGestureDetectorTsx3(event){let[initialGestureOffset,minExpandedContentHeight,activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_GESTURE_EXPANDED_EXCESS_HEIGHT_FACTOR,QUEST_DOCK_GESTURE_MODE_TRANSITION_HEIGHT,questDockWrapperSpecs,youBarHeight,getQuestDockExpandedWidth,windowDimensions,safeArea,QUEST_DOCK_GESTURE_MODE_CLOSED_TRANSITION_HEIGHT,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_CLOSED_HEIGHT,QUEST_DOCK_GESTURE_CLOSED_Y_OFFSET_FACTOR,getQuestDockClosedWidth,youBarHorizontalMargin,QUEST_DOCK_COLLAPSED_HEIGHT,QUEST_DOCK_GESTURE_COLLAPSED_Y_OFFSET_FACTOR,questDockOffset,scheduleOnRN,triggerHapticFeedback,HAPTIC_FEEDBACK_IMPACT_MEDIUM,QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED,getQuestDockCollapsedWidth,QUEST_DOCK_MODE_COLLAPSED]=this.__closure;const deltaY=event.absoluteY-initialGestureOffset.get().absoluteY;const expandedContentHeight=minExpandedContentHeight.get();let nextHeight=initialGestureOffset.get().height-deltaY;if(nextHeight>expandedContentHeight&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED){const overage=nextHeight-expandedContentHeight;const additionalHeight=overage*QUEST_DOCK_GESTURE_EXPANDED_EXCESS_HEIGHT_FACTOR;nextHeight=expandedContentHeight+additionalHeight;}const expandedModeTransitionHeight=minExpandedContentHeight.get()>0?Math.min(minExpandedContentHeight.get(),QUEST_DOCK_GESTURE_MODE_TRANSITION_HEIGHT):QUEST_DOCK_GESTURE_MODE_TRANSITION_HEIGHT;if(nextHeight>=expandedModeTransitionHeight){if(!initialGestureOffset.get().isDrawer){initialGestureOffset.set({...initialGestureOffset.get(),isDrawer:true});}questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:youBarHeight>0?youBarHeight:0,width:getQuestDockExpandedWidth(windowDimensions.get().width,safeArea.get().left,safeArea.get().right),height:Math.min(nextHeight,windowDimensions.get().height),prevDeltaY:deltaY});activeQuestDockMode.set(QUEST_DOCK_MODE_EXPANDED);}else if(nextHeight<QUEST_DOCK_GESTURE_MODE_CLOSED_TRANSITION_HEIGHT){if(activeQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED){const progress=1-Math.min(nextHeight,0)/QUEST_DOCK_CLOSED_HEIGHT;const newChange=progress*(QUEST_DOCK_CLOSED_HEIGHT-nextHeight);const nextY=newChange*QUEST_DOCK_GESTURE_CLOSED_Y_OFFSET_FACTOR;const isDraggingDown=newChange>0;questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:isDraggingDown?nextY:0,width:getQuestDockClosedWidth(windowDimensions.get().width,safeArea.get().left,safeArea.get().right,youBarHeight>0?youBarHorizontalMargin:0),height:isDraggingDown?QUEST_DOCK_CLOSED_HEIGHT:nextHeight,prevDeltaY:deltaY});activeQuestDockMode.set(QUEST_DOCK_MODE_CLOSED);}}else{const progress=nextHeight/QUEST_DOCK_GESTURE_MODE_TRANSITION_HEIGHT;const yOffset=(nextHeight-QUEST_DOCK_COLLAPSED_HEIGHT)*-1;const newChange=yOffset*(1-progress/QUEST_DOCK_GESTURE_COLLAPSED_Y_OFFSET_FACTOR);questDockOffset.set(youBarHeight>0?-Math.min(newChange,0):0);if(initialGestureOffset.get().isDrawer){initialGestureOffset.set({...initialGestureOffset.get(),isDrawer:false});}if(QUEST_DOCK_COLLAPSED_HEIGHT!==questDockWrapperSpecs.get().height&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_EXPANDED){scheduleOnRN(triggerHapticFeedback,HAPTIC_FEEDBACK_IMPACT_MEDIUM);}questDockWrapperSpecs.set({...questDockWrapperSpecs.get(),x:0,y:QUEST_DOCK_VERTICAL_EDGE_GUTTER_EXPANDED*-1+(youBarHeight>0?Math.min(newChange,0):newChange),width:getQuestDockCollapsedWidth(windowDimensions.get().width,safeArea.get().left,safeArea.get().right,youBarHeight>0?youBarHorizontalMargin:0),height:QUEST_DOCK_COLLAPSED_HEIGHT,prevDeltaY:deltaY});activeQuestDockMode.set(QUEST_DOCK_MODE_COLLAPSED);}})",
};
let closure_29 = {
  code: "(function QuestDockGestureDetectorTsx4(event){let[windowDimensions,QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY,restingQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_MODE_RESET_TO_PREVIOUS,initialGestureOffset,QUEST_DOCK_MODE_COLLAPSED,QUEST_DOCK_GESTURE_MODE_CLOSED_TRANSITION_HEIGHT,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CLOSED,scheduleOnRN,onExpand,setRestingQuestDockMode,creativeId]=this.__closure;const{velocityY:velocityY}=event;const y=event.absoluteY-windowDimensions.get().height;const absoluteVelocityY=Math.abs(velocityY);const absoluteY=Math.abs(y);let resultingDockMode;if(absoluteVelocityY>QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY&&velocityY<0){if(restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED){resultingDockMode=QUEST_DOCK_MODE_RESET_TO_PREVIOUS;}else{resultingDockMode=QUEST_DOCK_MODE_EXPANDED;}}else if(absoluteVelocityY<QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY&&initialGestureOffset.get().isDrawer){if(restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED){resultingDockMode=QUEST_DOCK_MODE_RESET_TO_PREVIOUS;}else{resultingDockMode=QUEST_DOCK_MODE_EXPANDED;}}else if(restingQuestDockMode.get()===QUEST_DOCK_MODE_COLLAPSED&&(velocityY>QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY||y>QUEST_DOCK_GESTURE_MODE_CLOSED_TRANSITION_HEIGHT)){resultingDockMode=QUEST_DOCK_MODE_SOFT_DISMISSED;}else if(velocityY>QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY&&restingQuestDockMode.get()!==QUEST_DOCK_MODE_COLLAPSED){resultingDockMode=QUEST_DOCK_MODE_COLLAPSED;}else if(velocityY<0&&absoluteVelocityY>QUEST_DOCK_GESTURE_MODE_TRANSITION_VELOCITY&&restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED){resultingDockMode=QUEST_DOCK_MODE_COLLAPSED;}else{if(restingQuestDockMode.get()===QUEST_DOCK_MODE_COLLAPSED||restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED){resultingDockMode=QUEST_DOCK_MODE_RESET_TO_PREVIOUS;}else{resultingDockMode=QUEST_DOCK_MODE_COLLAPSED;}}if(restingQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED&&resultingDockMode!==QUEST_DOCK_MODE_EXPANDED&&y<0&&absoluteY>QUEST_DOCK_GESTURE_MODE_CLOSED_TRANSITION_HEIGHT){resultingDockMode=QUEST_DOCK_MODE_COLLAPSED;}if(resultingDockMode===QUEST_DOCK_MODE_EXPANDED){scheduleOnRN(onExpand);}scheduleOnRN(setRestingQuestDockMode,resultingDockMode,creativeId);})",
};
let closure_30 = {
  code: "(function QuestDockGestureDetectorTsx5(){let[activeQuestDockMode,isVisibleSharedValue]=this.__closure;return{mode:activeQuestDockMode.get(),isVisible:isVisibleSharedValue.get()};})",
};
let closure_31 = {
  code: "(function QuestDockGestureDetectorTsx6(current,previous){let[QUEST_DOCK_MODE_CLOSED,scheduleOnRN,triggerHapticFeedback,HAPTIC_FEEDBACK_IMPACT_MEDIUM]=this.__closure;if(current.mode===(previous===null||previous===void 0?void 0:previous.mode)||current.mode===QUEST_DOCK_MODE_CLOSED||(previous===null||previous===void 0?void 0:previous.mode)===QUEST_DOCK_MODE_CLOSED||!current.isVisible){return;}scheduleOnRN(triggerHapticFeedback,HAPTIC_FEEDBACK_IMPACT_MEDIUM);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockGestureDetector.tsx");

export default noop.memo(function QuestDockGestureDetector(children) {
  const tmp = useQuestDockSwipeGesture();
  return jsx(LegacyBaseButton.GestureDetector, { gesture: useQuestDockSwipeGesture(), children: children.children });
});
export { useQuestDockSwipeGesture };
