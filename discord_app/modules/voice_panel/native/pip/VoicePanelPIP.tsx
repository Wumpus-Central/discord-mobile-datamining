// discord_app/modules/voice_panel/native/pip/VoicePanelPIP.tsx
import util from "../../../../intl/index.native.tsx";
import _mod1714 from "../../../../../_runtime/metro/01714__.js";
import embeddedActivityLocationUtils from "../../../activities/utils/embeddedActivityLocationUtils.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import ExternalPipDefault from "../../../external_pip/ExternalPip.android.tsx";
import LegacyBaseButton from "../../../../../_runtime/07109_LegacyBaseButton.js";
import FramesActionCreatorsDefault from "../../../frames/FramesActionCreators.native.tsx";
import EmbeddedActivitiesActionCreatorsAll from "../../../activities/EmbeddedActivitiesActionCreators.tsx";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import updateSharedValueIfChangedDefault from "../../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import VoicePanelPIPHandoff from "VoicePanelPIPHandoff.tsx";
import VoicePanelPIPStateContext from "VoicePanelPIPStateContext.tsx";
import VoicePanelPIPUtils from "VoicePanelPIPUtils.tsx";
import VoicePanelPIPScaleCache from "VoicePanelPIPScaleCache.tsx";
import utils_triggerIOSHapticDefault from "../utils/triggerIOSHaptic.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import EmbeddedActivitiesStore from "../../../activities/EmbeddedActivitiesStore.tsx";
import FramesStore from "../../../frames/FramesStore.tsx";
import VoicePanelStore from "../../VoicePanelStore.tsx";

