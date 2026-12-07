// discord_app/modules/color_picker/native/SaturationValueColorPicker.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1658 from "../../../../_runtime/metro/01658__.js";
import _mod1711 from "../../../../_runtime/metro/01711__.js";
import LinearGradientDefault from "../../../../_runtime/05735_LinearGradient.js";
import ColorPickerUtils from "ColorPickerUtils.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1658 = _mod1658;

require = fn;
function ColorBox(arg0) {
  ({ hue, colorBoxStyle, colorBoxInnerStyle } = arg0);
  const tmp = closure_8();
  [tmp3, tmp4] = noop.useState("rgb(0,0,0)");
  const tmp2 = _slicedToArray(noop.useState("rgb(0,0,0)"), 2);
  items = [closure_9, ColorPickerUtils.hslToRgbWorklet, hue];
  c0 = undefined;
  c1 = undefined;
  [tmp7, tmp8, tmp9] = items;
  class SaturationValueColorPickerTsx1 {
    constructor() {
      obj = { h: closure_1.get(), s: 1, l: 0.5 };
      return closure_0(obj);
    }
  }
  const items1 = [tmp8, tmp9];
  SaturationValueColorPickerTsx1.__closure = items1;
  SaturationValueColorPickerTsx1.__workletHash = 16511625483345;
  SaturationValueColorPickerTsx1.__initData = tmp7;
  const items2 = [closure_10, _mod1711.scheduleOnRN, tmp4];
  c0 = undefined;
  c1 = undefined;
  [tmp10, tmp11, tmp12] = items2;
  class SaturationValueColorPickerTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = globalThis;
        _HermesInternal = HermesInternal;
        str = ")";
        str2 = ", ";
        str3 = "rgb(";
        str4 = ", ";
        str5 = ", ";
        tmp4 = closure_0(closure_1, "rgb(" + arg0[0] + ", " + arg0[1] + ", " + arg0[2] + ")");
      }
      return;
    }
  }
  const items3 = [tmp11, tmp12];
  SaturationValueColorPickerTsx2.__closure = items3;
  SaturationValueColorPickerTsx2.__workletHash = 3512294390005;
  SaturationValueColorPickerTsx2.__initData = tmp10;
  const animatedReaction = _mod1658.useAnimatedReaction(SaturationValueColorPickerTsx1, SaturationValueColorPickerTsx2);
  const obj2 = { style: null, colors: null, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, children: null };
  const items4 = [tmp.colorBox, colorBoxStyle];
  obj2.style = items4;
  const items5 = ["rgb(255,255,255)", tmp3];
  obj2.colors = items5;
  const obj3 = { colors: ["rgba(0, 0, 0, 0)", "#000"], children: null };
  const obj4 = { style: null };
  const items6 = [tmp.colorBoxInner, colorBoxInnerStyle];
  obj4.style = items6;
  const tmp14 = LinearGradientDefault;
  obj3.children = timestampProducer(View, obj4);
  obj2.children = timestampProducer(LinearGradientDefault, obj3);
  return timestampProducer(tmp14, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5186);
