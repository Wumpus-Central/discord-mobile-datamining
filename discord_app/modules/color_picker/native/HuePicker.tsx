// discord_app/modules/color_picker/native/HuePicker.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1659 from "../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../_runtime/metro/01712__.js";
import LinearGradientDefault from "../../../../_runtime/05752_LinearGradient.js";
import ColorPickerUtils from "ColorPickerUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let closure_8 = [0, 60, 120, 180, 240, 300, 360];
const createStyles = fn(5204);
let obj2 = {
  container: { justifyContent: "center", alignItems: "center" },
  containerFullWidth: { alignSelf: "stretch", overflow: "visible" },
  slider: null,
  colorBar: null,
  colorBarFullWidth: null,
  colorBarInner: null,
  colorBarInnerFullWidth: null,
};
let size = {
  left: 0,
  position: "absolute",
  borderColor: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY,
  width: 24,
  height: 36,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 2,
};
obj2.slider = size;
obj2.colorBar = { borderRadius: nativeDefault.radii.xs };
obj2.colorBarFullWidth = { width: "100%" };
obj2.colorBarInner = { minWidth: 240, height: 32 };
obj2.colorBarInnerFullWidth = { minWidth: 0, width: "100%" };
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = {
  code: "(function HuePickerTsx1(event){let[hue,normalizeValue,barWidth,onPanUpdate,scheduleOnRN]=this.__closure;hue.set(normalizeValue(event.x/barWidth.get())*360);onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})",
};
let closure_11 = {
  code: "(function HuePickerTsx2(event){let[hue,normalizeValue,barWidth,onPanUpdate,scheduleOnRN]=this.__closure;hue.set(normalizeValue(event.x/barWidth.get())*360);onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})",
};
let closure_12 = {
  code: "(function HuePickerTsx3(){let[onPanFinalize,scheduleOnRN]=this.__closure;onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})",
};
let closure_13 = {
  code: '(function HuePickerTsx4(){let[hslToRgbWorklet,hue,saturation,lightness,fullWidth,sliderWidth,barWidth]=this.__closure;const rgb=hslToRgbWorklet({h:hue.get(),s:saturation,l:lightness});const centerOffset=fullWidth?sliderWidth.get()/2:0;return{backgroundColor:"rgb("+rgb[0]+", "+rgb[1]+", "+rgb[2]+")",transform:[{translateX:barWidth.get()*hue.get()/360-centerOffset}]};})',
};
let closure_14 = {
  code: "(function HuePickerTsx5(){let[hue,normalizeValue,step,onPanUpdate,scheduleOnRN,onPanFinalize]=this.__closure;hue.set(normalizeValue((hue.get()+step)/360)*360);onPanUpdate!=null&&scheduleOnRN(onPanUpdate);onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})",
};
let closure_15 = {
  code: "(function HuePickerTsx6(){let[sliderHeight,barHeight,fullWidth,sliderWidth]=this.__closure;const paddingTop=sliderHeight.get()-barHeight.get()>0?(sliderHeight.get()-barHeight.get())/2:0;const paddingLeft=fullWidth?0:sliderWidth.get()/2;return{paddingTop:paddingTop,paddingBottom:paddingTop,paddingLeft:paddingLeft,paddingRight:paddingLeft};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/color_picker/native/HuePicker.tsx");

