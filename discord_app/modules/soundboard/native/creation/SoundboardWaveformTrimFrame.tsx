// discord_app/modules/soundboard/native/creation/SoundboardWaveformTrimFrame.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import LegacyBaseButton from "../../../../../_runtime/06984_LegacyBaseButton.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1659 = _mod1659;

require = fn;
function InnerCorner(corner) {
  corner = corner.corner;
  const tmp = closure_13();
  let tmp2 = "topLeft" === corner;
  let tmp3 = tmp2;
  if (!tmp2) {
    tmp3 = "topRight" === corner;
  }
  if (!tmp2) {
    tmp2 = "bottomLeft" === corner;
  }
  let str3 = "bottom";
  let str4 = "bottom";
  if (tmp3) {
    str4 = "top";
  }
  const obj = { [str4]: 2 };
  let str5 = "right";
  let str6 = "right";
  if (tmp2) {
    str6 = "left";
  }
  obj[str6] = PX_12;
  if (tmp3) {
    str3 = "top";
  }
  const obj2 = { [str3]: -4 };
  if (tmp2) {
    str5 = "left";
  }
  obj2[str5] = -4;
  const obj3 = { style: null, pointerEvents: "none", children: null };
  items = [tmp.innerCorner, obj];
  obj3.style = items;
  const obj4 = { style: null };
  const items1 = [tmp.innerCornerRing, obj2];
  obj4.style = items1;
  obj3.children = hasOwnProperty(View, obj4);
  return hasOwnProperty(View, obj3);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const PX_12 = nativeDefault.space.PX_12;
const lg = nativeDefault.radii.lg;
let closure_8 = 1 / fn(20561).WAVEFORM_BAR_COUNT;
let items = [{ name: "increment" }, { name: "decrement" }];
let items1 = [
  {
    code: "(function getTrimWindowLimits_SoundboardWaveformTrimFrameTsx1(durationMs,maxLengthMs){let[MIN_TRIM_WINDOW_MS]=this.__closure;const maxLength=durationMs>0?Math.min(1,maxLengthMs/durationMs):1;return{minLength:Math.min(MIN_TRIM_WINDOW_MS/durationMs,maxLength),maxLength:maxLength};})",
  },
  500,
];
let closure_129_0;
[tmp3, tmp4] = items1;
function getTrimWindowLimits(arg0, arg1) {
  let num = 1;
  if (arg0 > 0) {
    const _Math = Math;
    num = Math.min(1, arg1 / arg0);
  }
  return { minLength: Math.min(require / arg0, num), maxLength: num };
}
let items2 = [tmp4];
getTrimWindowLimits.__closure = items2;
getTrimWindowLimits.__workletHash = 7668414870964;
getTrimWindowLimits.__initData = tmp3;
let items3 = [
  {
    code: "(function moveTrimWindow_SoundboardWaveformTrimFrameTsx2(window,delta){const length=window.end-window.start;const start=Math.min(Math.max(window.start+delta,0),1-length);return{start:start,end:start+length};})",
  },
];
[tmp5] = items3;
function moveTrimWindow(end, arg1) {
  const diff = end.end - end.start;
  const bound = Math.min(Math.max(end.start + arg1, 0), 1 - diff);
  return { start: bound, end: bound + diff };
}
moveTrimWindow.__workletHash = 11647210261889;
moveTrimWindow.__initData = tmp5;
let items4 = [
  {
    code: "(function resizeTrimWindowStart_SoundboardWaveformTrimFrameTsx3(window,nextStart,limits){const lowest=Math.max(0,window.end-limits.maxLength);const highest=window.end-limits.minLength;return{start:Math.min(Math.max(nextStart,lowest),highest),end:window.end};})",
  },
];
[tmp6] = items4;
function resizeTrimWindowStart(end, arg1, minLength) {
  const obj = { start: null, end: end.end };
  const diff = end.end - minLength.minLength;
  obj.start = Math.min(Math.max(arg1, Math.max(0, end.end - minLength.maxLength)), diff);
  return obj;
}
resizeTrimWindowStart.__workletHash = 6357528471453;
resizeTrimWindowStart.__initData = tmp6;
let items5 = [
  {
    code: "(function resizeTrimWindowEnd_SoundboardWaveformTrimFrameTsx4(window,nextEnd,limits){const lowest=window.start+limits.minLength;const highest=Math.min(1,window.start+limits.maxLength);return{start:window.start,end:Math.max(Math.min(nextEnd,highest),lowest)};})",
  },
];
[tmp7] = items5;
function resizeTrimWindowEnd(start, arg1, minLength) {
  const sum = start.start + minLength.minLength;
  return { start: start.start, end: Math.max(Math.min(arg1, Math.min(1, start.start + minLength.maxLength)), sum) };
}
resizeTrimWindowEnd.__workletHash = 16561760729733;
resizeTrimWindowEnd.__initData = tmp7;
const createStyles = fn(5204);
let obj2 = {
  container: { position: "absolute", top: 0, left: 0 },
  frame: { position: "absolute", top: -2, borderRadius: lg, overflow: "hidden" },
  frameSide: null,
  frameStartSide: null,
  frameEndSide: null,
  frameEdge: null,
  frameTopEdge: null,
  frameBottomEdge: null,
  innerCorner: null,
  innerCornerRing: null,
  sideTouchTarget: null,
  grip: null,
  disabled: null,
};
const rect = {
  position: "absolute",
  top: 0,
  bottom: 0,
  width: PX_12,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.frameSide = rect;
obj2.frameStartSide = { left: 0 };
obj2.frameEndSide = { right: 0 };
const rect1 = {
  position: "absolute",
  left: PX_12,
  right: PX_12,
  height: 2,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.frameEdge = rect1;
obj2.frameTopEdge = { top: 0 };
obj2.frameBottomEdge = { bottom: 0 };
obj2.innerCorner = { position: "absolute", width: 4, height: 4, overflow: "hidden" };
let size = {
  position: "absolute",
  width: 16,
  height: 16,
  borderWidth: 4,
  borderRadius: 8,
  borderColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.innerCornerRing = size;
obj2.sideTouchTarget = {
  position: "absolute",
  top: 0,
  bottom: 0,
  width: 44,
  alignItems: "center",
  justifyContent: "center",
};
const size1 = {
  width: 3,
  height: "45%",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_OVERLAY_LIGHT,
  opacity: 0.8,
};
obj2.grip = size1;
obj2.disabled = { opacity: 0.5 };
let closure_13 = createStyles.createStyles(obj2);
let closure_14 = ["topLeft", "topRight", "bottomLeft", "bottomRight"];
let closure_16 = {
  code: "(function SoundboardWaveformTrimFrameTsx5(next){let[startRatio,endRatio,lastNotifiedStart,NOTIFY_STEP_RATIO,lastNotifiedEnd,runOnJS,onChange]=this.__closure;startRatio.set(next.start);endRatio.set(next.end);if(Math.abs(next.start-lastNotifiedStart.get())>=NOTIFY_STEP_RATIO||Math.abs(next.end-lastNotifiedEnd.get())>=NOTIFY_STEP_RATIO){lastNotifiedStart.set(next.start);lastNotifiedEnd.set(next.end);runOnJS(onChange)(next);}})",
};
let closure_17 = {
  code: "(function SoundboardWaveformTrimFrameTsx6(){let[gestureBeginStart,startRatio,gestureBeginEnd,endRatio,lastNotifiedStart,lastNotifiedEnd]=this.__closure;gestureBeginStart.set(startRatio.get());gestureBeginEnd.set(endRatio.get());lastNotifiedStart.set(startRatio.get());lastNotifiedEnd.set(endRatio.get());})",
};
let closure_18 = {
  code: "(function SoundboardWaveformTrimFrameTsx7(event){let[gestureBeginStart,gestureBeginEnd,applyWindow,getNextWindow,width]=this.__closure;const begin={start:gestureBeginStart.get(),end:gestureBeginEnd.get()};applyWindow(getNextWindow(begin,event.translationX/width));})",
};
let closure_19 = {
  code: "(function SoundboardWaveformTrimFrameTsx8(){let[runOnJS,onChange,startRatio,endRatio]=this.__closure;runOnJS(onChange)({start:startRatio.get(),end:endRatio.get()});})",
};
let closure_20 = {
  code: "(function SoundboardWaveformTrimFrameTsx9(begin,delta){let[resizeTrimWindowStart,limits]=this.__closure;return resizeTrimWindowStart(begin,begin.start+delta,limits);})",
};
let closure_21 = {
  code: "(function SoundboardWaveformTrimFrameTsx10(begin,delta){let[resizeTrimWindowEnd,limits]=this.__closure;return resizeTrimWindowEnd(begin,begin.end+delta,limits);})",
};
let closure_22 = {
  code: "(function SoundboardWaveformTrimFrameTsx11(){let[startRatio,width,SIDE_BORDER_WIDTH,endRatio]=this.__closure;return{left:startRatio.get()*width-SIDE_BORDER_WIDTH,width:(endRatio.get()-startRatio.get())*width+SIDE_BORDER_WIDTH*2};})",
};
let closure_23 = {
  code: "(function SoundboardWaveformTrimFrameTsx12(){let[startRatio,width,SIDE_BORDER_WIDTH,HANDLE_TOUCH_WIDTH]=this.__closure;return{left:startRatio.get()*width-SIDE_BORDER_WIDTH/2-HANDLE_TOUCH_WIDTH/2};})",
};
let closure_24 = {
  code: "(function SoundboardWaveformTrimFrameTsx13(){let[endRatio,width,SIDE_BORDER_WIDTH,HANDLE_TOUCH_WIDTH]=this.__closure;return{left:endRatio.get()*width+SIDE_BORDER_WIDTH/2-HANDLE_TOUCH_WIDTH/2};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardWaveformTrimFrame.tsx");

export default function SoundboardWaveformTrimFrame(width) {
  width = width.width;
  _require = width;
  ({ height, startRatio } = width);
  importDefault = startRatio;
  const endRatio = width.endRatio;
  dependencyMap = endRatio;
  ({ window: _window, limits } = width);
  noop = limits;
  const onChange = width.onChange;
  c4 = onChange;
  let flag = width.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let callback;
  let callback1;
  const tmp = closure_13();
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(1);
  const obj2 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj3 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue3 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(1);
  items = [
    closure_16,
    startRatio,
    endRatio,
    sharedValue2,
    sharedValue2,
    sharedValue3,
    require("../../../../../_runtime/metro/01659__.js").runOnJS,
    onChange,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  class SoundboardWaveformTrimFrameTsx5 {
    constructor(arg0) {
      result = closure_0.set(width.start);
      result1 = closure_1.set(width.end);
      obj = closure_2;
      tmp4 = Math.abs(width.start - closure_2.get()) >= closure_3;
      if (!tmp4) {
        _Math = Math;
        tmp5 = closure_4;
        tmp4 = Math.abs(width.end - closure_4.get()) >= tmp3;
      }
      if (tmp4) {
        result2 = obj.set(width.start);
        tmp7 = closure_4;
        result3 = closure_4.set(width.end);
        tmp9 = closure_5;
        tmp10 = closure_6;
        tmp11 = closure_5(closure_6)(width);
      }
      return;
    }
  }
  let items1 = [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  SoundboardWaveformTrimFrameTsx5.__closure = items1;
  SoundboardWaveformTrimFrameTsx5.__workletHash = 5503816565531;
  SoundboardWaveformTrimFrameTsx5.__initData = tmp8;
  let items2 = [startRatio, endRatio, sharedValue2, sharedValue3, onChange];
  callback = noop.useCallback(SoundboardWaveformTrimFrameTsx5, items2);
  let items3 = [
    width,
    flag,
    startRatio,
    endRatio,
    sharedValue,
    sharedValue1,
    sharedValue2,
    sharedValue3,
    callback,
    onChange,
  ];
  callback1 = obj5.useCallback((arg0) => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const activeOffsetXResult = Gesture.Pan().activeOffsetX([-8, 8]);
    const failOffsetYResult = Gesture.Pan().activeOffsetX([-8, 8]).failOffsetY([-6, 6]);
    items = [closure_17, c6, c1, sharedValue1, c2, sharedValue2, sharedValue3];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
    class SoundboardWaveformTrimFrameTsx6 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(closure_3.get());
        result2 = closure_4.set(closure_1.get());
        result3 = closure_5.set(closure_3.get());
        return;
      }
    }
    const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13];
    SoundboardWaveformTrimFrameTsx6.__closure = items1;
    SoundboardWaveformTrimFrameTsx6.__workletHash = 1572323819256;
    SoundboardWaveformTrimFrameTsx6.__initData = tmp7;
    const enabledResult = Gesture.Pan().activeOffsetX([-8, 8]).failOffsetY([-6, 6]).enabled(!c5);
    const tmp4 = c1;
    const tmp6 = c2;
    const items2 = [closure_18, c6, sharedValue1, callback, arg0, c0];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
    class SoundboardWaveformTrimFrameTsx7 {
      constructor(arg0) {
        obj = { start: closure_0.get(), end: closure_1.get() };
        tmp = closure_2(closure_3(obj, arg0.translationX / closure_4));
        return;
      }
    }
    const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19];
    SoundboardWaveformTrimFrameTsx7.__closure = items3;
    SoundboardWaveformTrimFrameTsx7.__workletHash = 3938607383577;
    SoundboardWaveformTrimFrameTsx7.__initData = tmp14;
    const onBeginResult = Gesture.Pan()
      .activeOffsetX([-8, 8])
      .failOffsetY([-6, 6])
      .enabled(!c5)
      .onBegin(SoundboardWaveformTrimFrameTsx6);
    const items4 = [closure_19, _mod1659.runOnJS, c4, tmp4, tmp6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp20, tmp21, tmp22, tmp23, tmp24] = items4;
    class SoundboardWaveformTrimFrameTsx8 {
      constructor() {
        obj = { start: null, end: null };
        tmp = closure_0(closure_1);
        obj.start = closure_2.get();
        obj.end = closure_3.get();
        tmpResult = tmp(obj);
        return;
      }
    }
    const items5 = [tmp21, tmp22, tmp23, tmp24];
    SoundboardWaveformTrimFrameTsx8.__closure = items5;
    SoundboardWaveformTrimFrameTsx8.__workletHash = 6579110816679;
    SoundboardWaveformTrimFrameTsx8.__initData = tmp20;
    return Gesture.Pan()
      .activeOffsetX([-8, 8])
      .failOffsetY([-6, 6])
      .enabled(!c5)
      .onBegin(SoundboardWaveformTrimFrameTsx6)
      .onUpdate(SoundboardWaveformTrimFrameTsx7)
      .onFinalize(SoundboardWaveformTrimFrameTsx8);
  }, items3);
  let items4 = [callback1];
  let items5 = [callback1, limits];
  const memo = obj5.useMemo(() => callback1(moveTrimWindow), items4);
  const items6 = [callback1, limits];
  const memo1 = obj5.useMemo(() => {
    items = [closure_20, resizeTrimWindowStart, c3];
    [tmp, tmp2, tmp3] = items;
    class SoundboardWaveformTrimFrameTsx9 {
      constructor(arg0, arg1) {
        return closure_0(arg0, arg0.start + arg1, closure_1);
      }
    }
    const items1 = [tmp2, tmp3];
    SoundboardWaveformTrimFrameTsx9.__closure = items1;
    SoundboardWaveformTrimFrameTsx9.__workletHash = 14574192730726;
    SoundboardWaveformTrimFrameTsx9.__initData = tmp;
    return callback1(SoundboardWaveformTrimFrameTsx9);
  }, items5);
  const memo2 = obj5.useMemo(() => {
    items = [closure_21, resizeTrimWindowEnd, c3];
    [tmp, tmp2, tmp3] = items;
    class SoundboardWaveformTrimFrameTsx10 {
      constructor(arg0, arg1) {
        return closure_0(arg0, arg0.end + arg1, closure_1);
      }
    }
    const items1 = [tmp2, tmp3];
    SoundboardWaveformTrimFrameTsx10.__closure = items1;
    SoundboardWaveformTrimFrameTsx10.__workletHash = 13456706071793;
    SoundboardWaveformTrimFrameTsx10.__initData = tmp;
    return callback1(SoundboardWaveformTrimFrameTsx10);
  }, items6);
  const obj4 = require("../../../../../_runtime/metro/01659__.js");
  const items7 = [closure_22, startRatio, width, sharedValue1, endRatio];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp22, tmp23, tmp24, tmp25, tmp26] = items7;
  class SoundboardWaveformTrimFrameTsx11 {
    constructor() {
      obj = { left: closure_0.get() * closure_1 - closure_2, width: null };
      value = closure_3.get();
      obj.width = (value - closure_0.get()) * closure_1 + 2 * closure_2;
      return obj;
    }
  }
  const items8 = [tmp23, tmp24, tmp25, tmp26];
  SoundboardWaveformTrimFrameTsx11.__closure = items8;
  SoundboardWaveformTrimFrameTsx11.__workletHash = 12407533988794;
  SoundboardWaveformTrimFrameTsx11.__initData = tmp22;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    SoundboardWaveformTrimFrameTsx11,
  );
  const tmp2Result = require("../../../../../_runtime/metro/01659__.js");
  const items9 = [closure_23, startRatio, width, sharedValue1, 44];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32] = items9;
  class SoundboardWaveformTrimFrameTsx12 {
    constructor() {
      obj = { left: closure_0.get() * closure_1 - closure_2 / 2 - closure_3 / 2 };
      return obj;
    }
  }
  const items10 = [tmp29, tmp30, tmp31, tmp32];
  SoundboardWaveformTrimFrameTsx12.__closure = items10;
  SoundboardWaveformTrimFrameTsx12.__workletHash = 11113988213351;
  SoundboardWaveformTrimFrameTsx12.__initData = tmp28;
  const animatedStyle1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    SoundboardWaveformTrimFrameTsx12,
  );
  const tmp2Result3 = require("../../../../../_runtime/metro/01659__.js");
  const items11 = [closure_24, endRatio, width, sharedValue1, 44];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp34, tmp35, tmp36, tmp37, tmp38] = items11;
  class SoundboardWaveformTrimFrameTsx13 {
    constructor() {
      obj = { left: closure_0.get() * closure_1 + closure_2 / 2 - closure_3 / 2 };
      return obj;
    }
  }
  const items12 = [tmp35, tmp36, tmp37, tmp38];
  SoundboardWaveformTrimFrameTsx13.__closure = items12;
  SoundboardWaveformTrimFrameTsx13.__workletHash = 3357970144128;
  SoundboardWaveformTrimFrameTsx13.__initData = tmp34;
  const items13 = [tmp.container, { width, height }];
  let disabled = null;
  const animatedStyle2 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    SoundboardWaveformTrimFrameTsx13,
  );
  if (flag) {
    disabled = tmp.disabled;
  }
  const obj6 = { style: items13, pointerEvents: null, children: null };
  items13[2] = disabled;
  let str = "box-none";
  if (flag) {
    str = "none";
  }
  obj6.pointerEvents = str;
  const obj7 = { gesture: memo, children: null };
  const obj8 = {
    style: null,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: null,
    accessibilityState: null,
    accessibilityValue: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    children: null,
  };
  const items14 = [tmp.frame, { height: height + 4 }, animatedStyle];
  obj8.style = items14;
  const intl = tmp2(1113).intl;
  obj8.accessibilityLabel = intl.string(require("util").t.t1uaic);
  obj8.accessibilityState = { disabled: flag };
  const range = { min: 0, max: 100, now: Math.round(100 * _window.start) };
  obj8.accessibilityValue = range;
  obj8.accessibilityActions = sharedValue3;
  obj8.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    if (!c5) {
      if ("increment" === nativeEvent.nativeEvent.actionName) {
        let tmp4 = closure_8;
      } else {
        tmp4 = -closure_8;
      }
      value = _undefined2.get();
      if (typeof tmp === "function") {
        const diff = _undefined3.get() - value;
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.min(Math.max(value + tmp4, 0), 1 - diff);
        const obj3 = { start: bound, end: bound + diff };
        const result = _undefined2.set(obj3.start);
        const result1 = _undefined3.set(obj3.end);
        _undefined5(obj3);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  };
  const obj10 = { style: null };
  const items15 = [,];
  ({ frameSide: arr16[0], frameStartSide: arr16[1] } = tmp);
  obj10.style = items15;
  const items16 = [c5(c4, obj10), , , ,];
  const obj11 = { style: null };
  const items17 = [,];
  ({ frameSide: arr18[0], frameEndSide: arr18[1] } = tmp);
  obj11.style = items17;
  items16[1] = c5(c4, obj11);
  const obj12 = { style: null };
  const items18 = [,];
  ({ frameEdge: arr19[0], frameTopEdge: arr19[1] } = tmp);
  obj12.style = items18;
  items16[2] = c5(c4, obj12);
  const obj13 = { style: null };
  const items19 = [,];
  ({ frameEdge: arr20[0], frameBottomEdge: arr20[1] } = tmp);
  obj13.style = items19;
  items16[3] = c5(c4, obj13);
  items16[4] = closure_14.map((corner) => _undefined6(InnerCorner, { corner }, corner));
  obj8.children = items16;
  obj7.children = c6(_modDef1659.View, obj8);
  const items20 = [c5(require("LegacyBaseButton").GestureDetector, obj7), ,];
  const obj14 = { gesture: memo1, children: null };
  const obj15 = {
    style: null,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: null,
    accessibilityState: null,
    accessibilityValue: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    children: null,
  };
  const items21 = [tmp.sideTouchTarget, animatedStyle1];
  obj15.style = items21;
  const intl2 = tmp2(1113).intl;
  obj15.accessibilityLabel = intl2.string(require("util").t["+BTvw8"]);
  obj15.accessibilityState = { disabled: flag };
  const range1 = { min: 0, max: 100, now: Math.round(100 * _window.start) };
  obj15.accessibilityValue = range1;
  obj15.accessibilityActions = sharedValue3;
  obj15.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    if (!c5) {
      value = _undefined2.get();
      const value2 = _undefined3.get();
      if (typeof resizeTrimWindowStart === "function") {
        const _Math = Math;
        const obj3 = { start: null, end: null };
        const _Math2 = Math;
        const _Math3 = Math;
        const diff = value2 - c3.minLength;
        obj3.start = Math.min(Math.max(tmp7, Math.max(0, value2 - c3.maxLength)), diff);
        obj3.end = value2;
        const result = _undefined2.set(obj3.start);
        const result1 = _undefined3.set(obj3.end);
        _undefined5(obj3);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  };
  obj15.children = c5(c4, { style: tmp.grip });
  obj14.children = c5(_modDef1659.View, obj15);
  items20[1] = c5(require("LegacyBaseButton").GestureDetector, obj14);
  const obj17 = { gesture: memo2, children: null };
  const obj18 = {
    style: null,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: null,
    accessibilityState: null,
    accessibilityValue: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    children: null,
  };
  const items22 = [tmp.sideTouchTarget, animatedStyle2];
  obj18.style = items22;
  const intl3 = tmp2(1113).intl;
  obj18.accessibilityLabel = intl3.string(require("util").t.bBgBYo);
  obj18.accessibilityState = { disabled: flag };
  const range2 = { min: 0, max: 100, now: Math.round(100 * _window.end) };
  obj18.accessibilityValue = range2;
  obj18.accessibilityActions = sharedValue3;
  obj18.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    if (!c5) {
      value = _undefined2.get();
      if (typeof resizeTrimWindowEnd === "function") {
        const _Math = Math;
        const sum = value + c3.minLength;
        const obj3 = { start: value, end: null };
        const _Math2 = Math;
        const _Math3 = Math;
        obj3.end = Math.max(Math.min(tmp6, Math.min(1, value + c3.maxLength)), sum);
        const result = _undefined2.set(obj3.start);
        const result1 = c2.set(obj3.end);
        _undefined5(obj3);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  };
  obj18.children = c5(c4, { style: tmp.grip });
  obj17.children = c5(_modDef1659.View, obj18);
  items20[2] = c5(require("LegacyBaseButton").GestureDetector, obj17);
  obj6.children = items20;
  return c6(c4, obj6);
}
export const SIDE_BORDER_WIDTH = PX_12;
export const TOP_BORDER_WIDTH = 2;
export const OUTER_RADIUS = lg;
export { getTrimWindowLimits };
export function getTrimInMs(memo1, result1, result1) {
  if (result1 >= 1) {
    const _Math = Math;
    const rounded = Math.floor(result1);
    const _Math2 = Math;
    const _Math3 = Math;
    const _Math4 = Math;
    const bound = Math.min(Math.max(Math.round(memo1.start * result1), 0), rounded - 1);
    const obj = { startMs: bound, endMs: null };
    const _Math5 = Math;
    const _Math6 = Math;
    const _Math7 = Math;
    const _Math8 = Math;
    const bound1 = Math.max(Math.round(memo1.end * result1), bound + 1);
    obj.endMs = Math.min(bound1, rounded, bound + Math.floor(result1));
    return obj;
  }
  return null;
}
