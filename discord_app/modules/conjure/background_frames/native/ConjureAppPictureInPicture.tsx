// discord_app/modules/conjure/background_frames/native/ConjureAppPictureInPicture.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1714 from "../../../../../_runtime/metro/01714__.js";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import LegacyBaseButton from "../../../../../_runtime/07091_LegacyBaseButton.js";
import getGuildIdForEmbeddedSurfaceDefault from "../../../embedded_apps/utils/getGuildIdForEmbeddedSurface.tsx";
import useAccessibilityPressDefault from "../../../a11y/native/useAccessibilityPress.tsx";
import XSmallBoldIcon from "../../../../design/components/Icon/native/redesign/generated/XSmallBoldIcon.tsx";
import FrameRenderTargetDefault from "../../../frames/native/FrameRenderTarget.tsx";
import getConjureAppSoundButton from "../../app_channel/native/getConjureAppSoundButton.tsx";
import conjureFrameSound from "../conjureFrameSound.tsx";
import conjureBackgroundFrames from "../conjureBackgroundFrames.tsx";
import conjureAppPictureInPictureLayout from "conjureAppPictureInPictureLayout.tsx";
import conjureAppPictureInPictureActions2 from "conjureAppPictureInPictureActions.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../../frames/FramesStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";

const require = globalThis.__r;