require = fn;
class VoicePanelPIPTiles {
  constructor(arg0) {
    flag = global.hasTile;
    if (flag === undefined) {
      flag = true;
    }
    flag2 = global.showContent;
    if (flag2 === undefined) {
      flag2 = true;
    }
    mainTileAccessibilityProps = global.mainTileAccessibilityProps;
    closure_0 = mainTileAccessibilityProps;
    ({ controlsOverlay, showPushToTalk, mainTileRef, onMainTileTap, dragEnabled, resizeEnabled, onStreamReady } = global);
    if (showPushToTalk === undefined) {
      showPushToTalk = true;
    }
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    ({ opacity, onGesturePressedChange } = global);
    tmp = closure_18();
    obj = closure_4;
    tmp2 = closure_1;
    tmp3 = closure_3;
    context = closure_4.useContext(closure_1(closure_3[12]));
    setMode = context.setMode;
    closure_1 = setMode;
    tmp5 = closure_0;
    ({ controlsSpecs, isDockEnabled } = context);
    obj2 = closure_0(closure_3[13]);
    size = obj2.usePIPState();
    pipHandoff = closure_4.useContext(closure_1(closure_3[12])).pipHandoff;
    obj3 = closure_0(closure_3[13]);
    mode = obj3.usePIPState().mode;
    obj4 = closure_0(closure_3[14]);
    pIPCardsSettled = obj4.usePIPCardsSettled(pipHandoff);
    obj5 = closure_0(closure_3[14]);
    tmp8 = null != mode;
    tmp9 = closure_13;
    tmp10 = mode !== closure_13.IN_APP;
    pIPPanelLayoutCommitted = obj5.usePIPPanelLayoutCommitted(pipHandoff);
    if (!tmp10) {
      tmp10 = pIPCardsSettled;
    }
    tmp11 = tmp8;
    if (!tmp8) {
      tmp11 = !pIPPanelLayoutCommitted;
    }
    tmp12 = tmp11;
    if (tmp11) {
      tmp13 = !tmp8;
      if (tmp8) {
        tmp13 = tmp10;
      }
      tmp12 = tmp13;
    }
    mode2 = size.mode;
    obj1 = { onMainTileTap, dragEnabled, resizeEnabled, opacity };
    closure_129_1 = undefined;
    closure_129_2 = undefined;
    closure_129_3 = undefined;
    closure_129_0 = mode2;
    onMainTileTap2 = obj1.onMainTileTap;
    closure_129_1 = onMainTileTap2;
    flag3 = obj1.dragEnabled;
    if (flag3 === undefined) {
      flag3 = true;
    }
    closure_129_2 = flag3;
    flag4 = obj1.resizeEnabled;
    if (flag4 === undefined) {
      flag4 = true;
    }
    closure_129_3 = flag4;
    closure_129_4 = undefined;
    closure_129_5 = undefined;
    closure_129_6 = undefined;
    closure_129_7 = undefined;
    closure_129_8 = undefined;
    closure_129_9 = undefined;
    closure_129_10 = undefined;
    closure_129_11 = undefined;
    closure_129_12 = undefined;
    closure_129_13 = undefined;
    closure_129_14 = undefined;
    closure_129_15 = undefined;
    closure_129_16 = undefined;
    closure_129_17 = undefined;
    closure_129_18 = undefined;
    closure_129_19 = undefined;
    closure_129_20 = undefined;
    closure_129_21 = undefined;
    closure_129_22 = undefined;
    closure_129_23 = undefined;
    closure_129_24 = undefined;
    closure_129_25 = undefined;
    closure_129_26 = undefined;
    closure_129_27 = undefined;
    closure_129_28 = undefined;
    closure_129_29 = undefined;
    closure_129_30 = undefined;
    context1 = obj.useContext(tmp2(tmp3[12]));
    controlsSpecs2 = context1.controlsSpecs;
    closure_129_4 = controlsSpecs2;
    hideControls = context1.hideControls;
    closure_129_5 = hideControls;
    pipAvoidanceSpecs = context1.pipAvoidanceSpecs;
    closure_129_6 = pipAvoidanceSpecs;
    safeArea = context1.safeArea;
    closure_129_7 = safeArea;
    setFocused = context1.setFocused;
    closure_129_8 = setFocused;
    setMode2 = context1.setMode;
    closure_129_9 = setMode2;
    showControls = context1.showControls;
    closure_129_10 = showControls;
    windowDimensions = context1.windowDimensions;
    closure_129_11 = windowDimensions;
    wrapperDimensions = context1.wrapperDimensions;
    closure_129_12 = wrapperDimensions;
    wrapperOffset = context1.wrapperOffset;
    closure_129_13 = wrapperOffset;
    ({ channelId: closure_129_14, isDockEnabled: isDockEnabled2 } = context1);
    closure_129_15 = isDockEnabled2;
    tmp5Result = tmp5(tmp3[13]);
    size2 = tmp5Result.usePIPState();
    closure_129_16 = size2;
    items = [, ];
    items[0] = flag4;
    items[1] = size2.scale;
    layoutEffect = obj.useLayoutEffect(() => {
      if (!callback2) {
        let scale = _undefined9.scale;
        const result = scale.set(1);
        return () => {
          scale = scale.scale;
          return scale.set(c0(callback2[15]).getVoicePanelPIPScaleCached());
        };
      }
    }, items);
    tmp5Result1 = tmp5(tmp3[16]);
    sharedValue = tmp5Result1.useSharedValue(closure_22);
    closure_129_17 = sharedValue;
    tmp5Result2 = tmp5(tmp3[16]);
    sharedValue1 = tmp5Result2.useSharedValue(0);
    closure_129_18 = sharedValue1;
    items1 = [];
    items1[0] = sharedValue1;
    effect = obj.useEffect(() => {
      const timeout = setTimeout(() => {
        const result = height.set(1);
      }, c12);
      return () => {
        clearTimeout(closure_0);
      };
    }, items1);
    containerHeight = size2.containerHeight;
    closure_129_19 = containerHeight;
    height = size2.height;
    closure_129_20 = height;
    scale = size2.scale;
    closure_129_21 = scale;
    showSecondaryPIP = size2.showSecondaryPIP;
    closure_129_22 = showSecondaryPIP;
    width = size2.width;
    closure_129_23 = width;
    items2 = [, , , , , , , , , , , ];
    items2[0] = closure_23;
    items2[1] = scale;
    items2[2] = width;
    items2[3] = tmp5(tmp3[17]).getScaledPIPContainerHeight;
    items2[4] = height;
    items2[5] = containerHeight;
    items2[6] = showSecondaryPIP;
    items2[7] = tmp5(tmp3[17]).calculatePIPPositionFromVelocity;
    items2[8] = windowDimensions;
    items2[9] = safeArea;
    items2[10] = tmp2(tmp3[18]);
    items2[11] = wrapperDimensions;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items2;
    class VoicePanelPIPTsx3 {
      constructor(arg0, arg1, arg2) {
        value = closure_0.get();
        obj = { height: closure_3, containerHeight: closure_4, showSecondaryPIP: closure_5, scale: value };
        obj1 = { velocityX: fn, velocityY: importDefault, absoluteX: global.baseX + global.offsetX + closure_1 * value / 2, absoluteY: global.baseY + global.offsetY + closure_2(obj) / 2, windowDimensions: closure_7.get(), safeArea: closure_8.get() };
        tmp2 = closure_6(obj1);
        obj4 = { pipX: tmp2.pipX, pipY: tmp2.pipY };
        tmp3 = closure_9(closure_10, obj4);
        return;
      }
    }
    items3 = [, , , , , , , , , , ];
    items3[0] = tmp20;
    items3[1] = tmp21;
    items3[2] = tmp22;
    items3[3] = tmp23;
    items3[4] = tmp24;
    items3[5] = tmp25;
    items3[6] = tmp26;
    items3[7] = tmp27;
    items3[8] = tmp28;
    items3[9] = tmp29;
    items3[10] = tmp30;
    VoicePanelPIPTsx3.__closure = items3;
    VoicePanelPIPTsx3.__workletHash = 1734483935534;
    VoicePanelPIPTsx3.__initData = tmp19;
    items4 = [, , , , , , , ];
    items4[0] = containerHeight;
    items4[1] = height;
    items4[2] = scale;
    items4[3] = showSecondaryPIP;
    items4[4] = width;
    items4[5] = safeArea;
    items4[6] = windowDimensions;
    items4[7] = wrapperDimensions;
    callback = obj.useCallback(VoicePanelPIPTsx3, items4);
    closure_129_24 = callback;
    tmp5Result3 = tmp5(tmp3[16]);
    items5 = [, , , , , , , , , , , , , , , , , , , , ];
    items5[0] = closure_24;
    items5[1] = width;
    items5[2] = scale;
    items5[3] = tmp5(tmp3[17]).getScaledPIPContainerHeight;
    items5[4] = height;
    items5[5] = containerHeight;
    items5[6] = showSecondaryPIP;
    items5[7] = tmp11;
    items5[8] = sharedValue;
    items5[9] = tmp5(tmp3[17]).getClampedPIPPosition;
    items5[10] = wrapperDimensions;
    items5[11] = windowDimensions;
    items5[12] = safeArea;
    items5[13] = pipAvoidanceSpecs;
    items5[14] = closure_9;
    items5[15] = tmp5(tmp3[17]).PIP_LAYOUT_PHYSICS;
    items5[16] = sharedValue1;
    items5[17] = obj1.opacity;
    items5[18] = tmp5(tmp3[19]).withSpring;
    items5[19] = tmp5(tmp3[17]).getVoicePanelPIPBorderRadius;
    items5[20] = isDockEnabled2;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    closure_15 = undefined;
    closure_16 = undefined;
    closure_17 = undefined;
    closure_18 = undefined;
    closure_19 = undefined;
    [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52] = items5;
    class VoicePanelPIPTsx4 {
      constructor() {
        obj = closure_1;
        result = closure_0 * closure_1.get();
        obj1 = { height: closure_3, containerHeight: closure_4, showSecondaryPIP: null, scale: null };
        tmp3 = closure_5;
        tmp2 = closure_2;
        if (closure_5) {
          tmp3 = closure_6;
        }
        obj1.showSecondaryPIP = tmp3;
        obj1.scale = obj.get();
        tmp2Result = tmp2(obj1);
        value = closure_7.get();
        if (value.active) {
          x = value.baseX + value.offsetX;
          y = value.baseY + value.offsetY;
        } else {
          tmp6 = closure_8;
          size = { pipX: null, pipY: null, width: null, height: null, windowDimensions: null, safeArea: null, bottomAvoidanceRegion: null, topAvoidanceRegion: null };
          tmp7 = closure_9;
          size.pipX = closure_9.get().pipX;
          size.pipY = closure_9.get().pipY;
          size.width = result;
          size.height = tmp2Result;
          tmp8 = closure_10;
          size.windowDimensions = closure_10.get();
          tmp9 = closure_11;
          size.safeArea = closure_11.get();
          tmp10 = closure_12;
          size.bottomAvoidanceRegion = closure_12.get().bottom;
          size.topAvoidanceRegion = closure_12.get().top;
          tmp11 = closure_8(size);
          ({ x, y } = tmp11);
        }
        tmp12 = value.active ? closure_13 : closure_14;
        size1 = { width: result, height: tmp2Result, opacity: null, transform: null, borderRadius: null };
        obj5 = closure_16;
        num = undefined;
        value1 = closure_15.get();
        if (closure_16 != null) {
          num = obj5.get();
        }
        if (num == null) {
          num = 1;
        }
        size1.opacity = value1 * num;
        obj8 = { translateX: closure_17(x, tmp12) };
        items = [, ];
        items[0] = obj8;
        obj9 = { translateY: closure_17(y, tmp12) };
        items[1] = obj9;
        size1.transform = items;
        size1.borderRadius = closure_18(result, tmp2Result, closure_19);
        return size1;
      }
    }
    items6 = [, , , , , , , , , , , , , , , , , , , ];
    items6[0] = tmp33;
    items6[1] = tmp34;
    items6[2] = tmp35;
    items6[3] = tmp36;
    items6[4] = tmp37;
    items6[5] = tmp38;
    items6[6] = tmp39;
    items6[7] = tmp40;
    items6[8] = tmp41;
    items6[9] = tmp42;
    items6[10] = tmp43;
    items6[11] = tmp44;
    items6[12] = tmp45;
    items6[13] = tmp46;
    items6[14] = tmp47;
    items6[15] = tmp48;
    items6[16] = tmp49;
    items6[17] = tmp50;
    items6[18] = tmp51;
    items6[19] = tmp52;
    VoicePanelPIPTsx4.__closure = items6;
    VoicePanelPIPTsx4.__workletHash = 15287345472692;
    VoicePanelPIPTsx4.__initData = tmp32;
    animatedStyle = tmp5Result3.useAnimatedStyle(VoicePanelPIPTsx4);
    tmp5Result4 = tmp5(tmp3[16]);
    items7 = [, , , , , ];
    items7[0] = closure_25;
    items7[1] = width;
    items7[2] = scale;
    items7[3] = height;
    items7[4] = tmp5(tmp3[17]).getVoicePanelPIPBorderRadius;
    items7[5] = isDockEnabled2;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    [tmp54, tmp55, tmp56, tmp57, tmp58, tmp59] = items7;
    class VoicePanelPIPTsx5 {
      constructor() {
        size = { width: closure_0 * closure_1.get(), height: closure_2 * closure_1.get(), borderRadius: closure_3(closure_0, closure_2, closure_4) };
        return size;
      }
    }
    items8 = [, , , , ];
    items8[0] = tmp55;
    items8[1] = tmp56;
    items8[2] = tmp57;
    items8[3] = tmp58;
    items8[4] = tmp59;
    VoicePanelPIPTsx5.__closure = items8;
    VoicePanelPIPTsx5.__workletHash = 717679524166;
    VoicePanelPIPTsx5.__initData = tmp54;
    animatedStyle1 = tmp5Result4.useAnimatedStyle(VoicePanelPIPTsx5);
    tmp5Result5 = tmp5(tmp3[16]);
    items9 = [, , , , ];
    items9[0] = closure_26;
    items9[1] = tmp12;
    items9[2] = tmp5(tmp3[20]).withTiming;
    items9[3] = tmp5(tmp3[21]).EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS;
    items9[4] = closure_19;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    [tmp61, tmp62, tmp63, tmp64, tmp65] = items9;
    class VoicePanelPIPTsx6 {
      constructor() {
        num = 0;
        tmp = closure_0;
        if (closure_0) {
          num = 1;
        }
        obj = { opacity: num, shadowOpacity: null };
        num2 = 0;
        if (tmp) {
          tmp2 = closure_1;
          tmp3 = closure_2;
          tmp4 = closure_3;
          num2 = closure_1(closure_2.shadowOpacity, closure_3);
        }
        obj.shadowOpacity = num2;
        return obj;
      }
    }
    items10 = [, , , ];
    items10[0] = tmp62;
    items10[1] = tmp63;
    items10[2] = tmp64;
    items10[3] = tmp65;
    VoicePanelPIPTsx6.__closure = items10;
    VoicePanelPIPTsx6.__workletHash = 4733853284458;
    VoicePanelPIPTsx6.__initData = tmp61;
    items11 = [, , , , , , , , , , , , , , ];
    items11[0] = flag3;
    items11[1] = flag4;
    items11[2] = isDockEnabled2;
    items11[3] = sharedValue;
    items11[4] = pipAvoidanceSpecs;
    items11[5] = containerHeight;
    items11[6] = height;
    items11[7] = scale;
    items11[8] = showSecondaryPIP;
    items11[9] = width;
    items11[10] = safeArea;
    items11[11] = callback;
    items11[12] = windowDimensions;
    items11[13] = wrapperDimensions;
    items11[14] = wrapperOffset;
    animatedStyle2 = tmp5Result5.useAnimatedStyle(VoicePanelPIPTsx6);
    IN_APP = tmp9.IN_APP;
    closure_129_25 = IN_APP;
    PANEL = closure_10.PANEL;
    closure_129_26 = PANEL;
    HIDDEN = closure_11.HIDDEN;
    closure_129_27 = HIDDEN;
    items12 = [, , , , , , , , , ];
    items12[0] = controlsSpecs2;
    items12[1] = hideControls;
    items12[2] = setFocused;
    items12[3] = showControls;
    items12[4] = mode2;
    items12[5] = setMode2;
    items12[6] = onMainTileTap2;
    items12[7] = IN_APP;
    items12[8] = PANEL;
    items12[9] = HIDDEN;
    memo = obj.useMemo(() => {
      const Gesture = LegacyBaseButton.Gesture;
      const PanResult = Gesture.Pan();
      const enabledResult = Gesture.Pan().enabled(c2);
      let result = Gesture.Pan().enabled(c2).manualActivation(true).shouldCancelWhenOutside(false);
      items = [closure_27, getTouchesCentroid, getTouchesSpread, c17, _undefined15, updateSharedValueIfChangedDefault];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
      class VoicePanelPIPTsx7 {
        constructor(arg0) {
          tmp = closure_0(arg0.allTouches);
          tmp2 = closure_1(arg0.allTouches, tmp);
          obj = closure_2;
          if (closure_2.get().pressed) {
            tmp7 = closure_4;
            obj1 = { originX: null, originY: null, spread: null };
            ({ x: obj3.originX, y: obj3.originY } = tmp);
            obj1.spread = tmp2;
            tmp8 = closure_4(obj, obj1);
          } else {
            obj4 = {};
            tmp3 = closure_3;
            tmp4 = obj4;
            merged = Object.assign(closure_3);
            flag = true;
            obj4.pressed = true;
            ({ x: obj2.originX, y: obj2.originY } = tmp);
            obj4.spread = tmp2;
            result = obj.set(obj4);
          }
          return;
        }
      }
      const items1 = [tmp9, tmp10, tmp11, tmp12, tmp13];
      VoicePanelPIPTsx7.__closure = items1;
      VoicePanelPIPTsx7.__workletHash = 15159195562233;
      VoicePanelPIPTsx7.__initData = tmp8;
      const manualActivationResult = Gesture.Pan().enabled(c2).manualActivation(true);
      const items2 = [closure_28, updateSharedValueIfChangedDefault, c17, getTouchesCentroid, getTouchesSpread];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      [tmp14, tmp15, tmp16, tmp17, tmp18] = items2;
      class VoicePanelPIPTsx8 {
        constructor(arg0) {
          closure_0 = arg0;
          allTouches = arg0.allTouches;
          found = allTouches.filter(/* F148378 */ function() { ... });
          if (0 !== found.length) {
            tmp4 = closure_2;
            tmp5 = closure_2(found);
            tmp6 = closure_0;
            tmp7 = closure_1;
            obj = { originX: null, originY: null, spread: null };
            ({ x: obj.originX, y: obj.originY } = tmp5);
            tmp8 = closure_3;
            obj.spread = closure_3(found, tmp5);
            tmp9 = closure_0(closure_1, obj);
          } else {
            tmp = closure_0;
            tmp2 = closure_1;
            tmp3 = closure_0(closure_1, { pressed: false });
          }
          return;
        }
      }
      const items3 = [tmp15, tmp16, tmp17, tmp18];
      VoicePanelPIPTsx8.__closure = items3;
      VoicePanelPIPTsx8.__workletHash = 6786919878348;
      VoicePanelPIPTsx8.__initData = tmp14;
      const onTouchesDownResult = result.onTouchesDown(VoicePanelPIPTsx7);
      const items4 = [closure_29, getTouchesCentroid, getTouchesSpread, c17, callback2, 8, closure_1_21, VoicePanelPIPUtils.clampPIPScale, closure_1_23, c19, closure_1_22, c11, c7, c6, LegacyBaseButton.State.BEGAN, 10, VoicePanelPIPUtils.getClampedPIPPosition, c12, VoicePanelPIPUtils.getScaledPIPContainerHeight, closure_1_20, c15, updateSharedValueIfChangedDefault, c13, _mod1714.scheduleOnRN, utils_triggerIOSHapticDefault];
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
      [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47] = items4;
      class VoicePanelPIPTsx9 {
        constructor(arg0, arg1) {
          point = closure_0(arg0.allTouches);
          tmp = closure_1(arg0.allTouches, point);
          obj = closure_2;
          value = closure_2.get();
          if (value.active) {
            diff = value.offsetX + point.x - value.originX;
            diff1 = value.offsetY + point.y - value.originY;
            tmp29 = closure_3;
            sum1 = diff1;
            sum = diff;
            if (closure_3) {
              sum1 = diff1;
              sum = diff;
              if (value.spread > closure_4) {
                sum1 = diff1;
                sum = diff;
                if (tmp > tmp32) {
                  obj6 = closure_5;
                  value1 = closure_5.get();
                  tmp39 = closure_6;
                  obj1 = { scale: null, width: null, containerHeight: null, showSecondaryPIP: null, windowDimensions: null, safeArea: null, pipAvoidanceSpecs: null };
                  obj1.scale = value1 * (tmp / value.spread);
                  tmp40 = closure_7;
                  obj1.width = closure_7;
                  tmp41 = closure_8;
                  obj1.containerHeight = closure_8;
                  tmp42 = closure_9;
                  obj1.showSecondaryPIP = closure_9;
                  tmp43 = closure_10;
                  obj1.windowDimensions = closure_10.get();
                  tmp44 = closure_11;
                  obj1.safeArea = closure_11.get();
                  tmp45 = closure_12;
                  obj1.pipAvoidanceSpecs = closure_12.get();
                  tmp46 = closure_6(obj1);
                  sum1 = diff1;
                  sum = diff;
                  if (tmp46 !== value1) {
                    result = obj6.set(tmp46);
                    result1 = tmp46 / value1;
                    num = 1;
                    sum = diff + (point.x - (value.baseX + diff)) * (1 - result1);
                    sum1 = diff1 + (point.y - (value.baseY + diff1)) * (1 - result1);
                  }
                }
              }
            }
            obj8 = { pressed: null, active: true, baseX: null, baseY: null, offsetX: null, offsetY: null, originX: null, originY: null, spread: null };
            ({ pressed: obj5.pressed, baseX: obj5.baseX, baseY: obj5.baseY } = value);
            obj8.offsetX = sum;
            obj8.offsetY = sum1;
            ({ x: obj5.originX, y: obj5.originY } = point);
            obj8.spread = tmp;
            result2 = obj.set(obj8);
          } else {
            tmp3 = closure_13;
            if (arg0.state === closure_13) {
              tmp36 = globalThis;
              _Math3 = Math;
              tmp37 = closure_14;
              if (Math.abs(value.originX - point.x) <= closure_14) {
                _Math = Math;
                if (Math.abs(value.originY - point.y) <= tmp37) {
                  _Math2 = Math;
                }
              }
              tmp4 = closure_5;
              value2 = closure_5.get();
              tmp6 = closure_15;
              size = { pipX: null, pipY: null, width: null, height: null, windowDimensions: null, safeArea: null, bottomAvoidanceRegion: null, topAvoidanceRegion: null };
              tmp7 = closure_16;
              size.pipX = closure_16.get().pipX;
              size.pipY = closure_16.get().pipY;
              tmp8 = closure_7;
              size.width = closure_7 * value2;
              tmp9 = closure_17;
              obj9 = { height: null, containerHeight: null, showSecondaryPIP: null, scale: null };
              tmp10 = closure_18;
              obj9.height = closure_18;
              tmp11 = closure_8;
              obj9.containerHeight = closure_8;
              tmp12 = closure_9;
              obj9.showSecondaryPIP = closure_9;
              obj9.scale = value2;
              size.height = closure_17(obj9);
              tmp13 = closure_10;
              size.windowDimensions = closure_10.get();
              tmp14 = closure_11;
              size.safeArea = closure_11.get();
              tmp15 = closure_12;
              size.bottomAvoidanceRegion = closure_12.get().bottom;
              size.topAvoidanceRegion = closure_12.get().top;
              tmp16 = closure_15(size);
              obj10 = { pressed: true, active: true, baseX: null, baseY: null, offsetX: 0, offsetY: 0, originX: null, originY: null, spread: null };
              ({ x: obj4.baseX, y: obj4.baseY } = tmp16);
              ({ x: obj4.originX, y: obj4.originY } = point);
              obj10.spread = tmp;
              result3 = obj.set(obj10);
              tmp18 = closure_19;
              if (!closure_19) {
                tmp19 = closure_20;
                tmp20 = closure_21;
                tmp21 = closure_20(closure_21, { gestureActive: true, x: 0, y: 0 });
              }
              tmp22 = arg1;
              activateResult = arg1.activate();
              tmp24 = closure_22;
              tmp25 = closure_23;
              tmp26 = closure_22(closure_23);
            }
          }
          return;
        }
      }
      const items5 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47];
      VoicePanelPIPTsx9.__closure = items5;
      VoicePanelPIPTsx9.__workletHash = 8630118255631;
      VoicePanelPIPTsx9.__initData = tmp23;
      const onTouchesUpResult = result.onTouchesDown(VoicePanelPIPTsx7).onTouchesUp(VoicePanelPIPTsx8);
      const items6 = [closure_30, c17, closure_1_24, c15, updateSharedValueIfChangedDefault, c13, _undefined15, _mod1714.scheduleOnRN, ExternalPipDefault.updateSourceTrackingView, callback2, VoicePanelPIPScaleCache.setVoicePanelPIPScaleCached, closure_1_21];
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
      [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59] = items6;
      class VoicePanelPIPTsx10 {
        constructor(arg0) {
          obj = closure_0;
          ({ velocityX, velocityY } = arg0);
          tmp = closure_1(closure_0.get(), velocityX, velocityY);
          if (!closure_2) {
            tmp2 = closure_3;
            tmp3 = closure_4;
            tmp4 = closure_3(closure_4, { gestureActive: false });
          }
          result = obj.set(closure_5);
          tmp6 = closure_6;
          tmp7 = closure_6(closure_7);
          if (closure_8) {
            tmp8 = closure_9;
            tmp9 = closure_10;
            tmp6Result = tmp6(closure_9, closure_10.get());
          }
          return;
        }
      }
      const items7 = [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59];
      VoicePanelPIPTsx10.__closure = items7;
      VoicePanelPIPTsx10.__workletHash = 6337567320173;
      VoicePanelPIPTsx10.__initData = tmp48;
      const onTouchesMoveResult = result.onTouchesDown(VoicePanelPIPTsx7).onTouchesUp(VoicePanelPIPTsx8).onTouchesMove(VoicePanelPIPTsx9);
      const items8 = [closure_31, c15, updateSharedValueIfChangedDefault, c13, c17, _undefined15];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      [tmp60, tmp61, tmp62, tmp63, tmp64, tmp65] = items8;
      class VoicePanelPIPTsx11 {
        constructor() {
          if (!closure_0) {
            tmp = closure_1;
            tmp2 = closure_2;
            tmp3 = closure_1(closure_2, { gestureActive: false });
          }
          result = closure_3.set(closure_4);
          return;
        }
      }
      const items9 = [tmp61, tmp62, tmp63, tmp64, tmp65];
      VoicePanelPIPTsx11.__closure = items9;
      VoicePanelPIPTsx11.__workletHash = 9688406235986;
      VoicePanelPIPTsx11.__initData = tmp60;
      return result.onTouchesDown(VoicePanelPIPTsx7).onTouchesUp(VoicePanelPIPTsx8).onTouchesMove(VoicePanelPIPTsx9).onEnd(VoicePanelPIPTsx10).onFinalize(VoicePanelPIPTsx11);
    }, items11);
    memo1 = obj.useMemo(() => {
      const Gesture = LegacyBaseButton.Gesture;
      const Gesture2 = LegacyBaseButton.Gesture;
      let tmp4 = null == c1;
      if (tmp4) {
        tmp4 = c0 !== constants.IN_APP;
      }
      const TapResult = Gesture2.Tap();
      const tmp3 = c1;
      const enabledResult = Gesture2.Tap().enabled(tmp4);
      items = [closure_32, _mod1714.scheduleOnRN, c8];
      c0 = undefined;
      c1 = undefined;
      [tmp7, tmp8, tmp9] = items;
      class VoicePanelPIPTsx12 {
        constructor() {
          tmp = closure_0(closure_1, null);
          return;
        }
      }
      const items1 = [tmp8, tmp9];
      VoicePanelPIPTsx12.__closure = items1;
      VoicePanelPIPTsx12.__workletHash = 292478158131;
      VoicePanelPIPTsx12.__initData = tmp7;
      const maxDistanceResult = Gesture2.Tap().enabled(tmp4).maxDistance(30);
      const onStartResult = Gesture2.Tap().enabled(tmp4).maxDistance(30).onStart(VoicePanelPIPTsx12);
      const Gesture3 = LegacyBaseButton.Gesture;
      const numberOfTapsResult = Gesture2.Tap().enabled(tmp4).maxDistance(30).onStart(VoicePanelPIPTsx12).numberOfTaps(2);
      const TapResult1 = Gesture3.Tap();
      const enabledResult1 = Gesture3.Tap().enabled(true);
      const items2 = [closure_33, tmp3, _mod1714.scheduleOnRN, c0, closure_1_25, c9, closure_1_26, c4, closure_1_27, c10, c5];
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
      [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items2;
      class VoicePanelPIPTsx13 {
        constructor() {
          if (null != closure_0) {
            tmp16 = closure_1;
            tmp17 = closure_1(tmp);
          } else {
            tmp2 = closure_2;
            tmp3 = closure_3;
            if (closure_2 === closure_3) {
              tmp12 = closure_1;
              tmp13 = closure_4;
              tmp14 = closure_5;
              tmp15 = closure_1(closure_4, closure_5);
            } else {
              tmp4 = closure_6;
              tmp5 = closure_7;
              if (closure_6.get().mode === closure_7) {
                tmp9 = closure_1;
                tmp10 = closure_8;
                tmp11 = closure_1(closure_8);
              } else {
                tmp6 = closure_1;
                tmp7 = closure_9;
                tmp8 = closure_1(closure_9);
              }
            }
          }
          return;
        }
      }
      const items3 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
      VoicePanelPIPTsx13.__closure = items3;
      VoicePanelPIPTsx13.__workletHash = 9564716868276;
      VoicePanelPIPTsx13.__initData = tmp11;
      return Gesture.Exclusive(numberOfTapsResult, Gesture3.Tap().enabled(true).maxDistance(30).onStart(VoicePanelPIPTsx13));
    }, items12);
    tmp5Result6 = tmp5(tmp3[26]);
    items13 = [];
    items13[0] = closure_6;
    stateFromStores = tmp5Result6.useStateFromStores(items13, () => {
      const currentEmbeddedActivity = EmbeddedActivitiesStore.getCurrentEmbeddedActivity();
      let _location;
      if (currentEmbeddedActivity != null) {
        _location = currentEmbeddedActivity.location;
      }
      return embeddedActivityLocationUtils.getEmbeddedActivityLocationChannelId(_location) !== c14;
    });
    closure_129_28 = stateFromStores;
    tmp5Result7 = tmp5(tmp3[26]);
    items14 = [];
    items14[0] = closure_7;
    tmp70 = closure_7;
    stateFromStores1 = tmp5Result7.useStateFromStores(items14, () => {
      const mainFrame = width.getMainFrame();
      let id = null;
      if (_undefined8(mainFrame)) {
        id = mainFrame.id;
      }
      return id;
    });
    closure_129_29 = stateFromStores1;
    items15 = [, , , ];
    items15[0] = stateFromStores;
    items15[1] = stateFromStores1;
    items15[2] = setMode2;
    items15[3] = setFocused;
    callback1 = obj.useCallback(() => {
      if (closure_1_28) {
        showSecondaryPIP2(refs.PIP);
        containerHeight2(null);
      }
      if (null != closure_1_29) {
        FramesActionCreatorsDefault.updateFramePanelMode(tmp7, ActivityPanelModes.PANEL);
      } else {
        const result = EmbeddedActivitiesActionCreatorsAll.updateActivityPanelMode(ActivityPanelModes.PANEL);
      }
    }, items15);
    closure_129_30 = callback1;
    items16 = [];
    items16[0] = callback1;
    memo2 = obj.useMemo(() => {
      const Gesture = LegacyBaseButton.Gesture;
      const TapResult = Gesture.Tap();
      items = [closure_34, _mod1714.scheduleOnRN, closure_1_30];
      c0 = undefined;
      c1 = undefined;
      [tmp, tmp2, tmp3] = items;
      class VoicePanelPIPTsx14 {
        constructor() {
          tmp = closure_0(closure_1);
          return;
        }
      }
      const items1 = [tmp2, tmp3];
      VoicePanelPIPTsx14.__closure = items1;
      VoicePanelPIPTsx14.__workletHash = 11426545283298;
      VoicePanelPIPTsx14.__initData = tmp;
      return Gesture.Tap().maxDistance(30).onStart(VoicePanelPIPTsx14);
    }, items16);
    tmp5Result8 = tmp5(tmp3[16]);
    items17 = [, ];
    items17[0] = closure_36;
    items17[1] = sharedValue;
    closure_0 = undefined;
    [tmp74, tmp75] = items17;
    class VoicePanelPIPTsx16 {
      constructor() {
        return closure_0.get().pressed;
      }
    }
    items18 = [];
    items18[0] = tmp75;
    VoicePanelPIPTsx16.__closure = items18;
    VoicePanelPIPTsx16.__workletHash = 17267875997910;
    VoicePanelPIPTsx16.__initData = tmp74;
    items19 = [, , ];
    items19[0] = closure_37;
    items19[1] = onGesturePressedChange;
    items19[2] = tmp5(tmp3[23]).scheduleOnRN;
    closure_0 = undefined;
    closure_1 = undefined;
    [tmp76, tmp77, tmp78] = items19;
    class VoicePanelPIPTsx17 {
      constructor(arg0, arg1) {
        tmp2 = null != closure_0;
        tmp = closure_0;
        if (tmp2) {
          tmp2 = null != fn;
        }
        if (tmp2) {
          tmp2 = global !== fn;
        }
        if (tmp2) {
          tmp3 = closure_1;
          tmp4 = closure_1(tmp, global);
        }
        return;
      }
    }
    items20 = [, ];
    items20[0] = tmp77;
    items20[1] = tmp78;
    VoicePanelPIPTsx17.__closure = items20;
    VoicePanelPIPTsx17.__workletHash = 708364383353;
    VoicePanelPIPTsx17.__initData = tmp76;
    animatedReaction = tmp5Result8.useAnimatedReaction(VoicePanelPIPTsx16, VoicePanelPIPTsx17);
    height2 = size.height;
    tmp5Result9 = tmp5(tmp3[16]);
    items21 = [, , , , ];
    items21[0] = closure_38;
    items21[1] = tmp5(tmp3[17]).getVoicePanelPIPBorderRadius;
    items21[2] = size.width;
    items21[3] = height2;
    items21[4] = isDockEnabled;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    [tmp80, tmp81, tmp82, tmp83, tmp84] = items21;
    class VoicePanelPIPTsx18 {
      constructor() {
        obj = { borderRadius: closure_0(closure_1, closure_2, closure_3) };
        return obj;
      }
    }
    items22 = [, , , ];
    items22[0] = tmp81;
    items22[1] = tmp82;
    items22[2] = tmp83;
    items22[3] = tmp84;
    VoicePanelPIPTsx18.__closure = items22;
    VoicePanelPIPTsx18.__workletHash = 9935697832876;
    VoicePanelPIPTsx18.__initData = tmp80;
    animatedStyle3 = tmp5Result9.useAnimatedStyle(VoicePanelPIPTsx18);
    items23 = [, ];
    items23[0] = mainTileAccessibilityProps;
    items23[1] = setMode;
    memo3 = obj.useMemo(() => {
      const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "button", accessibilityActions: null, onAccessibilityAction: null };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(util.t.oN8bqe);
      items = [{ name: "activate" }];
      obj.accessibilityActions = items;
      obj.onAccessibilityAction = function onAccessibilityAction() {
        _undefined2(constants.PANEL);
      };
      const merged = Object.assign(c0);
      return obj;
    }, items23);
    tmp5Result10 = tmp5(tmp3[26]);
    items24 = [];
    items24[0] = tmp70;
    stateFromStores2 = tmp5Result10.useStateFromStores(items24, () => {
      const mainFrame = width.getMainFrame();
      let id = null;
      if (_undefined8(mainFrame)) {
        id = mainFrame.id;
      }
      return id;
    });
    closure_2 = stateFromStores2;
    items25 = [];
    items25[0] = stateFromStores2;
    callback2 = obj.useCallback(() => {
      if (null != c2) {
        FramesActionCreatorsDefault.updateFramePanelMode(tmp, ActivityPanelModes.PANEL);
      } else {
        const result = EmbeddedActivitiesActionCreatorsAll.updateActivityPanelMode(ActivityPanelModes.PANEL);
      }
    }, items25);
    closure_3 = callback2;
    items26 = [];
    items26[0] = callback2;
    memo4 = obj.useMemo(() => {
      const obj = { accessible: true, accessibilityLabel: null, accessibilityActions: null, onAccessibilityAction: null };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(util.t["3ejJer"]);
      items = [{ name: "activate" }];
      obj.accessibilityActions = items;
      obj.onAccessibilityAction = callback2;
      return obj;
    }, items26);
    tmp90 = closure_8((isActivityFocused) => isActivityFocused.isActivityFocused);
    if (showPushToTalk) {
      showPushToTalk = tmp2(tmp3[30])(controlsSpecs).pushToTalk;
    }
    if (showPushToTalk) {
      tmp91 = size.mode !== tmp9.IN_PANEL || tmp90;
      showPushToTalk = tmp91;
    }
    tmp5Result11 = tmp5(tmp3[16]);
    items27 = [, , ];
    items27[0] = closure_39;
    items27[1] = height2;
    items27[2] = size.scale;
    closure_0 = undefined;
    closure_1 = undefined;
    [tmp92, tmp93, tmp94] = items27;
    class VoicePanelPIPTsx19 {
      constructor() {
        obj = { height: closure_0 * closure_1.get() };
        return obj;
      }
    }
    items28 = [, ];
    items28[0] = tmp93;
    items28[1] = tmp94;
    VoicePanelPIPTsx19.__closure = items28;
    VoicePanelPIPTsx19.__workletHash = 2285122885332;
    VoicePanelPIPTsx19.__initData = tmp92;
    items29 = [, , , ];
    items29[0] = closure_35;
    items29[1] = sharedValue;
    animatedStyle4 = tmp5Result11.useAnimatedStyle(VoicePanelPIPTsx19);
    items29[2] = tmp5(tmp3[19]).withSpring;
    items29[3] = tmp5(tmp3[17]).PIP_LAYOUT_PHYSICS;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    [tmp96, tmp97, tmp98, tmp99] = items29;
    class VoicePanelPIPTsx15 {
      constructor(arg0) {
        active = closure_0.get().active;
        size = { originX: closure_1(global.targetOriginX, closure_2), originY: closure_1(global.targetOriginY, closure_2), width: null, height: null };
        tmp = closure_1;
        tmp2 = closure_2;
        targetWidth = global.targetWidth;
        size.width = active ? targetWidth : tmp(targetWidth, tmp2);
        targetHeight = global.targetHeight;
        obj1 = { animations: null, initialValues: null };
        size.height = active ? targetHeight : tmp(targetHeight, tmp2);
        obj1.animations = size;
        obj1.initialValues = { originX: global.currentOriginX, originY: global.currentOriginY, width: global.currentWidth, height: global.currentHeight };
        return obj1;
      }
    }
    items30 = [, , ];
    items30[0] = tmp97;
    items30[1] = tmp98;
    items30[2] = tmp99;
    VoicePanelPIPTsx15.__closure = items30;
    VoicePanelPIPTsx15.__workletHash = 7799675155155;
    VoicePanelPIPTsx15.__initData = tmp96;
    items31 = [];
    items31[0] = sharedValue;
    callback3 = obj.useCallback(VoicePanelPIPTsx15, items31);
    tmp101 = closure_17;
    obj32 = { pointerEvents: "box-none", style: null, layout: callback3, children: null };
    items32 = [, ];
    items32[0] = tmp.container;
    items32[1] = animatedStyle;
    obj32.style = items32;
    tmp102 = closure_16;
    obj33 = { gesture: memo, children: null };
    obj34 = { pointerEvents: "box-none", style: tmp.multiPipContainer, layout: callback3, children: null };
    tmp101Result = null;
    if (tmp11) {
      tmp101Result = null;
      if (flag) {
        obj35 = { ref: null, style: null, pointerEvents: "box-none", layout: null };
        obj35.ref = mainTileRef;
        items33 = [, , , ];
        ({ pipContentWrapper: arr34[0], inAppElevationShadow: arr34[1] } = tmp);
        items33[2] = animatedStyle1;
        items33[3] = animatedStyle2;
        obj35.style = items33;
        obj35.layout = callback3;
        tmp104 = obj35;
        tmp105 = memo3;
        merged = Object.assign(memo3);
        obj36 = { gesture: null, children: null };
        obj36.gesture = memo1;
        obj37 = { style: null, layout: null, children: null };
        items34 = [, ];
        items34[0] = tmp.pipMask;
        items34[1] = animatedStyle3;
        obj37.style = items34;
        obj37.layout = callback3;
        tmp102Result = null;
        if (flag2) {
          obj38 = { layoutTransition: null, onStreamReady: null };
          obj38.layoutTransition = callback3;
          obj38.onStreamReady = onStreamReady;
          tmp102Result = tmp102(tmp2(tmp3[32]), obj38);
        }
        obj37.children = tmp102Result;
        obj36.children = tmp102(tmp2(tmp3[16]).View, obj37);
        items35 = [, ];
        items35[0] = tmp102(tmp5(tmp3[22]).GestureDetector, obj36);
        tmp102Result1 = null;
        if (null != controlsOverlay) {
          obj39 = { style: null, pointerEvents: "box-none", layout: null, children: null };
          items36 = [, ];
          items36[0] = tmp.pipMask;
          items36[1] = animatedStyle3;
          obj39.style = items36;
          obj39.layout = callback3;
          obj39.children = controlsOverlay;
          tmp102Result1 = tmp102(tmp2(tmp3[16]).View, obj39);
        }
        items35[1] = tmp102Result1;
        obj35.children = items35;
        tmp101Result = tmp101(tmp2(tmp3[16]).View, obj35);
      }
    }
    items37 = [, ];
    items37[0] = tmp101Result;
    tmp102Result2 = null;
    if (size.showSecondaryPIP) {
      obj40 = { style: null };
      items38 = [, , ];
      ({ pipContentWrapper: arr39[0], inAppElevationShadow: arr39[1] } = tmp);
      items38[2] = animatedStyle1;
      obj40.style = items38;
      tmp110 = obj40;
      tmp111 = memo4;
      merged1 = Object.assign(memo4);
      obj41 = { style: null, children: null };
      items39 = [, ];
      items39[0] = tmp.pipMask;
      items39[1] = animatedStyle3;
      obj41.style = items39;
      obj42 = { gesture: null, children: null };
      obj42.gesture = memo2;
      obj43 = { style: null, children: null };
      tmp114 = closure_5;
      obj43.style = closure_5.absoluteFill;
      tmp2Result = tmp2(tmp3[33]);
      obj43.children = tmp102(tmp2(tmp3[34]), {});
      obj42.children = tmp102(tmp2Result, obj43);
      obj41.children = tmp102(tmp5(tmp3[22]).GestureDetector, obj42);
      obj40.children = tmp102(tmp2(tmp3[16]).View, obj41);
      tmp102Result2 = tmp102(tmp2(tmp3[16]).View, obj40);
    }
    items37[1] = tmp102Result2;
    obj34.children = items37;
    obj33.children = tmp101(tmp2(tmp3[16]).View, obj34);
    items40 = [, ];
    items40[0] = tmp102(tmp5(tmp3[22]).GestureDetector, obj33);
    tmp102Result3 = null;
    if (tmp12) {
      tmp102Result3 = null;
      if (showPushToTalk) {
        obj44 = { pointerEvents: "box-none", style: null, layout: null, children: null };
        items41 = [, ];
        items41[0] = tmp.pushToTalkContainer;
        items41[1] = animatedStyle4;
        obj44.style = items41;
        obj44.layout = callback3;
        obj44.children = tmp102(tmp2(tmp3[35]), {});
        tmp102Result3 = tmp102(tmp2(tmp3[16]).View, obj44);
      }
    }
    items40[1] = tmp102Result3;
    obj32.children = items40;
    return tmp101(tmp2(tmp3[16]).View, obj32);
  }
}
function renderPIPWrapper(arg0, arg1, transitionState, transitionCleanUp) {
  return closure_1_16(closure_41, { transitionState, transitionCleanUp }, arg0);
}
get_ActivityIndicator = fn(17);
const StyleSheet = get_ActivityIndicator.StyleSheet;
const VoicePanelConstants = fn(11779);
({ DRAWER_SPRING_PHYSICS: closure_9, VoicePanelModes: closure_10, SECONDARY_PIP_TOP_MARGIN } = VoicePanelConstants);
let VoicePanelControlsModes = fn(11777).VoicePanelControlsModes;
const VoicePanelPIPConstants = fn(20228);
({ PIP_FIRST_FRAME_DELAY_MS: closure_12, VoicePanelPIPModes: map1 } = VoicePanelPIPConstants);
const ActivityPanelModes = fn(5509).ActivityPanelModes;
const isLaunched = fn(5507).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17 } = jsxProd);
const createStyles = fn(5315);
let obj = { container: { position: "absolute", zIndex: 10 }, pipContentWrapper: { backgroundColor: "black" }, inAppElevationShadow: {}, pipMask: null, multiPipContainer: null, pushToTalkContainer: null };
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.overflow = "hidden";
obj.pipMask = obj3;
let obj4 = {};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.flexDirection = "column";
obj4.alignItems = "center";
obj4.gap = SECONDARY_PIP_TOP_MARGIN;
obj.multiPipContainer = obj4;
obj.pushToTalkContainer = { position: "absolute", top: 0, left: 0, right: 0 };
const collapsedCategories = createStyles.createStyles(obj);
let closure_19 = { duration: 200 };
let items = [{ code: "(function getTouchesCentroid_VoicePanelPIPTsx1(touches){let x=0;let y=0;for(const touch of touches){x+=touch.absoluteX;y+=touch.absoluteY;}return{x:x/touches.length,y:y/touches.length};})" }];
[tmp8] = items;
function getTouchesCentroid(arg0) {
  let num = 0;
  let num2 = 0;
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    num = num + nextResult.absoluteX;
    num2 = num2 + nextResult.absoluteY;
    continue;
  }
  const point = { x: num / arg0.length, y: num2 / arg0.length };
  return point;
}
getTouchesCentroid.__workletHash = 1561842626525;
getTouchesCentroid.__initData = tmp8;
let items1 = [{ code: "(function getTouchesSpread_VoicePanelPIPTsx2(touches,centroid){if(touches.length<2)return 0;let total=0;for(const touch of touches){const dx=touch.absoluteX-centroid.x;const dy=touch.absoluteY-centroid.y;total+=Math.sqrt(dx*dx+dy*dy);}return total/touches.length;})" }];
[tmp9] = items1;
function getTouchesSpread(arg0, arg1) {
  if (arg0.length < 2) {
    return 0;
  } else {
    let num = 0;
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let diff = nextResult.absoluteX - arg1.x;
      let diff1 = nextResult.absoluteY - arg1.y;
      let _Math = Math;
      num = num + Math.sqrt(diff * diff + diff1 * diff1);
      continue;
    }
    return num / arg0.length;
  }
}
getTouchesSpread.__workletHash = 12650185432595;
getTouchesSpread.__initData = tmp9;
let closure_22 = { pressed: false, active: false, baseX: 0, baseY: 0, offsetX: 0, offsetY: 0, originX: 0, originY: 0, spread: 0 };
let closure_23 = { code: "(function VoicePanelPIPTsx3(state,velocityX,velocityY){let[workletPipStateScale,workletPipStateWidth,getScaledPIPContainerHeight,workletPipStateHeight,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,calculatePIPPositionFromVelocity,windowDimensions,safeArea,updateSharedValueIfChanged,wrapperDimensions]=this.__closure;const scale=workletPipStateScale.get();const width=workletPipStateWidth*scale;const height=getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,scale:scale});const{pipX:pipX,pipY:pipY}=calculatePIPPositionFromVelocity({velocityX:velocityX,velocityY:velocityY,absoluteX:state.baseX+state.offsetX+width/2,absoluteY:state.baseY+state.offsetY+height/2,windowDimensions:windowDimensions.get(),safeArea:safeArea.get()});updateSharedValueIfChanged(wrapperDimensions,{pipX:pipX,pipY:pipY});})" };
let closure_24 = { code: "(function VoicePanelPIPTsx4(){let[workletPipStateWidth,workletPipStateScale,getScaledPIPContainerHeight,workletPipStateHeight,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,mainTileInLayout,gestureState,getClampedPIPPosition,wrapperDimensions,windowDimensions,safeArea,pipAvoidanceSpecs,DRAWER_SPRING_PHYSICS,PIP_LAYOUT_PHYSICS,opacity,tileOpacity,withSpring,getVoicePanelPIPBorderRadius,isDockEnabled]=this.__closure;var _tileOpacity$get,_tileOpacity;const width=workletPipStateWidth*workletPipStateScale.get();const height=getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP&&mainTileInLayout,scale:workletPipStateScale.get()});const state=gestureState.get();let x;let y;if(state.active){x=state.baseX+state.offsetX;y=state.baseY+state.offsetY;}else{const clamped=getClampedPIPPosition({pipX:wrapperDimensions.get().pipX,pipY:wrapperDimensions.get().pipY,width:width,height:height,windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top});x=clamped.x;y=clamped.y;}const physics=state.active?DRAWER_SPRING_PHYSICS:PIP_LAYOUT_PHYSICS;return{width:width,height:height,opacity:opacity.get()*((_tileOpacity$get=(_tileOpacity=tileOpacity)===null||_tileOpacity===void 0?void 0:_tileOpacity.get())!==null&&_tileOpacity$get!==void 0?_tileOpacity$get:1),transform:[{translateX:withSpring(x,physics)},{translateY:withSpring(y,physics)}],borderRadius:getVoicePanelPIPBorderRadius(width,height,isDockEnabled)};})" };
let closure_25 = { code: "(function VoicePanelPIPTsx5(){let[workletPipStateWidth,workletPipStateScale,workletPipStateHeight,getVoicePanelPIPBorderRadius,isDockEnabled]=this.__closure;return{width:workletPipStateWidth*workletPipStateScale.get(),height:workletPipStateHeight*workletPipStateScale.get(),borderRadius:getVoicePanelPIPBorderRadius(workletPipStateWidth,workletPipStateHeight,isDockEnabled)};})" };
let closure_26 = { code: "(function VoicePanelPIPTsx6(){let[mainTileVisible,withTiming,EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS,MAIN_PIP_SHADOW_FADE_IN_TIMING]=this.__closure;return{opacity:mainTileVisible?1:0,shadowOpacity:mainTileVisible?withTiming(EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS.shadowOpacity,MAIN_PIP_SHADOW_FADE_IN_TIMING):0};})" };
let closure_27 = { code: "(function VoicePanelPIPTsx7(event){let[getTouchesCentroid,getTouchesSpread,gestureState,INACTIVE_GESTURE_STATE,updateSharedValueIfChanged]=this.__closure;const centroid=getTouchesCentroid(event.allTouches);const spread=getTouchesSpread(event.allTouches,centroid);const state=gestureState.get();if(!state.pressed){gestureState.set({...INACTIVE_GESTURE_STATE,pressed:true,originX:centroid.x,originY:centroid.y,spread:spread});return;}updateSharedValueIfChanged(gestureState,{originX:centroid.x,originY:centroid.y,spread:spread});})" };
let closure_28 = { code: "(function VoicePanelPIPTsx8(event){let[updateSharedValueIfChanged,gestureState,getTouchesCentroid,getTouchesSpread]=this.__closure;const remainingTouches=event.allTouches.filter(function(touch){return!event.changedTouches.some(function(changedTouch){return changedTouch.id===touch.id;});});if(remainingTouches.length===0){updateSharedValueIfChanged(gestureState,{pressed:false});return;}const centroid=getTouchesCentroid(remainingTouches);updateSharedValueIfChanged(gestureState,{originX:centroid.x,originY:centroid.y,spread:getTouchesSpread(remainingTouches,centroid)});})" };
let closure_29 = { code: "(function VoicePanelPIPTsx9(event,manager){let[getTouchesCentroid,getTouchesSpread,gestureState,resizeEnabled,MIN_PINCH_SPAN,workletPipStateScale,clampPIPScale,workletPipStateWidth,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,windowDimensions,safeArea,pipAvoidanceSpecs,workletStateBegan,MIN_GESTURE_START,getClampedPIPPosition,wrapperDimensions,getScaledPIPContainerHeight,workletPipStateHeight,isDockEnabled,updateSharedValueIfChanged,wrapperOffset,scheduleOnRN,triggerIOSHaptic]=this.__closure;const centroid=getTouchesCentroid(event.allTouches);const spread=getTouchesSpread(event.allTouches,centroid);const state=gestureState.get();if(state.active){let offsetX=state.offsetX+centroid.x-state.originX;let offsetY=state.offsetY+centroid.y-state.originY;if(resizeEnabled&&state.spread>MIN_PINCH_SPAN&&spread>MIN_PINCH_SPAN){const previousScale=workletPipStateScale.get();const scale=clampPIPScale({scale:previousScale*(spread/state.spread),width:workletPipStateWidth,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),pipAvoidanceSpecs:pipAvoidanceSpecs.get()});if(scale!==previousScale){workletPipStateScale.set(scale);const scaleChange=scale/previousScale;offsetX+=(centroid.x-(state.baseX+offsetX))*(1-scaleChange);offsetY+=(centroid.y-(state.baseY+offsetY))*(1-scaleChange);}}gestureState.set({pressed:state.pressed,active:true,baseX:state.baseX,baseY:state.baseY,offsetX:offsetX,offsetY:offsetY,originX:centroid.x,originY:centroid.y,spread:spread});return;}if(event.state!==workletStateBegan)return;if(Math.abs(state.originX-centroid.x)>MIN_GESTURE_START||Math.abs(state.originY-centroid.y)>MIN_GESTURE_START||Math.abs(state.spread-spread)>MIN_GESTURE_START){const scale=workletPipStateScale.get();const{x:x,y:y}=getClampedPIPPosition({pipX:wrapperDimensions.get().pipX,pipY:wrapperDimensions.get().pipY,width:workletPipStateWidth*scale,height:getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,scale:scale}),windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top});gestureState.set({pressed:true,active:true,baseX:x,baseY:y,offsetX:0,offsetY:0,originX:centroid.x,originY:centroid.y,spread:spread});if(!isDockEnabled){updateSharedValueIfChanged(wrapperOffset,{gestureActive:true,x:0,y:0});}manager.activate();scheduleOnRN(triggerIOSHaptic);}})" };
let closure_30 = { code: "(function VoicePanelPIPTsx10({velocityX:velocityX,velocityY:velocityY}){let[gestureState,settlePIPPosition,isDockEnabled,updateSharedValueIfChanged,wrapperOffset,INACTIVE_GESTURE_STATE,scheduleOnRN,updateSourceTrackingView,resizeEnabled,setVoicePanelPIPScaleCached,workletPipStateScale]=this.__closure;const state=gestureState.get();settlePIPPosition(state,velocityX,velocityY);if(!isDockEnabled){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}gestureState.set(INACTIVE_GESTURE_STATE);scheduleOnRN(updateSourceTrackingView);if(resizeEnabled){scheduleOnRN(setVoicePanelPIPScaleCached,workletPipStateScale.get());}})" };
let closure_31 = { code: "(function VoicePanelPIPTsx11(){let[isDockEnabled,updateSharedValueIfChanged,wrapperOffset,gestureState,INACTIVE_GESTURE_STATE]=this.__closure;if(!isDockEnabled){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}gestureState.set(INACTIVE_GESTURE_STATE);})" };
let closure_32 = { code: "(function VoicePanelPIPTsx12(){let[scheduleOnRN,setFocused]=this.__closure;scheduleOnRN(setFocused,null);})" };
let closure_33 = { code: "(function VoicePanelPIPTsx13(){let[onMainTileTap,scheduleOnRN,pipMode,workletVoicePanelPIPModesInApp,setMode,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesHidden,showControls,hideControls]=this.__closure;if(onMainTileTap!=null){scheduleOnRN(onMainTileTap);}else if(pipMode===workletVoicePanelPIPModesInApp){scheduleOnRN(setMode,workletVoicePanelModesPanel);}else{if(controlsSpecs.get().mode===workletVoicePanelControlsModesHidden){scheduleOnRN(showControls);}else{scheduleOnRN(hideControls);}}})" };
let closure_34 = { code: "(function VoicePanelPIPTsx14(){let[scheduleOnRN,handleSecondaryPIPTap]=this.__closure;scheduleOnRN(handleSecondaryPIPTap);})" };
let closure_35 = { code: "(function VoicePanelPIPTsx15(values){let[gestureState,withSpring,PIP_LAYOUT_PHYSICS]=this.__closure;const active=gestureState.get().active;return{animations:{originX:withSpring(values.targetOriginX,PIP_LAYOUT_PHYSICS),originY:withSpring(values.targetOriginY,PIP_LAYOUT_PHYSICS),width:active?values.targetWidth:withSpring(values.targetWidth,PIP_LAYOUT_PHYSICS),height:active?values.targetHeight:withSpring(values.targetHeight,PIP_LAYOUT_PHYSICS)},initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight}};})" };
let closure_36 = { code: "(function VoicePanelPIPTsx16(){let[gestureState]=this.__closure;return gestureState.get().pressed;})" };
let closure_37 = { code: "(function VoicePanelPIPTsx17(pressed,previous){let[onGesturePressedChange,scheduleOnRN]=this.__closure;if(onGesturePressedChange!=null&&previous!=null&&pressed!==previous){scheduleOnRN(onGesturePressedChange,pressed);}})" };
let closure_38 = { code: "(function VoicePanelPIPTsx18(){let[getVoicePanelPIPBorderRadius,workletPipStateWidth,workletPipStateHeight,isDockEnabled]=this.__closure;return{borderRadius:getVoicePanelPIPBorderRadius(workletPipStateWidth,workletPipStateHeight,isDockEnabled)};})" };
let closure_39 = { code: "(function VoicePanelPIPTsx19(){let[workletPipStateHeight,workletPipStateScale]=this.__closure;return{height:workletPipStateHeight*workletPipStateScale.get()};})" };
function usePIPTileHandoff() {
  const pipHandoff = noop.useContext(VoicePanelStateContextDefault).pipHandoff;
  const mode = VoicePanelPIPStateContext.usePIPState().mode;
  const pIPCardsSettled = VoicePanelPIPHandoff.usePIPCardsSettled(pipHandoff);
  const obj4 = { isMainPIPActive: null != mode, cardArrivedInPIP: null, panelLayoutCommitted: null };
  let tmp3 = mode !== constants.IN_APP;
  const pIPPanelLayoutCommitted = VoicePanelPIPHandoff.usePIPPanelLayoutCommitted(pipHandoff);
  if (!tmp3) {
    tmp3 = pIPCardsSettled;
  }
  obj4.cardArrivedInPIP = tmp3;
  obj4.panelLayoutCommitted = pIPPanelLayoutCommitted;
  return obj4;
}
let closure_41 = noop.memo(function PIPWrapper(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  const pipHandoff = noop.useContext(transitionCleanUp(11778)).pipHandoff;
  const mode = transitionState(11789).usePIPState().mode;
  const obj = transitionState(11789);
  const pIPCardsSettled = transitionState(11787).usePIPCardsSettled(pipHandoff);
  const obj2 = transitionState(11787);
  const pIPPanelLayoutCommitted = transitionState(11787).usePIPPanelLayoutCommitted(pipHandoff);
  items = [transitionState, pIPPanelLayoutCommitted, transitionCleanUp];
  const effect = noop.useEffect(() => {
    if (tmp) {
      transitionCleanUp();
    }
    tmp = transitionState === native.TransitionStates.YEETED && pIPPanelLayoutCommitted;
  }, items);
  return closure_16(VoicePanelPIPTiles, {});
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIP.tsx");

export default noop.memo(function VoicePanelPIPWrapper() {
  const pIPState = VoicePanelPIPStateContext.usePIPState();
  ({ mode, showSecondaryPIP } = pIPState);
  if (null != mode) {
    const obj2 = { pipMode: mode };
    const tmp3 = obj2;
  }
  return closure_1_16(native.TransitionItem, { item: tmp3, renderItem: renderPIPWrapper });
});
export { usePIPTileHandoff };
export { VoicePanelPIPTiles };