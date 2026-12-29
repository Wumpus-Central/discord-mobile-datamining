// discord_app/modules/conjure/builder/native/ConjureEditorTabs.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05953_LinearGradient.js";
import _modDef7091 from "../../../../../_runtime/metro/07091__.js";
import LegacyBaseButton from "../../../../../_runtime/07190_LegacyBaseButton.js";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let start = { x: 0, y: 0.5 };
let closure_10 = { x: 1, y: 0.5 };
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = ["transparent", BLACK];
let items1 = [BLACK, "transparent"];
const createStyles = fn(5398);
let obj2 = {
  scroll: { flexGrow: 0 },
  scrollInline: { flex: 1, minWidth: 0 },
  maskRow: { flex: 1, flexDirection: "row" },
  maskSolid: { flex: 1, backgroundColor: nativeDefault.unsafe_rawColors.BLACK },
  maskEdge: { width: 28 },
  strip: null,
  stripInline: null,
  track: null,
  tab: null,
  tabActive: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.unsafe_rawColors.BLACK };
obj2.strip = {
  flexGrow: 1,
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_4,
};
let obj4 = {
  flexGrow: 1,
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_4,
};
obj2.stripInline = {
  flexGrow: 0,
  justifyContent: "flex-start",
  paddingHorizontal: nativeDefault.space.PX_0,
  paddingVertical: nativeDefault.space.PX_0,
};
let obj5 = {
  flexGrow: 0,
  justifyContent: "flex-start",
  paddingHorizontal: nativeDefault.space.PX_0,
  paddingVertical: nativeDefault.space.PX_0,
};
obj2.track = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.tab = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
};
let obj7 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
};
obj2.tabActive = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
let closure_13 = createStyles.createStyles(obj2);
let closure_14 = {
  code: "(function ConjureEditorTabsTsx1(event){let[onSwipe,SWIPE_MIN_TRANSLATION_X,SWIPE_MIN_VELOCITY_X,scheduleOnRN]=this.__closure;if(onSwipe==null)return;if(event.translationX<-SWIPE_MIN_TRANSLATION_X||event.velocityX<-SWIPE_MIN_VELOCITY_X){scheduleOnRN(onSwipe,1);}else if(event.translationX>SWIPE_MIN_TRANSLATION_X||event.velocityX>SWIPE_MIN_VELOCITY_X){scheduleOnRN(onSwipe,-1);}})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorTabs.tsx");

