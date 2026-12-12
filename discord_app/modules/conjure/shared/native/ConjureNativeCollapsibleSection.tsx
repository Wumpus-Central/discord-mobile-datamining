// discord_app/modules/conjure/shared/native/ConjureNativeCollapsibleSection.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1659 from "../../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault, Fragment: closure_8 } = jsxProd);
const PX_12 = nativeDefault.space.PX_12;
const PX_8 = nativeDefault.space.PX_8;
let obj = {};
const merged = Object.assign(fn(5779).SUBTLE_SPRING);
obj.overshootClamping = true;
const createStyles = fn(5244);
let obj3 = {
  root: { gap: PX_8 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
  },
  headerTrailing: null,
  headerToggle: null,
  headerToggleExpanded: null,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj3.headerTrailing = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj3.headerToggle = { minHeight: 44 - 2 * PX_12 };
obj3.headerToggleExpanded = { marginBottom: PX_12 - PX_8 };
let closure_12 = createStyles.createStyles(obj3);
let closure_13 = {
  code: "(function ConjureNativeCollapsibleSectionTsx1(finished){let[animating,expanded,scheduleOnRN,finishClose,generation]=this.__closure;if(finished!==true){return;}animating.set(false);if(!expanded){scheduleOnRN(finishClose,generation);}})",
};
let closure_14 = {
  code: "(function ConjureNativeCollapsibleSectionTsx2(){let[animating,progress,expanded,BODY_SLIDE]=this.__closure;const openness=animating.get()?Math.min(Math.max(progress.get(),0),1):expanded?1:0;return{opacity:openness,transform:[{translateY:(1-openness)*BODY_SLIDE}]};})",
};
let closure_15 = {
  code: '(function ConjureNativeCollapsibleSectionTsx3(){let[animating,progress,expanded]=this.__closure;return{transform:[{rotate:(animating.get()?progress.get()*90:expanded?90:0)+"deg"}]};})',
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureNativeCollapsibleSection.tsx");

export default function ConjureNativeCollapsibleSection(showHeader) {
  let flag = showHeader.showHeader;
  ({ title, meta } = showHeader);
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = showHeader.superseded;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = showHeader.expanded;
  if (flag3 === undefined) {
    flag3 = true;
  }
  _require = flag3;
  const onToggleExpanded = showHeader.onToggleExpanded;
  importDefault = onToggleExpanded;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  closure_5 = undefined;
  let ref2;
  let callback;
  obj = closure_12();
  if (flag2) {
    flag2 = null != onToggleExpanded;
  }
  let obj10 = _require;
  let num = 0;
  if (flag3) {
    num = 1;
  }
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num);
  dependencyMap = sharedValue;
  const obj3 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue1 = obj10(1659).useSharedValue(false);
  _slicedToArray = sharedValue1;
  noop = noop.useRef(false);
  const tmp5 = _slicedToArray(noop.useState(false), 2);
  closure_5 = tmp6;
  ref2 = noop.useRef(0);
  callback = noop.useCallback((arg0) => {
    if (arg0 === ref2.current) {
      closure_5(false);
    }
  }, []);
  const obj20Result = obj10(1659);
  const first = _slicedToArray(
    noop.useState(() => c1),
    2,
  )[0];
  if (first !== onToggleExpanded) {
    tmp10(() => c1);
    tmp6(false);
  }
  items = [sharedValue1, flag3, onToggleExpanded];
  let items1 = [sharedValue1, flag3, callback, sharedValue, first];
  const callback1 = obj5.useCallback(() => {
    closure_4.current = true;
    const result = _undefined4.set(true);
    closure_5(c0);
    if (_undefined2 != null) {
      _undefined2();
    }
  }, items);
  const layoutEffect = obj5.useLayoutEffect(() => {
    const sum = ref2.current + 1;
    ref2.current = sum;
    if (ref.current) {
      ref.current = false;
      obj = spring_spring;
      let num2 = 0;
      if (c0) {
        num2 = 1;
      }
      items = [closure_13, _undefined4, c0, _mod1712.scheduleOnRN, callback, sum];
      c0 = undefined;
      c1 = undefined;
      _undefined3 = undefined;
      _undefined4 = undefined;
      c4 = undefined;
      [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items;
      class ConjureNativeCollapsibleSectionTsx1 {
        constructor(arg0) {
          if (true === arg0) {
            tmp = closure_0;
            flag = false;
            result = closure_0.set(false);
            tmp3 = closure_1;
            if (!closure_1) {
              tmp4 = closure_2;
              tmp5 = closure_3;
              tmp6 = closure_4;
              tmp7 = closure_2(closure_3, closure_4);
            }
          }
          return;
        }
      }
      const items1 = [tmp17, tmp18, tmp19, tmp20, tmp21];
      ConjureNativeCollapsibleSectionTsx1.__closure = items1;
      ConjureNativeCollapsibleSectionTsx1.__workletHash = 15179810107549;
      ConjureNativeCollapsibleSectionTsx1.__initData = tmp16;
      let result = _undefined3.set(
        obj.withSpring(num2, tmp11, "respect-motion-settings", ConjureNativeCollapsibleSectionTsx1),
      );
    } else {
      const result1 = _undefined4.set(false);
      let num = 0;
      if (c0) {
        num = 1;
      }
      const result2 = _undefined3.set(num);
    }
  }, items1);
  const tmp8 = _slicedToArray(
    noop.useState(() => c1),
    2,
  );
  const items2 = [closure_14, sharedValue1, sharedValue, flag3, PX_8];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
  class ConjureNativeCollapsibleSectionTsx2 {
    constructor() {
      if (closure_0.get()) {
        tmp2 = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp3 = closure_1;
        num2 = 0;
        num3 = 1;
        num = Math.min(Math.max(closure_1.get(), 0), 1);
      } else {
        tmp = closure_2;
        num = 0;
        if (closure_2) {
          num = 1;
        }
      }
      obj = { opacity: num, transform: null };
      obj1 = { translateY: (1 - num) * closure_3 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp16, tmp17, tmp18, tmp19];
  ConjureNativeCollapsibleSectionTsx2.__closure = items3;
  ConjureNativeCollapsibleSectionTsx2.__workletHash = 13271476498582;
  ConjureNativeCollapsibleSectionTsx2.__initData = tmp15;
  const animatedStyle = obj10(1659).useAnimatedStyle(ConjureNativeCollapsibleSectionTsx2);
  const obj20Result1 = obj10(1659);
  const items4 = [closure_15, sharedValue1, sharedValue, flag3];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp21, tmp22, tmp23, tmp24] = items4;
  class ConjureNativeCollapsibleSectionTsx3 {
    constructor() {
      if (closure_0.get()) {
        tmp2 = closure_1;
        num2 = 90;
        num = 90 * closure_1.get();
      } else {
        tmp = closure_2;
        num = 0;
        if (closure_2) {
          num = 90;
        }
      }
      obj = { transform: null };
      obj1 = { rotate: `${num}deg` };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items5 = [tmp22, tmp23, tmp24];
  ConjureNativeCollapsibleSectionTsx3.__closure = items5;
  ConjureNativeCollapsibleSectionTsx3.__workletHash = 10715227525809;
  ConjureNativeCollapsibleSectionTsx3.__initData = tmp21;
  let first1 = flag3;
  const animatedStyle1 = obj10(1659).useAnimatedStyle(ConjureNativeCollapsibleSectionTsx3);
  if (!flag3) {
    first1 = tmp5[0];
  }
  const items6 = [ref2(obj10(5762).Text, { variant: "body-sm/medium", color: "text-subtle", children: title })];
  const obj2 = { style: obj.headerTrailing, children: null };
  const items7 = [meta];
  let tmp29Result = null;
  if (flag2) {
    const obj4 = { style: animatedStyle1, children: null };
    const obj6 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    obj4.children = tmp29(obj10(7720).ChevronSmallRightIcon, obj6);
    tmp29Result = tmp29(_modDef1659.View, obj4);
  }
  const obj7 = { children: null };
  items7[1] = tmp29Result;
  obj2.children = items7;
  items6[1] = callback(closure_5, obj2);
  obj7.children = items6;
  const tmp27Result = callback(closure_8, obj7);
  const obj8 = { style: obj.root, children: null };
  if (!flag) {
    const items8 = [null];
    let tmp29Result3 = null;
    if (first1) {
      const obj9 = {
        style: animatedStyle,
        pointerEvents: null,
        accessibilityElementsHidden: null,
        importantForAccessibility: null,
        children: null,
      };
      let str = "none";
      if (flag3) {
        str = "box-none";
      }
      obj9.pointerEvents = str;
      obj9.accessibilityElementsHidden = !flag3;
      let str2 = "no-hide-descendants";
      if (flag3) {
        str2 = "auto";
      }
      obj9.importantForAccessibility = str2;
      obj9.children = showHeader.children;
      tmp29Result3 = tmp29(_modDef1659.View, obj9);
    }
    items8[1] = tmp29Result3;
    obj8.children = items8;
    return tmp27(tmp30, obj8);
  } else if (flag2) {
    const items9 = [, ,];
    ({ header: arr9[0], headerToggle: arr9[1] } = obj);
    let headerToggleExpanded = first1;
    if (first1) {
      headerToggleExpanded = obj.headerToggleExpanded;
    }
    obj = { scaleAmountInPx: 4, style: null, hitSlop: null, accessibilityState: null, onPress: null, children: null };
    items9[2] = headerToggleExpanded;
    obj.style = items9;
    obj.hitSlop = PX_12;
    obj10 = { expanded: flag3 };
    obj.accessibilityState = obj10;
    obj.onPress = callback1;
    obj.children = tmp27Result;
    let tmp29Result4 = tmp29(obj10(9168).PressableScale, obj);
  } else {
    const obj11 = { style: obj.header, children: tmp27Result };
    tmp29Result4 = tmp29(tmp30, obj11);
  }
  const obj20Result2 = obj10(1659);
}
export function ConjureNativeCollapsibleMeta(arg0) {
  ({ children, accessibilityLabel, accessibilityLiveRegion } = arg0);
  return timestampProducer(Text_Text.Text, {
    variant: "body-sm/medium",
    color: "text-muted",
    accessibilityLabel,
    accessibilityLiveRegion,
    children,
  });
}
