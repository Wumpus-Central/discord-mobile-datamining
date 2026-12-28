// discord_app/modules/conjure/builder/native/ConjureEditorTabs.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05952_LinearGradient.js";
import _modDef7090 from "../../../../../_runtime/metro/07090__.js";
import LegacyBaseButton from "../../../../../_runtime/07189_LegacyBaseButton.js";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let closure_9 = { x: 0, y: 0.5 };
let end = { x: 1, y: 0.5 };
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = ["transparent", BLACK];
let items1 = [BLACK, "transparent"];
const createStyles = fn(5398);
let obj2 = {
  scroll: { flexGrow: 0 },
  maskRow: { flex: 1, flexDirection: "row" },
  maskSolid: { flex: 1, backgroundColor: nativeDefault.unsafe_rawColors.BLACK },
  maskEdge: { width: 28 },
  strip: null,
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
obj2.track = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let obj5 = {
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
let obj6 = {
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
  c5 = undefined;
  let ref;
  let first;
  closure_8 = undefined;
  let first1;
  end = undefined;
  colors = undefined;
  colors2 = undefined;
  closure_13 = undefined;
  const tmp = closure_13();
  noop = tmp;
  let previewTargetKeyResult = null;
  if (null != activeTarget) {
    previewTargetKeyResult = targets(19523).previewTargetKey(activeTarget);
    let obj = targets(19523);
  }
  c5 = previewTargetKeyResult;
  ref = noop.useRef(null);
  const tmp6 = onSwipe(noop.useState(0), 2);
  first = tmp6[0];
  closure_8 = tmp6[1];
  let tmp8 = onSwipe(noop.useState(0), 2);
  first1 = tmp8[0];
  end = tmp8[1];
  [tmp11, c11] = onSwipe(noop.useState(0), 2);
  colors2 = noop.useRef({});
  closure_13 = tmp12;
  const callback = noop.useCallback((nativeEvent) => {
    closure_8(nativeEvent.nativeEvent.layout.width);
  }, []);
  const callback1 = noop.useCallback((arg0) => {
    closure_10(arg0);
  }, []);
  items = [previewTargetKeyResult, first1 > first + 2, first1, first];
  const callback2 = noop.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.contentOffset.x);
  }, []);
  const effect = noop.useEffect(() => {
    if (null != c5) {
      if (closure_13) {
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
  let obj4 = {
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
  gesture = noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    let tmp4 = null != onSwipe;
    if (tmp4) {
      tmp4 = targets.length > 1;
    }
    if (tmp4) {
      tmp4 = !closure_13;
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
  obj4.fadingEdgeLength = 28;
  obj4.onScroll = callback2;
  ({ scroll: obj2.style, strip: obj2.contentContainerStyle } = tmp);
  obj4.onLayout = callback;
  obj4.onContentSizeChange = callback1;
  const intl = tmp20(1114).intl;
  obj4.accessibilityLabel = intl.string(_modDef4499.I2ucou);
  const tmp10 = onSwipe(noop.useState(0), 2);
  const tmp19 = c5;
  obj4.children = first(ref, {
    style: tmp.track,
    children: targets.map((item) => {
      closure_0 = item;
      const previewTargetKeyResult = targets(19523).previewTargetKey(item);
      closure_1 = previewTargetKeyResult;
      const obj = targets(19523);
      const obj2 = targets(19615);
      items = [closure_4.tab];
      let tabActive = tmp4;
      const previewTabIconResult = targets(19615).previewTabIcon(item);
      if (previewTargetKeyResult === c5) {
        tabActive = closure_4.tabActive;
      }
      const obj3 = {
        style: items,
        onLayout(nativeEvent) {
          ({ x, width } = nativeEvent.nativeEvent.layout);
          ref.current[previewTargetKeyResult] = { x: x + nativeDefault.space.PX_16, width };
        },
        accessibilityRole: "tab",
        accessibilityState: { selected: previewTargetKeyResult === c5 },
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
        children: first(previewTabIconResult, {
          size: "xs",
          color: previewTargetKeyResult === c5 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED,
        }),
      };
      const items1 = [first(ref, obj4)];
      let str = "body-sm/medium";
      if (previewTargetKeyResult === c5) {
        str = "body-sm/semibold";
      }
      const obj6 = { variant: str, color: null, lineClamp: 1, children: null };
      let str2 = "text-muted";
      if (previewTargetKeyResult === c5) {
        str2 = "text-strong";
      }
      obj6.color = str2;
      const obj5 = {
        size: "xs",
        color: previewTargetKeyResult === c5 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED,
      };
      const tmp8 = AnimatedPressableOpacityDefault;
      obj6.children = targets(19523).getPreviewTabLabel(item, closure_1);
      items1[1] = first(targets(5925).Text, obj6);
      obj3.children = items1;
      return closure_8(tmp8, obj3, previewTargetKeyResult);
    }),
  });
  const tmp18Result = first(tmp19, obj4);
  let obj5 = {
    style: tmp.track,
    children: targets.map((item) => {
      closure_0 = item;
      const previewTargetKeyResult = targets(19523).previewTargetKey(item);
      closure_1 = previewTargetKeyResult;
      const obj = targets(19523);
      const obj2 = targets(19615);
      items = [closure_4.tab];
      let tabActive = tmp4;
      const previewTabIconResult = targets(19615).previewTabIcon(item);
      if (previewTargetKeyResult === c5) {
        tabActive = closure_4.tabActive;
      }
      const obj3 = {
        style: items,
        onLayout(nativeEvent) {
          ({ x, width } = nativeEvent.nativeEvent.layout);
          ref.current[previewTargetKeyResult] = { x: x + nativeDefault.space.PX_16, width };
        },
        accessibilityRole: "tab",
        accessibilityState: { selected: previewTargetKeyResult === c5 },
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
        children: first(previewTabIconResult, {
          size: "xs",
          color: previewTargetKeyResult === c5 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED,
        }),
      };
      const items1 = [first(ref, obj4)];
      let str = "body-sm/medium";
      if (previewTargetKeyResult === c5) {
        str = "body-sm/semibold";
      }
      const obj6 = { variant: str, color: null, lineClamp: 1, children: null };
      let str2 = "text-muted";
      if (previewTargetKeyResult === c5) {
        str2 = "text-strong";
      }
      obj6.color = str2;
      const obj5 = {
        size: "xs",
        color: previewTargetKeyResult === c5 ? colors.INTERACTIVE_ICON_ACTIVE : colors.TEXT_MUTED,
      };
      const tmp8 = AnimatedPressableOpacityDefault;
      obj6.children = targets(19523).getPreviewTabLabel(item, closure_1);
      items1[1] = first(targets(5925).Text, obj6);
      obj3.children = items1;
      return closure_8(tmp8, obj3, previewTargetKeyResult);
    }),
  };
  let tmp18Result6 = tmp18Result;
  if (tmp20Result.isIOS()) {
    let obj6 = { style: tmp.scroll, maskElement: null, children: null };
    const obj7 = { style: tmp.maskRow, children: null };
    let tmp18Result4 = null;
    if (tmp12) {
      tmp18Result4 = null;
      if (tmp11 > 4) {
        const obj8 = { colors, start: first1, end, style: tmp.maskEdge };
        tmp18Result4 = tmp18(LinearGradientDefault, obj8);
      }
    }
    const items2 = [tmp18Result4, ,];
    const obj9 = { style: tmp.maskSolid };
    items2[1] = tmp18(tmp23, obj9);
    let tmp18Result5 = null;
    if (tmp12) {
      tmp18Result5 = null;
      if (tmp11 < first1 - first - 4) {
        const obj10 = { colors: colors2, start: first1, end, style: tmp.maskEdge };
        tmp18Result5 = tmp18(LinearGradientDefault, obj10);
      }
    }
    items2[2] = tmp18Result5;
    obj7.children = items2;
    obj6.maskElement = closure_8(tmp23, obj7);
    obj6.children = tmp18Result;
    tmp18Result6 = tmp18(_modDef7090, obj6);
    const tmp22Result = _modDef7090;
  }
  return first(targets(7189).GestureDetector, { gesture, children: tmp18Result6 });
}