export default function ConjureEditorTabs(targets) {
  targets = targets.targets;
  ({ activeTarget, projectName: importDefault, onSelect: dependencyMap, onSwipe } = targets);
  let flag = targets.inline;
  if (flag === undefined) {
    flag = false;
  }
  c6 = undefined;
  let first;
  start = undefined;
  let first1;
  colors = undefined;
  colors2 = undefined;
  let ref;
  closure_14 = undefined;
  const tmp = ref();
  closure_5 = tmp;
  let previewTargetKeyResult = null;
  if (null != activeTarget) {
    previewTargetKeyResult = targets(19557).previewTargetKey(activeTarget);
    let obj = targets(19557);
  }
  c6 = previewTargetKeyResult;
  flag.useRef(null);
  const tmp6 = onSwipe(flag.useState(0), 2);
  first = tmp6[0];
  start = tmp6[1];
  let tmp8 = onSwipe(flag.useState(0), 2);
  first1 = tmp8[0];
  colors = tmp8[1];
  [tmp11, c12] = onSwipe(flag.useState(0), 2);
  ref = flag.useRef({});
  closure_14 = tmp12;
  const callback = flag.useCallback((nativeEvent) => {
    closure_9(nativeEvent.nativeEvent.layout.width);
  }, []);
  const callback1 = flag.useCallback((arg0) => {
    closure_11(arg0);
  }, []);
  items = [previewTargetKeyResult, first1 > first + 2, first1, first];
  const callback2 = flag.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.contentOffset.x);
  }, []);
  const effect = flag.useEffect(() => {
    if (null != c6) {
      if (closure_14) {
        if (first > 0) {
          if (null != ref.current[tmp]) {
            const _Math = Math;
            const _Math2 = Math;
            const current = ref.current;
            if (current != null) {
              const obj = { x: tmp5, animated: true };
              current.scrollTo(obj);
            }
          }
        }
      }
    }
  }, items);
  let items1 = [first1 > first + 2, onSwipe, targets.length];
  let obj2 = {
    ref,
    horizontal: true,
    scrollEnabled: first1 > first + 2,
    showsHorizontalScrollIndicator: false,
    alwaysBounceHorizontal: false,
    fadingEdgeLength: null,
    onScroll: null,
    scrollEventThrottle: 16,
    style: null,
    contentContainerStyle: null,
    onLayout: null,
    onContentSizeChange: null,
    accessibilityRole: "tablist",
    accessibilityLabel: null,
    children: null,
  };
  const memo = flag.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    let tmp4 = null != onSwipe;
    if (tmp4) {
      tmp4 = targets.length > 1;
    }
    if (tmp4) {
      tmp4 = !closure_14;
    }
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(tmp4);
    const activeOffsetXResult = Gesture.Pan().enabled(tmp4).activeOffsetX([-20, 20]);
    items = [closure_14, onSwipe, 32, 280, _mod1715.scheduleOnRN];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    class ConjureEditorTabsTsx1 {
      constructor(arg0) {
        tmp = closure_0;
        if (null != closure_0) {
          tmp2 = arg0;
          if (arg0.translationX >= -closure_1) {
            if (arg0.velocityX >= -closure_2) {
              tmp5 = arg0.translationX > tmp3 || arg0.velocityX > tmp4;
              if (tmp5) {
                tmp6 = closure_3;
                num = -1;
                tmp7 = closure_3(tmp, -1);
              }
            }
          }
          tmp8 = closure_3;
          num2 = 1;
          tmp9 = closure_3(tmp, 1);
        }
        return;
      }
    }
    const items1 = [tmp8, tmp9, tmp10, tmp11];
    ConjureEditorTabsTsx1.__closure = items1;
    ConjureEditorTabsTsx1.__workletHash = 4051985202196;
    ConjureEditorTabsTsx1.__initData = tmp7;
    return Gesture.Pan().enabled(tmp4).activeOffsetX([-20, 20]).failOffsetY([-16, 16]).onEnd(ConjureEditorTabsTsx1);
  }, items1);
  targets(1383);
  obj2.fadingEdgeLength = 28;
  obj2.onScroll = callback2;
  if (flag) {
    if (!tmp20Result.isIOS()) {
      let scroll = tmp.scrollInline;
    }
    obj2.style = scroll;
    obj2.contentContainerStyle = flag ? tmp.stripInline : tmp.strip;
    obj2.onLayout = callback;
    obj2.onContentSizeChange = callback1;
    const intl = tmp20(1114).intl;
    obj2.accessibilityLabel = intl.string(_modDef4499.I2ucou);
    let obj4 = {
      style: tmp.track,
      children: targets.map((item) => {
        closure_0 = item;
        const previewTargetKeyResult = targets(19557).previewTargetKey(item);
        closure_1 = previewTargetKeyResult;
        const obj = targets(19557);
        const obj2 = targets(19648);
        items = [closure_5.tab];
        let tabActive = tmp4;
        const previewTabIconResult = targets(19648).previewTabIcon(item);
        if (previewTargetKeyResult === c6) {
          tabActive = closure_5.tabActive;
        }
        const obj3 = {
          style: items,
          onLayout(nativeEvent) {
            let num = 0;
            ({ x, width } = nativeEvent.nativeEvent.layout);
            if (!flag) {
              num = nativeDefault.space.PX_16;
            }
            ref.current[previewTargetKeyResult] = { x: x + num, width };
          },
          accessibilityRole: "tab",
          accessibilityState: { selected: previewTargetKeyResult === c6 },
          onPress() {
            return dependencyMap(closure_0);
          },
          children: null,
        };
        items[1] = tabActive;
        colors = nativeDefault.colors;
        const obj4 = {
          importantForAccessibility: "no-hide-descendants",
          accessibilityElementsHidden: true,
          children: ref(previewTabIconResult, {
            size: "xs",
            color: previewTargetKeyResult === c6 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED,
          }),
        };
        const items1 = [ref(c6, obj4)];
        let str = "body-sm/medium";
        if (previewTargetKeyResult === c6) {
          str = "body-sm/semibold";
        }
        const obj6 = { variant: str, color: null, lineClamp: 1, children: null };
        let str2 = "text-muted";
        if (previewTargetKeyResult === c6) {
          str2 = "text-strong";
        }
        obj6.color = str2;
        const obj5 = {
          size: "xs",
          color: previewTargetKeyResult === c6 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED,
        };
        const tmp8 = AnimatedPressableOpacityDefault;
        obj6.children = targets(19557).getPreviewTabLabel(item, closure_1);
        items1[1] = ref(targets(5926).Text, obj6);
        obj3.children = items1;
        return first(tmp8, obj3, previewTargetKeyResult);
      }),
    };
    obj2.children = tmp18(c6, obj4);
    const tmp18Result = tmp18(tmp19, obj2);
    tmp20Result = tmp20(1383);
    let tmp18Result6 = tmp18Result;
    if (tmp20Result2.isIOS()) {
      let obj5 = { style: flag ? tmp.scrollInline : tmp.scroll, maskElement: null, children: null };
      let obj6 = { style: tmp.maskRow, children: null };
      let tmp18Result4 = null;
      if (tmp12) {
        tmp18Result4 = null;
        if (tmp11 > 4) {
          const obj7 = { colors, start, end: first1, style: tmp.maskEdge };
          tmp18Result4 = tmp18(LinearGradientDefault, obj7);
        }
      }
      const items2 = [tmp18Result4, ,];
      const obj8 = { style: tmp.maskSolid };
      items2[1] = tmp18(tmp23, obj8);
      let tmp18Result5 = null;
      if (tmp12) {
        tmp18Result5 = null;
        if (tmp11 < first1 - first - 4) {
          const obj9 = { colors: colors2, start, end: first1, style: tmp.maskEdge };
          tmp18Result5 = tmp18(LinearGradientDefault, obj9);
        }
      }
      items2[2] = tmp18Result5;
      obj6.children = items2;
      obj5.maskElement = first(tmp23, obj6);
      obj5.children = tmp18Result;
      tmp18Result6 = tmp18(_modDef7091, obj5);
      const tmp22Result = _modDef7091;
    }
    const obj10 = { gesture: memo, children: tmp18Result6 };
    return tmp18(tmp20(7190).GestureDetector, obj10);
  }
  scroll = tmp.scroll;
  const tmp10 = onSwipe(flag.useState(0), 2);
  tmp19 = closure_5;
}