const _modDef1661 = tmp(1661);
require = fn;
function StaticCard(arg0) {
  ({ frame, appName } = arg0);
  const tmp4 = getGuildIdForEmbeddedSurfaceDefault(frame.surface);
  _require = tmp4;
  const tmp = closure_17();
  items = [GuildStore];
  const items1 = [tmp4];
  const stateFromStores = require("initialize").useStateFromStores(items, () => GuildStore.getGuild(closure_0), items1);
  const obj2 = { style: tmp.card, children: null };
  let tmp9 = null;
  if (null != stateFromStores) {
    const obj3 = { guild: stateFromStores, size: tmp5(6775).GuildIconSizes.NORMAL };
    tmp9 = closure_10(GuildIconDefault, obj3);
    const tmp2Result = GuildIconDefault;
  }
  const items2 = [
    tmp9,
    closure_10(require("Text/Text").Text, {
      variant: "body-xs/semibold",
      color: "text-strong",
      lineClamp: 2,
      children: appName,
    }),
  ];
  obj2.children = items2;
  return closure_11(View, obj2);
}
function BadgeButton(arg0) {
  ({ accessibilityLabel, onPress } = arg0);
  _require = onPress;
  importDefault = undefined;
  ({ style, children } = arg0);
  const tmp3 = useAccessibilityPressDefault(onPress, accessibilityLabel);
  const tmp4 = _require;
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  obj = require("../../../../../_runtime/metro/01661__.js");
  items = [closure_19, require("timing/timing").withTiming, sharedValue, require("timingPresets").timingFast];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp6, tmp7, tmp8, tmp9] = items;
  class ConjureAppPictureInPictureTsx1 {
    constructor() {
      tmp = closure_0;
      num = 1;
      if (closure_1.get()) {
        num = 0.5;
      }
      obj = { opacity: tmp(num, closure_2) };
      return obj;
    }
  }
  let items1 = [tmp7, tmp8, tmp9];
  ConjureAppPictureInPictureTsx1.__closure = items1;
  ConjureAppPictureInPictureTsx1.__workletHash = 16989553803162;
  ConjureAppPictureInPictureTsx1.__initData = tmp6;
  let items2 = [onPress, sharedValue];
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    ConjureAppPictureInPictureTsx1,
  );
  const memo = noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const TapResult = Gesture.Tap();
    const runOnJSResult = Gesture.Tap().runOnJS(true);
    const maxDurationResult = Gesture.Tap().runOnJS(true).maxDuration(10000);
    items = [closure_20, c1];
    c0 = undefined;
    [tmp2, tmp3] = items;
    class ConjureAppPictureInPictureTsx2 {
      constructor() {
        result = closure_0.set(true);
        return;
      }
    }
    const items1 = [tmp3];
    ConjureAppPictureInPictureTsx2.__closure = items1;
    ConjureAppPictureInPictureTsx2.__workletHash = 4904964564806;
    ConjureAppPictureInPictureTsx2.__initData = tmp2;
    const maxDistanceResult = Gesture.Tap().runOnJS(true).maxDuration(10000).maxDistance(MIN_PAN_GESTURE_MOVE);
    const tmp = c1;
    const items2 = [closure_21, tmp, c0];
    c0 = undefined;
    c1 = undefined;
    [tmp4, tmp5, tmp6] = items2;
    class ConjureAppPictureInPictureTsx3 {
      constructor(arg0, arg1) {
        result = closure_0.set(false);
        if (arg1) {
          tmp2 = closure_1;
          tmp3 = closure_1();
        }
        return;
      }
    }
    const items3 = [tmp5, tmp6];
    ConjureAppPictureInPictureTsx3.__closure = items3;
    ConjureAppPictureInPictureTsx3.__workletHash = 10360025582443;
    ConjureAppPictureInPictureTsx3.__initData = tmp4;
    return Gesture.Tap()
      .runOnJS(true)
      .maxDuration(10000)
      .maxDistance(MIN_PAN_GESTURE_MOVE)
      .onBegin(ConjureAppPictureInPictureTsx2)
      .onFinalize(ConjureAppPictureInPictureTsx3);
  }, items2);
  const obj3 = { gesture: memo, children: null };
  const obj4 = { style: null, accessible: true, accessibilityRole: "button", accessibilityLabel };
  let items3 = [style, animatedStyle];
  obj4.style = items3;
  const merged = Object.assign(tmp3);
  obj4.children = children;
  obj3.children = closure_10(_modDef1661.View, obj4);
  return closure_10(tmp4(7091).GestureDetector, obj3);
}
function SoundBadge(canMute) {
  ({ frame, interactive } = canMute);
  const tmp = closure_17();
  obj = initialize;
  items = [FramesStore];
  const stateFromStores = obj.useStateFromStores(items, () => deviceMuted.isDeviceMuted());
  if (obj2.showsFrameSoundToggle(frame)) {
    const conjureAppSoundToggle = getConjureAppSoundButton.getConjureAppSoundToggle(
      frame.id,
      frame.data.userMuted,
      stateFromStores,
    );
    const items1 = [, ,];
    ({ badgeButton: arr2[0], soundButton: arr2[1] } = tmp);
    ({ IconComponent, accessibilityLabel, onPress } = conjureAppSoundToggle);
    if (interactive) {
      interactive = tmp.interactiveSoundButton;
    }
    items1[2] = interactive;
    const obj3 = { style: tmp.badge, children: null };
    const obj4 = {};
    const merged = Object.assign(obj);
    obj3.children = refs(IconComponent, obj4);
    const tmp12 = refs(View, obj3);
    if (canMute.canMute) {
      const obj5 = { style: items1, accessibilityLabel, onPress, children: tmp12 };
      let tmp7Result = refs(BadgeButton, obj5);
    } else {
      const obj6 = { style: items1, pointerEvents: "none", children: tmp12 };
      tmp7Result = refs(View, obj6);
    }
    return tmp7Result;
  } else {
    return null;
  }
  obj2 = conjureFrameSound;
}
function CloseButton(onPress) {
  const tmp = closure_17();
  obj = { style: null, accessibilityLabel: null, onPress: null, children: null };
  items = [,];
  ({ badgeButton: arr[0], closeButton: arr[1] } = tmp);
  obj.style = items;
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(util.t.VkMnR2);
  obj.onPress = onPress.onPress;
  const obj2 = { style: tmp.badge, children: null };
  const merged = Object.assign(obj);
  obj2.children = refs(XSmallBoldIcon.XSmallBoldIcon, {});
  obj.children = refs(View, obj2);
  return refs(BadgeButton, obj);
}
const View = fn(17).View;
let ThemeTypes = fn(1071).ThemeTypes;
const FramesConstants = fn(5481);
({ asLaunched: closure_8, FrameLayoutModes } = FramesConstants);
const MIN_PAN_GESTURE_MOVE = fn(11955).MIN_PAN_GESTURE_MOVE;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
let DeviceUtils = fn(5256);
DeviceUtils = DeviceUtils.getRamSize();
if (DeviceUtils == null) {
  DeviceUtils = Infinity;
}
let closure_12 = tmp4;
let closure_13 = { mass: 0.25, damping: 40, stiffness: 300, overshootClamping: true };
const duration = { mass: 0.4, damping: 22, stiffness: 220 };
let obj = { size: "xs", color: nativeDefault.colors.ICON_STRONG };
const sum = nativeDefault.space.PX_24 + 2 * nativeDefault.space.PX_6;
let closure_16 = {
  layoutMode: FrameLayoutModes.PIP,
  portraitSafeAreasConfig: fn(20131).DEFAULT_PORTRAIT_LETTERBOX_CONFIG,
};
const createStyles = fn(5299);
let obj3 = {
  window: null,
  content: null,
  mask: null,
  interactiveMask: null,
  handle: null,
  grip: null,
  card: null,
  badge: null,
  badgeButton: null,
  soundButton: null,
  interactiveSoundButton: null,
  closeButton: null,
};
const rect = {
  position: "absolute",
  top: 0,
  left: 0,
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3.window = rect;
obj3.content = { flex: 1 };
obj3.mask = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.lg };
let obj5 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.lg };
obj3.interactiveMask = {
  borderTopLeftRadius: nativeDefault.radii.none,
  borderTopRightRadius: nativeDefault.radii.none,
};
let obj6 = { borderTopLeftRadius: nativeDefault.radii.none, borderTopRightRadius: nativeDefault.radii.none };
obj3.handle = {
  height: fn(20275).INTERACTIVE_HANDLE_HEIGHT,
  alignItems: "center",
  justifyContent: "center",
  borderTopLeftRadius: nativeDefault.radii.lg,
  borderTopRightRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_MUTED,
};
obj3.grip = size;
const rect1 = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_8,
  padding: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj3.card = rect1;