let obj2 = {
  container: { justifyContent: "center", alignItems: "center", position: "relative" },
  selector: null,
  colorBox: null,
  colorBoxInner: null,
};
let size = {
  top: 0,
  left: 0,
  position: "absolute",
  width: 24,
  height: 24,
  borderRadius: nativeDefault.radii.md,
  borderWidth: 2,
};
obj2.selector = size;
obj2.colorBox = { overflow: "hidden", borderRadius: nativeDefault.radii.xs };
obj2.colorBoxInner = { minHeight: 240, minWidth: 240 };
let closure_8 = createStyles.createStyles(obj2);
let closure_9 = {
  code: "(function SaturationValueColorPickerTsx1(){let[hslToRgbWorklet,hue]=this.__closure;return hslToRgbWorklet({h:hue.get(),s:1,l:0.5});})",
};
let closure_10 = {
  code: '(function SaturationValueColorPickerTsx2(result,previous){let[scheduleOnRN,setColor]=this.__closure;if(result!==previous)scheduleOnRN(setColor,"rgb("+result[0]+", "+result[1]+", "+result[2]+")");})',
};
let closure_12 = {
  code: "(function SaturationValueColorPickerTsx3(event){let[saturation,normalizeValue,width,value,height,onPanUpdate,scheduleOnRN]=this.__closure;saturation.set(normalizeValue(event.x/width));value.set(1-normalizeValue(event.y/height));onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})",
};
let closure_13 = {
  code: "(function SaturationValueColorPickerTsx4(event){let[saturation,normalizeValue,width,value,height,onPanUpdate,scheduleOnRN]=this.__closure;saturation.set(normalizeValue(event.x/width));value.set(1-normalizeValue(event.y/height));onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})",
};
let closure_14 = {
  code: "(function SaturationValueColorPickerTsx5(){let[onPanFinalize,scheduleOnRN]=this.__closure;onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})",
};
let closure_15 = {
  code: '(function SaturationValueColorPickerTsx6(){let[hsvToRgbWorklet,hue,saturation,value,colorBoxWidth,colorBoxHeight]=this.__closure;const rgb=hsvToRgbWorklet({h:hue.get(),s:saturation.get(),v:value.get()});const bgRgb=hsvToRgbWorklet({h:hue.get(),s:0,v:Math.round(1-value.get())});return{backgroundColor:"rgb("+rgb[0]+", "+rgb[1]+", "+rgb[2]+")",transform:[{translateX:colorBoxWidth*saturation.get()},{translateY:colorBoxHeight*(1-value.get())}],borderColor:"rgb("+bgRgb[0]+", "+bgRgb[1]+", "+bgRgb[2]+")"};})',
};
let closure_16 = {
  code: "(function SaturationValueColorPickerTsx7(){let[actionName,saturation,normalizeValue,ACCESSIBILITY_STEP,value,onPanUpdate,scheduleOnRN,onPanFinalize]=this.__closure;switch(actionName){case'saturation-up':saturation.set(normalizeValue(saturation.get()+ACCESSIBILITY_STEP));break;case'saturation-down':saturation.set(normalizeValue(saturation.get()-ACCESSIBILITY_STEP));break;case'brightness-up':value.set(normalizeValue(value.get()+ACCESSIBILITY_STEP));break;case'brightness-down':value.set(normalizeValue(value.get()-ACCESSIBILITY_STEP));break;default:return;}onPanUpdate!=null&&scheduleOnRN(onPanUpdate);onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/color_picker/native/SaturationValueColorPicker.tsx");