export default function HuePicker(hue) {
  hue = hue.hue;
  _require = hue;
  const onPanUpdate = hue.onPanUpdate;
  importDefault = onPanUpdate;
  const onPanFinalize = hue.onPanFinalize;
  dependencyMap = onPanFinalize;
  let num = hue.saturation;
  ({ style, colorBarInnerStyle, sliderStyle } = hue);
  if (num === undefined) {
    num = 1;
  }
  c3 = num;
  let num2 = hue.lightness;
  if (num2 === undefined) {
    num2 = 0.5;
  }
  noop = num2;
  let flag = hue.fullWidth;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = closure_9();
  const sharedValue = require("../../../../_runtime/metro/01659__.js").useSharedValue(0);
  c5 = sharedValue;
  let obj = require("../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01659__.js").useSharedValue(tmp.slider.height);
  let obj2 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01659__.js").useSharedValue(tmp.colorBarInner.height);
  let obj3 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue3 = require("../../../../_runtime/metro/01659__.js").useSharedValue(0);
  c6 = sharedValue3;
  let obj4 = require("../../../../_runtime/metro/01659__.js");
  items = [
    closure_10,
    hue,
    require("ColorPickerUtils").normalizeValue,
    sharedValue3,
    onPanUpdate,
    require("../../../../_runtime/metro/01712__.js").scheduleOnRN,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
  const obj6 = { onBegin: null, onUpdate: null, onFinalize: null };
  class HuePickerTsx1 {
    constructor(arg0) {
      result = closure_0.set(360 * closure_1(hue.x / closure_2.get()));
      if (null != closure_3) {
        tmp3 = closure_4;
        tmp4 = closure_4(tmp2);
      }
      return;
    }
  }
  let items1 = [tmp9, tmp10, tmp11, tmp12, tmp13];
  HuePickerTsx1.__closure = items1;
  HuePickerTsx1.__workletHash = 2888417885837;
  HuePickerTsx1.__initData = tmp8;
  obj6.onBegin = HuePickerTsx1;
  const items2 = [
    closure_11,
    hue,
    require("ColorPickerUtils").normalizeValue,
    sharedValue3,
    onPanUpdate,
    require("../../../../_runtime/metro/01712__.js").scheduleOnRN,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
  class HuePickerTsx2 {
    constructor(arg0) {
      result = closure_0.set(360 * closure_1(hue.x / closure_2.get()));
      if (null != closure_3) {
        tmp3 = closure_4;
        tmp4 = closure_4(tmp2);
      }
      return;
    }
  }
  const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19];
  HuePickerTsx2.__closure = items3;
  HuePickerTsx2.__workletHash = 1340523300494;
  HuePickerTsx2.__initData = tmp14;
  obj6.onUpdate = HuePickerTsx2;
  const items4 = [closure_12, onPanFinalize, require("../../../../_runtime/metro/01712__.js").scheduleOnRN];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items4;
  class HuePickerTsx3 {
    constructor() {
      if (null != closure_0) {
        tmp2 = closure_1;
        tmp3 = closure_1(tmp);
      }
      return;
    }
  }
  const items5 = [tmp21, tmp22];
  HuePickerTsx3.__closure = items5;
  HuePickerTsx3.__workletHash = 10163270248416;
  HuePickerTsx3.__initData = tmp20;
  obj6.onFinalize = HuePickerTsx3;
  const items6 = [num, num2];
  const panGesture = require("LegacyBaseButton").usePanGesture(obj6);
  const memo = noop.useMemo(
    () =>
      closure_8.map((h) => {
        const tmp = s(c0(c2[7]).hslToRgbWorklet({ h, s, l }), 3);
        return "rgb(" + tmp[0] + ", " + tmp[1] + ", " + tmp[2] + ")";
      }),
    items6,
  );
  const obj5 = require("LegacyBaseButton");
  const items7 = [
    closure_13,
    require("ColorPickerUtils").hslToRgbWorklet,
    hue,
    num,
    num2,
    flag,
    sharedValue,
    sharedValue3,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items7;
  class HuePickerTsx4 {
    constructor() {
      obj = { h: closure_1.get(), s: closure_2, l: closure_3 };
      obj2 = closure_1;
      tmp = closure_0(obj);
      num = 0;
      if (closure_4) {
        tmp2 = closure_5;
        num2 = 2;
        num = closure_5.get() / 2;
      }
      obj1 = { backgroundColor: "rgb(" + tmp[0] + ", " + tmp[1] + ", " + tmp[2] + ")", transform: null };
      obj5 = { translateX: null };
      value = closure_6.get();
      obj5.translateX = (value * obj2.get()) / 360 - num;
      items = [];
      items[0] = obj5;
      obj1.transform = items;
      return obj1;
    }
  }
  const items8 = [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  HuePickerTsx4.__closure = items8;
  HuePickerTsx4.__workletHash = 9466436421270;
  HuePickerTsx4.__initData = tmp25;
  const items9 = [sharedValue];
  const animatedStyle = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(HuePickerTsx4);
  const items10 = [sharedValue3];
  const callback = obj7.useCallback((nativeEvent) => {
    const result = _undefined4.set(nativeEvent.nativeEvent.layout.width);
  }, items9);
  const callback1 = obj7.useCallback((nativeEvent) => {
    const result = _undefined5.set(nativeEvent.nativeEvent.layout.width);
  }, items10);
  const items11 = [hue, onPanUpdate, onPanFinalize];
  const memo1 = obj7.useMemo(() => {
    const obj = { name: "hue-up", label: null };
    const intl = _undefined(s[10]).intl;
    obj.label = intl.string(_undefined(s[10]).t.Feh0EL);
    items = [obj];
    const obj2 = { name: "hue-down", label: null };
    const intl2 = _undefined(s[10]).intl;
    obj2.label = intl2.string(_undefined(s[10]).t.wKyPGI);
    items[1] = obj2;
    return items;
  }, []);
  const callback2 = obj7.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    let num = 10;
    if ("hue-up" !== nativeEvent.actionName) {
      let num2 = null;
      if ("hue-down" === nativeEvent.actionName) {
        num2 = -10;
      }
      num = num2;
    }
    if (null != num) {
      items = [closure_14, c0, ColorPickerUtils.normalizeValue, num, c1, _mod1712.scheduleOnRN, c2];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      c5 = undefined;
      [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7] = items;
      class HuePickerTsx5 {
        constructor() {
          result = closure_0.set(360 * closure_1((closure_0.get() + closure_2) / 360));
          if (null != closure_3) {
            tmp3 = closure_4;
            tmp4 = closure_4(tmp2);
          }
          if (null != closure_5) {
            tmp6 = closure_4;
            tmp7 = closure_4(tmp5);
          }
          return;
        }
      }
      const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7];
      HuePickerTsx5.__closure = items1;
      HuePickerTsx5.__workletHash = 9734408359925;
      HuePickerTsx5.__initData = tmp;
      _mod1712.scheduleOnUI(HuePickerTsx5);
    }
  }, items11);
  const tmp2Result = require("../../../../_runtime/metro/01659__.js");
  const items12 = [closure_15, sharedValue1, sharedValue2, flag, sharedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp38, tmp39, tmp40, tmp41, tmp42] = items12;
  class HuePickerTsx6 {
    constructor() {
      obj = closure_0;
      obj2 = closure_1;
      value = closure_0.get();
      paddingTop = 0;
      if (value - closure_1.get() > 0) {
        value1 = obj.get();
        num2 = 2;
        paddingTop = (value1 - obj2.get()) / 2;
      }
      paddingLeft = 0;
      if (!closure_2) {
        tmp3 = closure_3;
        num4 = 2;
        paddingLeft = closure_3.get() / 2;
      }
      return { paddingTop, paddingBottom: paddingTop, paddingLeft, paddingRight: paddingLeft };
    }
  }
  const items13 = [tmp39, tmp40, tmp41, tmp42];
  HuePickerTsx6.__closure = items13;
  HuePickerTsx6.__workletHash = 10850743188842;
  HuePickerTsx6.__initData = tmp38;
  const animatedStyle1 = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(HuePickerTsx6);
  const items14 = [tmp.container, , ,];
  let containerFullWidth = flag;
  if (flag) {
    containerFullWidth = tmp.containerFullWidth;
  }
  const obj8 = { style: items14, children: null };
  items14[1] = containerFullWidth;
  items14[2] = style;
  items14[3] = animatedStyle1;
  const obj9 = { gesture: panGesture, children: null };
  const obj10 = { colors: memo, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, style: null, children: null };
  const items15 = [tmp.colorBar];
  let colorBarFullWidth = flag;
  const tmp2Result2 = require("../../../../_runtime/metro/01659__.js");
  if (flag) {
    colorBarFullWidth = tmp.colorBarFullWidth;
  }
  items15[1] = colorBarFullWidth;
  obj10.style = items15;
  const obj11 = {
    accessible: true,
    accessibilityLabel: null,
    accessibilityHint: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    onLayout: null,
    style: null,
  };
  let intl = tmp2(1113).intl;
  obj11.accessibilityLabel = intl.string(require("util").t["2d7Mkg"]);
  let intl2 = tmp2(1113).intl;
  obj11.accessibilityHint = intl2.string(require("util").t.X2x0MF);
  obj11.accessibilityActions = memo1;
  obj11.onAccessibilityAction = callback2;
  obj11.onLayout = callback1;
  const items16 = [tmp.colorBarInner, ,];
  if (flag) {
    flag = tmp.colorBarInnerFullWidth;
  }
  items16[1] = flag;
  items16[2] = colorBarInnerStyle;
  obj11.style = items16;
  obj10.children = c6(c5, obj11);
  obj9.children = c6(LinearGradientDefault, obj10);
  const items17 = [c6(require("LegacyBaseButton").GestureDetector, obj9)];
  const obj12 = { onLayout: callback, pointerEvents: "box-none", style: null };
  const items18 = [tmp.slider, sliderStyle, animatedStyle];
  obj12.style = items18;
  items17[1] = c6(_modDef1659.View, obj12);
  obj8.children = items17;
  return closure_7(_modDef1659.View, obj8);
}