let obj7 = {
  height: fn(20275).INTERACTIVE_HANDLE_HEIGHT,
  alignItems: "center",
  justifyContent: "center",
  borderTopLeftRadius: nativeDefault.radii.lg,
  borderTopRightRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj3.badge = {
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
const size1 = {
  position: "absolute",
  top: nativeDefault.space.PX_0,
  width: sum,
  height: sum,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};
obj3.badgeButton = size1;
let obj8 = {
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
obj3.soundButton = { left: nativeDefault.space.PX_0, borderTopLeftRadius: nativeDefault.radii.lg };
let obj9 = { left: nativeDefault.space.PX_0, borderTopLeftRadius: nativeDefault.radii.lg };
obj3.interactiveSoundButton = { top: fn(20275).INTERACTIVE_HANDLE_HEIGHT };
let obj10 = { top: fn(20275).INTERACTIVE_HANDLE_HEIGHT };
obj3.closeButton = { right: nativeDefault.space.PX_0, borderTopRightRadius: nativeDefault.radii.lg };
let closure_17 = createStyles.createStyles(obj3);
let closure_19 = {
  code: "(function ConjureAppPictureInPictureTsx1(){let[withTiming,pressed,timingFast]=this.__closure;return{opacity:withTiming(pressed.get()?0.5:1,timingFast)};})",
};
let closure_20 = {
  code: "(function ConjureAppPictureInPictureTsx2(){let[pressed]=this.__closure;pressed.set(true);})",
};
let closure_21 = {
  code: "(function ConjureAppPictureInPictureTsx3(_event,success){let[pressed,onPress]=this.__closure;pressed.set(false);if(success)onPress();})",
};
let closure_25 = {
  code: "(function ConjureAppPictureInPictureTsx4(specs){let[getPictureInPictureBounds,windowWidth,windowHeight,safeArea,windowSize]=this.__closure;return getPictureInPictureBounds({windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,size:windowSize,topAvoidance:specs.top,bottomAvoidance:specs.bottom});})",
};
let closure_26 = {
  code: "(function ConjureAppPictureInPictureTsx5(){let[closing,scheduleOnRN,closeAfterShrink]=this.__closure;closing.set(true);scheduleOnRN(closeAfterShrink);})",
};
let closure_27 = {
  code: "(function ConjureAppPictureInPictureTsx6(){let[moved,dragStart,clampToBounds,position,getBounds,avoidance,dragging,closeTargetShown]=this.__closure;moved.set(true);dragStart.set(clampToBounds(position.get(),getBounds(avoidance.get())));dragging.set(true);closeTargetShown.set(true);})",
};
let closure_28 = {
  code: "(function ConjureAppPictureInPictureTsx7(event){let[dragStart,position,isOverCloseTarget,closeTargetCenter,overCloseTarget,closeTargetHovered,scheduleOnRN,hapticOverCloseTarget]=this.__closure;const start=dragStart.get();position.set({x:start.x+event.translationX,y:start.y+event.translationY});const over=isOverCloseTarget({x:event.absoluteX,y:event.absoluteY},closeTargetCenter);if(over!==overCloseTarget.get()){overCloseTarget.set(over);closeTargetHovered.set(over);if(over)scheduleOnRN(hapticOverCloseTarget);}})",
};
let closure_29 = {
  code: "(function ConjureAppPictureInPictureTsx8(event){let[overCloseTarget,close,position,getSnappedPosition,getBounds,avoidance]=this.__closure;if(overCloseTarget.get()){close();return;}position.set(getSnappedPosition(position.get(),{x:event.velocityX,y:event.velocityY},getBounds(avoidance.get())));})",
};
let closure_30 = {
  code: "(function ConjureAppPictureInPictureTsx9(){let[dragging,overCloseTarget,closeTargetShown,closeTargetHovered]=this.__closure;dragging.set(false);overCloseTarget.set(false);closeTargetShown.set(false);closeTargetHovered.set(false);})",
};
let closure_31 = {
  code: "(function ConjureAppPictureInPictureTsx10(_event,success){let[open]=this.__closure;if(success)open();})",
};
let closure_32 = {
  code: "(function ConjureAppPictureInPictureTsx11(){let[dragging,overCloseTarget,closing,position,clampToBounds,getBounds,avoidance,DRAGGING_SCALE,closeTargetCenter,windowSize,OVER_CLOSE_TARGET_SCALE,FOLLOW_SPRING,SETTLE_SPRING,withTiming,CLOSE_ANIMATION_MS,withSpring]=this.__closure;const isDragging=dragging.get();const onCloseTarget=overCloseTarget.get()||closing.get();let{x:x,y:y}=isDragging?position.get():clampToBounds(position.get(),getBounds(avoidance.get()));let scale=isDragging?DRAGGING_SCALE:1;if(onCloseTarget){x=closeTargetCenter.x-windowSize.width/2;y=closeTargetCenter.y-windowSize.height/2;scale=closing.get()?0:OVER_CLOSE_TARGET_SCALE;}const spring=isDragging&&!onCloseTarget?FOLLOW_SPRING:SETTLE_SPRING;return{width:windowSize.width,height:windowSize.height,opacity:closing.get()?withTiming(0,{duration:CLOSE_ANIMATION_MS}):1,transform:[{translateX:withSpring(x,spring)},{translateY:withSpring(y,spring)},{scale:withSpring(scale,spring)}]};})",
};
let obj11 = { right: nativeDefault.space.PX_0, borderTopRightRadius: nativeDefault.radii.lg };
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/ConjureAppPictureInPicture.tsx");

export default noop.memo(function ConjureAppPictureInPicture(frameId) {
  frameId = frameId.frameId;
  _require = frameId;
  const stackOffset = frameId.stackOffset;
  importDefault = stackOffset;
  size = frameId.size;
  dependencyMap = size;
  ({ windowWidth, windowHeight, safeArea, avoidance } = frameId);
  safeArea = avoidance;
  const closeTargetCenter = frameId.closeTargetCenter;
  c4 = closeTargetCenter;
  const closeTargetShown = frameId.closeTargetShown;
  c5 = closeTargetShown;
  const closeTargetHovered = frameId.closeTargetHovered;
  c6 = closeTargetHovered;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  let sharedValue4;
  let callback1;
  let callback2;
  let callback4;
  let callback5;
  let memo2;
  let tmp = callback1();
  items = [c5];
  let items1 = [frameId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => React5(FramesStore.getFrame(c0)),
    items1,
  );
  ThemeTypes = stateFromStores;
  obj = require("initialize");
  let applicationId;
  if (stateFromStores != null) {
    applicationId = stateFromStores.applicationId;
  }
  const getOrFetchApplication = require("useGetOrFetchApplications").useGetOrFetchApplication(applicationId);
  let str;
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  c8 = str;
  let obj2 = require("useGetOrFetchApplications");
  const tmp7 =
    2 ===
    require("EmbeddedAppShimExperiment").useEmbeddedAppShimVersion(
      require("conjureAppPictureInPictureActions").CONJURE_APP_PICTURE_IN_PICTURE_LOCATION,
    );
  c9 = tmp7;
  const tmp2Result = require("EmbeddedAppShimExperiment");
  let result = require("conjureAppPictureInPictureFrames").isConjureAppPictureInPictureInteractive(
    stateFromStores,
    c12,
  );
  c10 = result;
  let items2 = [result, size];
  const memo = safeArea.useMemo(() => conjureAppPictureInPictureLayout.getPictureInPictureWindowSize(c2, c10), items2);
  let items3 = [
    closure_25,
    require("conjureAppPictureInPictureLayout").getPictureInPictureBounds,
    windowWidth,
    windowHeight,
    safeArea,
    memo,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  safeArea = undefined;
  c4 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items3;
  class ConjureAppPictureInPictureTsx4 {
    constructor(arg0) {
      obj = {
        windowWidth: closure_1,
        windowHeight: closure_2,
        safeArea: closure_3,
        size: closure_4,
        topAvoidance: frameId.top,
        bottomAvoidance: frameId.bottom,
      };
      return closure_0(obj);
    }
  }
  let items4 = [tmp12, tmp13, tmp14, tmp15, tmp16];
  ConjureAppPictureInPictureTsx4.__closure = items4;
  ConjureAppPictureInPictureTsx4.__workletHash = 5117941240630;
  ConjureAppPictureInPictureTsx4.__initData = tmp11;
  let items5 = [windowWidth, windowHeight, safeArea, memo];
  const callback = safeArea.useCallback(ConjureAppPictureInPictureTsx4, items5);
  c11 = callback;
  const tmp2Result10 = require("conjureAppPictureInPictureFrames");
  let tmp8 = c12;
  const tmp2Result11 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue = tmp2Result11.useSharedValue(
    require("conjureAppPictureInPictureLayout").getStackedPosition(stackOffset, callback(avoidance.get())),
  );
  c12 = sharedValue;
  const tmp2Result12 = require("conjureAppPictureInPictureLayout");
  const sharedValue1 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(sharedValue.get());
  c13 = sharedValue1;
  const tmp2Result13 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  c14 = sharedValue2;
  let items6 = [avoidance, callback, stackOffset, sharedValue2, sharedValue];
  const effect = obj5.useEffect(() => {
    if (!duration.get()) {
      const result = _undefined8.set(
        conjureAppPictureInPictureLayout.getStackedPosition(c1, _undefined7(safeArea.get())),
      );
    }
  }, items6);
  const tmp2Result14 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue3 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  c15 = sharedValue3;
  const tmp2Result15 = require("../../../../../_runtime/metro/01661__.js");
  sharedValue4 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  const tmp2Result16 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue5 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  let items7 = [frameId];
  callback1 = obj5.useCallback(() => {
    const tmp = React5(FramesStore.getFrame(c0));
    if (null != tmp) {
      const result = conjureBackgroundFrames.returnToConjureFrameSurface(tmp);
    }
  }, items7);
  let items8 = [frameId, str];
  callback2 = obj5.useCallback(
    () => conjureAppPictureInPictureActions2.showConjureAppPictureInPictureActions(c0, c8),
    items8,
  );
  let items9 = [frameId];
  const callback3 = obj5.useCallback(() => {
    const timerId = setTimeout(() => c1(c2[31])(_undefined), 180);
  }, items9);
  const items10 = [
    closure_26,
    sharedValue5,
    require("../../../../../_runtime/metro/01714__.js").scheduleOnRN,
    callback3,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp27, tmp28, tmp29, tmp30] = items10;
  class ConjureAppPictureInPictureTsx5 {
    constructor() {
      result = closure_0.set(true);
      tmp2 = closure_1(closure_2);
      return;
    }
  }
  const items11 = [tmp28, tmp29, tmp30];
  ConjureAppPictureInPictureTsx5.__closure = items11;
  ConjureAppPictureInPictureTsx5.__workletHash = 6488143319835;
  ConjureAppPictureInPictureTsx5.__initData = tmp27;
  const items12 = [sharedValue5, callback3];
  callback4 = obj5.useCallback(ConjureAppPictureInPictureTsx5, items12);
  callback5 = obj5.useCallback(
    () =>
      _undefined(windowHeight[33]).triggerHapticFeedback(
        _undefined(windowHeight[33]).HapticFeedbackTypes.IMPACT_MEDIUM,
      ),
    [],
  );
  const items13 = [
    avoidance,
    callback4,
    sharedValue1,
    sharedValue3,
    callback,
    callback5,
    result,
    sharedValue2,
    callback1,
    sharedValue4,
    sharedValue,
    callback2,
    closeTargetCenter,
    closeTargetHovered,
    closeTargetShown,
  ];
  const memo1 = obj5.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const maxPointersResult = Gesture.Pan().maxPointers(1);
    items = [closure_27, c14, c13, conjureAppPictureInPictureLayout.clampToBounds, c12, c11, c3, c15, c5];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
    class ConjureAppPictureInPictureTsx6 {
      constructor() {
        result = closure_0.set(true);
        value = closure_3.get();
        result1 = closure_1.set(closure_2(value, closure_4(closure_5.get())));
        result2 = closure_6.set(true);
        result3 = closure_7.set(true);
        return;
      }
    }
    const items1 = [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
    ConjureAppPictureInPictureTsx6.__closure = items1;
    ConjureAppPictureInPictureTsx6.__workletHash = 8281085916212;
    ConjureAppPictureInPictureTsx6.__initData = tmp9;
    const minDistanceResult = Gesture.Pan().maxPointers(1).minDistance(MIN_PAN_GESTURE_MOVE);
    const tmp6 = c3;
    const tmp8 = c5;
    const items2 = [
      closure_28,
      c13,
      c12,
      conjureAppPictureInPictureLayout.isOverCloseTarget,
      c4,
      sharedValue4,
      c6,
      _mod1714.scheduleOnRN,
      callback5,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items2;
    class ConjureAppPictureInPictureTsx7 {
      constructor(arg0) {
        point = closure_0.get();
        point1 = { x: point.x + arg0.translationX, y: point.y + arg0.translationY };
        result = closure_1.set(point1);
        point2 = { x: arg0.absoluteX, y: arg0.absoluteY };
        tmp2 = closure_2(point2, closure_3);
        obj3 = closure_4;
        if (tmp2 !== closure_4.get()) {
          result1 = obj3.set(tmp2);
          tmp4 = closure_5;
          result2 = closure_5.set(tmp2);
          if (tmp2) {
            tmp6 = closure_6;
            tmp7 = closure_7;
            tmp8 = closure_6(closure_7);
          }
        }
        return;
      }
    }
    const items3 = [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28];
    ConjureAppPictureInPictureTsx7.__closure = items3;
    ConjureAppPictureInPictureTsx7.__workletHash = 1820802032611;
    ConjureAppPictureInPictureTsx7.__initData = tmp20;
    const onStartResult = Gesture.Pan()
      .maxPointers(1)
      .minDistance(MIN_PAN_GESTURE_MOVE)
      .onStart(ConjureAppPictureInPictureTsx6);
    const tmp19 = c6;
    const items4 = [
      closure_29,
      sharedValue4,
      callback4,
      c12,
      conjureAppPictureInPictureLayout.getSnappedPosition,
      c11,
      tmp6,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items4;
    class ConjureAppPictureInPictureTsx8 {
      constructor(arg0) {
        if (closure_0.get()) {
          tmp8 = closure_1;
          tmp9 = closure_1();
        } else {
          tmp = arg0;
          tmp2 = closure_2;
          tmp3 = closure_3;
          point = { x: null, y: null };
          ({ velocityX: obj.x, velocityY: obj.y } = arg0);
          tmp5 = closure_4;
          tmp6 = closure_5;
          value = closure_2.get();
          result = closure_2.set(closure_3(value, point, closure_4(closure_5.get())));
        }
        return;
      }
    }
    const items5 = [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35];
    ConjureAppPictureInPictureTsx8.__closure = items5;
    ConjureAppPictureInPictureTsx8.__workletHash = 2102313652243;
    ConjureAppPictureInPictureTsx8.__initData = tmp29;
    const onUpdateResult = Gesture.Pan()
      .maxPointers(1)
      .minDistance(MIN_PAN_GESTURE_MOVE)
      .onStart(ConjureAppPictureInPictureTsx6)
      .onUpdate(ConjureAppPictureInPictureTsx7);
    const items6 = [closure_30, c15, sharedValue4, tmp8, tmp19];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp36, tmp37, tmp38, tmp39, tmp40] = items6;
    class ConjureAppPictureInPictureTsx9 {
      constructor() {
        result = closure_0.set(false);
        result1 = closure_1.set(false);
        result2 = closure_2.set(false);
        result3 = closure_3.set(false);
        return;
      }
    }
    const items7 = [tmp37, tmp38, tmp39, tmp40];
    ConjureAppPictureInPictureTsx9.__closure = items7;
    ConjureAppPictureInPictureTsx9.__workletHash = 5804317807681;
    ConjureAppPictureInPictureTsx9.__initData = tmp36;
    const onFinalizeResult = Gesture.Pan()
      .maxPointers(1)
      .minDistance(MIN_PAN_GESTURE_MOVE)
      .onStart(ConjureAppPictureInPictureTsx6)
      .onUpdate(ConjureAppPictureInPictureTsx7)
      .onEnd(ConjureAppPictureInPictureTsx8)
      .onFinalize(ConjureAppPictureInPictureTsx9);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onEndResult = Gesture.Pan()
      .maxPointers(1)
      .minDistance(MIN_PAN_GESTURE_MOVE)
      .onStart(ConjureAppPictureInPictureTsx6)
      .onUpdate(ConjureAppPictureInPictureTsx7)
      .onEnd(ConjureAppPictureInPictureTsx8);
    const LongPressResult = Gesture2.LongPress();
    const runOnJSResult = Gesture2.LongPress().runOnJS(true);
    const onStartResult1 = Gesture2.LongPress().runOnJS(true).minDuration(400).onStart(callback2);
    const Gesture3 = LegacyBaseButton.Gesture;
    const minDurationResult = Gesture2.LongPress().runOnJS(true).minDuration(400);
    const TapResult = Gesture3.Tap();
    const items8 = [closure_31, callback1];
    c0 = undefined;
    [tmp43, tmp44] = items8;
    class ConjureAppPictureInPictureTsx10 {
      constructor(arg0, arg1) {
        if (arg1) {
          tmp = closure_0;
          tmp2 = closure_0();
        }
        return;
      }
    }
    const items9 = [tmp44];
    ConjureAppPictureInPictureTsx10.__closure = items9;
    ConjureAppPictureInPictureTsx10.__workletHash = 5483540211134;
    ConjureAppPictureInPictureTsx10.__initData = tmp43;
    const onEndResult1 = Gesture3.Tap().runOnJS(true).onEnd(ConjureAppPictureInPictureTsx10);
    obj = { windowGesture: null, handleGesture: null };
    const Gesture4 = LegacyBaseButton.Gesture;
    if (c10) {
      obj.windowGesture = Gesture4.Tap().enabled(false);
      const Gesture5 = LegacyBaseButton.Gesture;
      obj.handleGesture = Gesture5.Race(onFinalizeResult, onStartResult1, onEndResult1);
      let tmp46 = obj;
      const TapResult1 = Gesture4.Tap();
    } else {
      obj.windowGesture = Gesture4.Race(onFinalizeResult, onStartResult1, onEndResult1);
      tmp46 = obj;
    }
    return tmp46;
  }, items13);
  ({ handleGesture, windowGesture } = memo1);
  const tmp2Result17 = require("../../../../../_runtime/metro/01661__.js");
  const items14 = [
    closure_32,
    sharedValue3,
    sharedValue4,
    sharedValue5,
    sharedValue,
    require("conjureAppPictureInPictureLayout").clampToBounds,
    callback,
    avoidance,
    1.05,
    closeTargetCenter,
    memo,
    0.4,
    c13,
    c14,
    require("timing/timing").withTiming,
    180,
    require("spring/spring").withSpring,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  safeArea = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  ThemeTypes = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  [
    tmp34,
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
  ] = items14;
  class ConjureAppPictureInPictureTsx11 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      if (!value1) {
        tmp3 = closure_2;
        value1 = closure_2.get();
      }
      if (value) {
        tmp10 = closure_3;
        value2 = closure_3.get();
      } else {
        tmp4 = closure_4;
        tmp5 = closure_3;
        tmp7 = closure_5;
        tmp8 = closure_6;
        value3 = closure_3.get();
        value2 = closure_4(value3, closure_5(closure_6.get()));
      }
      ({ x, y } = value2);
      num = 1;
      num2 = 1;
      if (value) {
        num2 = closure_7;
      }
      if (value1) {
        tmp11 = closure_8;
        tmp12 = closure_9;
        num3 = 2;
        tmp15 = closure_2;
        diff = closure_8.x - closure_9.width / 2;
        diff1 = closure_8.y - closure_9.height / 2;
        num4 = 0;
        if (!closure_2.get()) {
          num4 = closure_10;
        }
        num2 = num4;
        y = diff1;
        x = diff;
      }
      if (value) {
        if (!value1) {
          tmp16 = closure_11;
        }
        size = { width: null, height: null, opacity: null, transform: null };
        tmp17 = closure_9;
        ({ width: obj.width, height: obj.height } = closure_9);
        tmp18 = closure_2;
        if (closure_2.get()) {
          tmp19 = closure_13;
          obj1 = { duration: null };
          tmp20 = closure_14;
          obj1.duration = closure_14;
          num5 = 0;
          num = closure_13(0, obj1);
        }
        size.opacity = num;
        obj6 = { translateX: null };
        tmp21 = closure_15;
        obj6.translateX = closure_15(x, tmp16);
        items = [, ,];
        items[0] = obj6;
        obj7 = { translateY: null };
        obj7.translateY = closure_15(y, tmp16);
        items[1] = obj7;
        obj8 = { scale: null };
        obj8.scale = closure_15(num2, tmp16);
        items[2] = obj8;
        size.transform = items;
        return size;
      }
      tmp16 = closure_12;
      return;
    }
  }
  const items15 = [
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
  ];
  ConjureAppPictureInPictureTsx11.__closure = items15;
  ConjureAppPictureInPictureTsx11.__workletHash = 14536841169314;
  ConjureAppPictureInPictureTsx11.__initData = tmp34;
  const items16 = [stateFromStores, str, tmp7];
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    ConjureAppPictureInPictureTsx11,
  );
  memo2 = obj5.useMemo(() => {
    if (null != c7) {
      const conjureAppPictureInPictureActions = conjureAppPictureInPictureActions2.getConjureAppPictureInPictureActions(
        tmp,
        c8,
        c9,
      );
      let mapped = conjureAppPictureInPictureActions.map((label, index) => {
        let str = "activate";
        if (0 !== index) {
          const _HermesInternal = HermesInternal;
          str = "action-" + index;
        }
        return { name: str, label: label.label, onPress: label.onPress };
      });
    } else {
      mapped = [];
    }
    return mapped;
  }, items16);
  [][0] = memo2;
  if (null == stateFromStores) {
    return null;
  } else {
    let obj3 = {
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityActions: null,
      onAccessibilityAction: null,
    };
    const intl = tmp2(1114).intl;
    let obj4 = { appName: str };
    obj3.accessibilityLabel = intl.formatToPlainString(_modDef4434.dPf03z, obj4);
    obj3.accessibilityActions = memo2.map((name) => ({ name: name.name, label: name.label }));
    obj3.onAccessibilityAction = tmp52;
    const obj6 = { theme: ThemeTypes.DARK, children: null };
    const obj7 = { style: null, children: null };
    const items17 = [tmp.window, animatedStyle];
    obj7.style = items17;
    let tmp69Result = null;
    if (null != handleGesture) {
      const obj8 = { gesture: handleGesture, children: null };
      const obj9 = { style: tmp.handle, accessible: true };
      const merged = Object.assign(obj3);
      const obj10 = { style: tmp.grip };
      obj9.children = tmp69(c4, obj10);
      obj8.children = tmp69(c4, obj9);
      tmp69Result = tmp69(tmp2(7091).GestureDetector, obj8);
    }
    const items18 = [tmp69Result, , ,];
    const obj11 = { gesture: windowGesture, children: null };
    const obj12 = { style: tmp.content, accessible: !result };
    if (result) {
      obj3 = {};
    }
    const merged1 = Object.assign(obj3);
    const items19 = [tmp.mask];
    let interactiveMask = result;
    if (result) {
      interactiveMask = tmp.interactiveMask;
    }
    const obj13 = { style: null, pointerEvents: null, children: null };
    items19[1] = interactiveMask;
    obj13.style = items19;
    let str2 = "none";
    if (result) {
      str2 = "auto";
    }
    obj13.pointerEvents = str2;
    const obj14 = { frameId, level: tmp2(12681).FrameStackLevel.AboveAppContent, presentation: sharedValue4 };
    const items20 = [c10(FrameRenderTargetDefault, obj14)];
    let tmp69Result2 = null;
    if (tmp8) {
      const obj15 = { frame: stateFromStores, appName: str };
      tmp69Result2 = tmp69(callback2, obj15);
    }
    items20[1] = tmp69Result2;
    obj13.children = items20;
    obj12.children = c11(c4, obj13);
    obj11.children = c10(c4, obj12);
    items18[1] = c10(tmp2(7091).GestureDetector, obj11);
    const obj16 = { frame: stateFromStores, canMute: tmp7, interactive: result };
    items18[2] = c10(SoundBadge, obj16);
    const obj17 = { onPress: callback4 };
    items18[3] = c10(CloseButton, obj17);
    obj7.children = items18;
    obj6.children = c11(_modDef1661.View, obj7);
    return c10(tmp2(5332).ThemeContextProvider, obj6);
  }
  const tmp2Result18 = require("../../../../../_runtime/metro/01661__.js");
});
export const SHOWS_STATIC_CARD = DeviceUtils < 4;