export default function SaturationValueColorPicker(value) {
  ({ hue, saturation } = value);
  _require = saturation;
  value = value.value;
  const onPanUpdate = value.onPanUpdate;
  const onPanFinalize = value.onPanFinalize;
  c3 = onPanFinalize;
  noop = undefined;
  let first2;
  ({ style, colorBoxStyle, colorBoxInnerStyle, selectorStyle } = value);
  let tmp = first2();
  let tmp2 = c3(noop.useState(0), 2);
  const first = tmp2[0];
  noop = first;
  const tmp4 = c3(noop.useState(0), 2);
  const first1 = tmp4[0];
  closure_7 = tmp4[1];
  const tmp6 = c3(noop.useState(0), 2);
  first2 = tmp6[0];
  closure_9 = tmp6[1];
  items = [
    closure_12,
    saturation,
    require("ColorPickerUtils").normalizeValue,
    first,
    value,
    first1,
    onPanUpdate,
    require("../../../../_runtime/metro/01711__.js").scheduleOnRN,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
  let obj3 = { onBegin: null, onUpdate: null, onFinalize: null };
  class SaturationValueColorPickerTsx3 {
    constructor(arg0) {
      result = closure_0.set(closure_1(value.x / closure_2));
      result1 = closure_3.set(1 - closure_1(value.y / closure_4));
      if (null != closure_5) {
        tmp4 = closure_6;
        tmp5 = closure_6(tmp3);
      }
      return;
    }
  }
  let items1 = [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  SaturationValueColorPickerTsx3.__closure = items1;
  SaturationValueColorPickerTsx3.__workletHash = 12886468679050;
  SaturationValueColorPickerTsx3.__initData = tmp10;
  obj3.onBegin = SaturationValueColorPickerTsx3;
  const items2 = [
    closure_13,
    saturation,
    require("ColorPickerUtils").normalizeValue,
    first,
    value,
    first1,
    onPanUpdate,
    require("../../../../_runtime/metro/01711__.js").scheduleOnRN,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items2;
  class SaturationValueColorPickerTsx4 {
    constructor(arg0) {
      result = closure_0.set(closure_1(value.x / closure_2));
      result1 = closure_3.set(1 - closure_1(value.y / closure_4));
      if (null != closure_5) {
        tmp4 = closure_6;
        tmp5 = closure_6(tmp3);
      }
      return;
    }
  }
  const items3 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25];
  SaturationValueColorPickerTsx4.__closure = items3;
  SaturationValueColorPickerTsx4.__workletHash = 11287600813869;
  SaturationValueColorPickerTsx4.__initData = tmp18;
  obj3.onUpdate = SaturationValueColorPickerTsx4;
  const items4 = [closure_14, onPanFinalize, require("../../../../_runtime/metro/01711__.js").scheduleOnRN];
  _require = undefined;
  importDefault = undefined;
  [tmp26, tmp27, tmp28] = items4;
  class SaturationValueColorPickerTsx5 {
    constructor() {
      if (null != closure_0) {
        tmp2 = closure_1;
        tmp3 = closure_1(tmp);
      }
      return;
    }
  }
  const items5 = [tmp27, tmp28];
  SaturationValueColorPickerTsx5.__closure = items5;
  SaturationValueColorPickerTsx5.__workletHash = 13952547708884;
  SaturationValueColorPickerTsx5.__initData = tmp26;
  obj3.onFinalize = SaturationValueColorPickerTsx5;
  const panGesture = require("LegacyBaseButton").usePanGesture(obj3);
  let obj2 = require("LegacyBaseButton");
  const items6 = [closure_15, require("ColorPickerUtils").hsvToRgbWorklet, hue, saturation, value, first, first1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items6;
  class SaturationValueColorPickerTsx6 {
    constructor() {
      obj = { h: closure_1.get(), s: closure_2.get(), v: closure_3.get() };
      tmp = closure_0(obj);
      obj1 = { h: closure_1.get(), s: 0, v: Math.round(1 - closure_3.get()) };
      tmp2 = closure_0(obj1);
      obj6 = {
        backgroundColor: "rgb(" + tmp[0] + ", " + tmp[1] + ", " + tmp[2] + ")",
        transform: null,
        borderColor: null,
      };
      obj7 = { translateX: closure_4 * closure_2.get() };
      items = [,];
      items[0] = obj7;
      obj8 = { translateY: closure_5 * (1 - closure_3.get()) };
      items[1] = obj8;
      obj6.transform = items;
      obj6.borderColor = "rgb(" + tmp2[0] + ", " + tmp2[1] + ", " + tmp2[2] + ")";
      return obj6;
    }
  }
  const items7 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
  SaturationValueColorPickerTsx6.__closure = items7;
  SaturationValueColorPickerTsx6.__workletHash = 2440308818282;
  SaturationValueColorPickerTsx6.__initData = tmp30;
  const animatedStyle = require("../../../../_runtime/metro/01658__.js").useAnimatedStyle(
    SaturationValueColorPickerTsx6,
  );
  const callback = obj.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    _undefined6(layout.width);
    closure_7(layout.height);
  }, []);
  const items8 = [first2, first, first1];
  const callback1 = obj.useCallback((nativeEvent) => {
    closure_9(nativeEvent.nativeEvent.layout.width);
  }, []);
  const memo = obj.useMemo(() => {
    const size = { height: c6 + first2, width: c4 + first2 };
    return size;
  }, items8);
  const items9 = [saturation, value, onPanUpdate, onPanFinalize];
  const memo1 = obj.useMemo(() => {
    const obj = { name: "saturation-up", label: null };
    const intl = _undefined(_undefined3[11]).intl;
    obj.label = intl.string(_undefined(_undefined3[11]).t.zCUVwC);
    items = [obj, , ,];
    const obj2 = { name: "saturation-down", label: null };
    const intl2 = _undefined(_undefined3[11]).intl;
    obj2.label = intl2.string(_undefined(_undefined3[11]).t["4tgZFj"]);
    items[1] = obj2;
    const obj3 = { name: "brightness-up", label: null };
    const intl3 = _undefined(_undefined3[11]).intl;
    obj3.label = intl3.string(_undefined(_undefined3[11]).t.lmPwG5);
    items[2] = obj3;
    const obj4 = { name: "brightness-down", label: null };
    const intl4 = _undefined(_undefined3[11]).intl;
    obj4.label = intl4.string(_undefined(_undefined3[11]).t.THciW3);
    items[3] = obj4;
    return items;
  }, []);
  let result = first2 / 2;
  let obj4 = { style: null, children: null };
  const items10 = [tmp.container, style, memo];
  obj4.style = items10;
  const callback2 = obj.useCallback((nativeEvent) => {
    items = [
      closure_16,
      nativeEvent.nativeEvent.actionName,
      c0,
      ColorPickerUtils.normalizeValue,
      0.05,
      c1,
      c2,
      _mod1711.scheduleOnRN,
      c3,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
    class SaturationValueColorPickerTsx7 {
      constructor() {
        tmp = closure_0;
        if ("saturation-up" === closure_0) {
          tmp14 = closure_1;
          tmp15 = closure_2;
          tmp16 = closure_3;
          result = closure_1.set(closure_2(closure_1.get() + closure_3));
        } else {
          str3 = "saturation-down";
          if ("saturation-down" === tmp) {
            tmp10 = closure_1;
            tmp11 = closure_2;
            tmp12 = closure_3;
            result1 = closure_1.set(closure_2(closure_1.get() - closure_3));
          } else {
            str = "brightness-up";
            if ("brightness-up" === tmp) {
              tmp6 = closure_4;
              tmp7 = closure_2;
              tmp8 = closure_3;
              result2 = closure_4.set(closure_2(closure_4.get() + closure_3));
            } else {
              str2 = "brightness-down";
              if ("brightness-down" === tmp) {
                tmp2 = closure_4;
                tmp3 = closure_2;
                tmp4 = closure_3;
                result3 = closure_4.set(closure_2(closure_4.get() - closure_3));
              } else {
                return;
              }
            }
          }
        }
        if (null != closure_5) {
          tmp19 = closure_6;
          tmp20 = closure_6(tmp18);
        }
        if (null != closure_7) {
          tmp22 = closure_6;
          tmp23 = closure_6(tmp21);
        }
        return;
      }
    }
    const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
    SaturationValueColorPickerTsx7.__closure = items1;
    SaturationValueColorPickerTsx7.__workletHash = 5122729182483;
    SaturationValueColorPickerTsx7.__initData = tmp;
    _mod1711.scheduleOnUI(SaturationValueColorPickerTsx7);
  }, items9);
  const obj5 = { gesture: panGesture, children: null };
  const obj6 = {
    accessible: true,
    accessibilityLabel: null,
    accessibilityHint: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    onLayout: null,
    hitSlop: null,
    children: null,
  };
  let intl = tmp8(1113).intl;
  obj6.accessibilityLabel = intl.string(require("util").t.l0mChp);
  let intl2 = tmp8(1113).intl;
  obj6.accessibilityHint = intl2.string(require("util").t.X2x0MF);
  obj6.accessibilityActions = memo1;
  obj6.onAccessibilityAction = callback2;
  obj6.onLayout = callback;
  obj6.hitSlop = { top: result, bottom: result, left: result, right: result };
  obj6.children = c6(ColorBox, { hue, colorBoxStyle, colorBoxInnerStyle });
  obj5.children = c6(c5, obj6);
  const items11 = [c6(require("LegacyBaseButton").GestureDetector, obj5)];
  const obj7 = { onLayout: callback1, pointerEvents: "box-none", style: null };
  const items12 = [tmp.selector, animatedStyle, selectorStyle];
  obj7.style = items12;
  items11[1] = c6(_modDef1658.View, obj7);
  obj4.children = items11;
  return closure_7(c5, obj4);
}
