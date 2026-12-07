// discord_app/modules/waterwheels/interest/native/InterestPickerFade.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import inlineStyles from "../../../../../_runtime/08041_inlineStyles.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const inlineStylesDefault = inlineStyles;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let items = [
  [0, 1],
  [0.93, 1],
  [0.9475, 0.84375],
  [0.965, 0.5],
  [0.9825, 0.15625],
  [1, 0],
];
let items1 = [
  [0, 0],
  [0.875, 0],
  [0.885, 0.012],
  [0.9, 0.065],
  [0.9125, 0.15],
  [0.92, 0.2],
  [0.935, 0.34],
  [0.95, 0.55],
  [0.965, 0.76],
  [0.98, 0.91],
  [0.99, 0.98],
  [1, 1],
];
let items2 = [
  [0, 0],
  [0.2, 0.04],
  [0.4, 0.2],
  [0.6, 0.5],
  [0.8, 0.86],
  [1, 1],
];
const createStyles = fn(5186);
let closure_11 = createStyles.createStyles({
  band: { position: "absolute", bottom: 0, left: 0, right: 0, height: 180 },
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerFade.tsx");

export default function InterestPickerFade() {
  const tmp = closure_11();
  [size, require] = noop.useState(null);
  let tmp2 = _slicedToArray(noop.useState(null), 2);
  const replaced = noop.useId().replace(/:/g, "");
  const combined = "" + replaced + "-vertical";
  const combined1 = "" + replaced + "-curve";
  const combined2 = "" + replaced + "-hand-falloff";
  const str = noop.useId();
  importDefault = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let num;
  if (size != null) {
    num = size.width;
  }
  if (num == null) {
    num = 0;
  }
  const result = num / 2;
  let num2;
  if (size != null) {
    num2 = size.height;
  }
  if (num2 == null) {
    num2 = 0;
  }
  const result1 = 5.666666666666667 * num2;
  let num3;
  if (size != null) {
    num3 = size.width;
  }
  if (num3 == null) {
    num3 = 0;
  }
  let num4;
  const result2 = 1.5 * num3;
  if (size != null) {
    num4 = size.height;
  }
  if (num4 == null) {
    num4 = 0;
  }
  const result3 = 5.333333333333333 * num4;
  const obj2 = { style: null, children: null };
  obj2.style = { height: Math.max(180, 0.38 * useWindowDimensionsDefault({ ignoreKeyboard: true }).height) };
  const size1 = { width: "100%", height: "100%", accessible: false, children: null };
  const obj3 = { height: Math.max(180, 0.38 * useWindowDimensionsDefault({ ignoreKeyboard: true }).height) };
  const obj4 = { children: null };
  const tmp7Result = inlineStylesDefault;
  obj4.children = closure_6(inlineStyles.LinearGradient, {
    id: combined2,
    x1: "0%",
    y1: "0%",
    x2: "0%",
    y2: "100%",
    children: items2.map((item) => {
      [tmp, tmp2] = item;
      return timestampProducer(inlineStyles.Stop, { offset: tmp, stopColor, stopOpacity: tmp2 }, tmp);
    }),
  });
  items = [closure_6(inlineStyles.Defs, obj4)];
  const size2 = { width: "100%", height: "100%", fill: "url(#" + combined2 + ")" };
  items[1] = closure_6(inlineStyles.Rect, size2);
  size1.children = items;
  items1 = [closure_7(tmp7Result, size1)];
  const obj6 = {
    style: tmp.band,
    onLayout(nativeEvent) {
      ({ width, height } = nativeEvent.nativeEvent.layout);
      let tmp2 = null;
      if (width > 0) {
        tmp2 = null;
        if (height > 0) {
          const size = { width, height };
          tmp2 = size;
        }
      }
      require(tmp2);
    },
    children: null,
  };
  let tmp14Result = null != size;
  if (tmp14Result) {
    const size3 = { width: "100%", height: "100%", accessible: false, children: null };
    const obj7 = { children: null };
    const obj8 = {
      id: combined,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
      children: items.map((item) => {
        [tmp, tmp2] = item;
        return timestampProducer(inlineStyles.Stop, { offset: tmp, stopColor, stopOpacity: 1 - tmp2 }, tmp);
      }),
    };
    items2 = [closure_6(inlineStyles.LinearGradient, obj8)];
    const obj9 = {
      id: combined1,
      gradientUnits: "userSpaceOnUse",
      cx: result,
      cy: result1,
      r: result3,
      gradientTransform: null,
      children: null,
    };
    const _HermesInternal = HermesInternal;
    obj9.gradientTransform =
      "translate(" +
      result +
      " " +
      result1 +
      ") scale(" +
      result2 / result3 +
      " 1) translate(" +
      -result +
      " " +
      -result1 +
      ")";
    obj9.children = items1.map((item) => {
      [tmp, tmp2] = item;
      return timestampProducer(inlineStyles.Stop, { offset: tmp, stopColor, stopOpacity: 1 - tmp2 }, tmp);
    });
    items2[1] = closure_6(inlineStyles.RadialGradient, obj9);
    obj7.children = items2;
    const items3 = [closure_7(inlineStyles.Defs, obj7), ,];
    const size4 = { width: "100%", height: "100%", fill: null };
    const _HermesInternal2 = HermesInternal;
    size4.fill = "url(#" + combined + ")";
    items3[1] = closure_6(inlineStyles.Rect, size4);
    const size5 = { width: "100%", height: "100%", fill: null };
    const _HermesInternal3 = HermesInternal;
    size5.fill = "url(#" + combined1 + ")";
    items3[2] = closure_6(inlineStyles.Rect, size5);
    size3.children = items3;
    tmp14Result = closure_7(tmp7(8041), size3);
    const tmp7Result2 = tmp7(8041);
  }
  obj6.children = tmp14Result;
  items1[1] = closure_6(View, obj6);
  obj2.children = items1;
  return closure_7(View, obj2);
}
