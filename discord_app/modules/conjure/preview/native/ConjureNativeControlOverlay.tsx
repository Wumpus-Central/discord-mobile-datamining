// discord_app/modules/conjure/preview/native/ConjureNativeControlOverlay.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import useConjureControlBar from "../useConjureControlBar.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  root: { flex: 1 },
  content: { flex: 1 },
  block: null,
  border: null,
  glow: null,
  barArea: null,
  bar: null,
  title: null,
  actions: null,
};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.block = {};
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.borderWidth = 2;
obj4.borderColor = nativeDefault.colors.BACKGROUND_BRAND;
obj2.border = obj4;
let obj5 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj5.borderWidth = nativeDefault.space.PX_8;
obj5.borderColor = nativeDefault.colors.BACKGROUND_BRAND;
obj2.glow = obj5;
obj2.barArea = { overflow: "hidden" };
const rect = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.bar = rect;
obj2.title = { flexGrow: 1, flexShrink: 1 };
obj2.actions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles.createStyles(obj2);
let closure_11 = {
  code: "(function ConjureNativeControlOverlayTsx1(){let[shown,barHeight]=this.__closure;return{height:Math.max(0,shown.get())*barHeight.get()};})",
};
let closure_12 = {
  code: "(function ConjureNativeControlOverlayTsx2(){let[shown,barHeight]=this.__closure;return{transform:[{translateY:(shown.get()-1)*barHeight.get()}]};})",
};
let closure_13 = {
  code: "(function ConjureNativeControlOverlayTsx3(){let[pulse]=this.__closure;return{opacity:pulse.get()};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativeControlOverlay.tsx");

export default function ConjureNativeControlOverlay(arg0) {
  ({ projectId, visible } = arg0);
  _require = undefined;
  let stateFromStores1;
  noop = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  ({ active, children } = arg0);
  const tmp = closure_10();
  const conjureControlPhase = require("useConjureControlBar").useConjureControlPhase(active);
  _require = conjureControlPhase;
  let obj = require("useConjureControlBar");
  const conjureControlStop = require("useConjureControlBar").useConjureControlStop(projectId);
  ({ stop, stopping } = conjureControlStop);
  let obj2 = require("useConjureControlBar");
  const conjureControlTuning = require("conjurePreviewControlLease").useConjureControlTuning(projectId);
  let obj3 = require("conjurePreviewControlLease");
  items = [sharedValue1];
  const stateFromStores = require("initialize").useStateFromStores(items, () => sharedValue1.useReducedMotion);
  importDefault = stateFromStores;
  let obj4 = require("initialize");
  const items1 = [sharedValue2];
  stateFromStores1 = require("initialize").useStateFromStores(items1, () => "active" === sharedValue2.getState(), []);
  let tmp9 = visible;
  if (visible) {
    tmp9 = "controlling" === conjureControlPhase;
  }
  noop = tmp9;
  const obj5 = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp2Result = require("../../../../../_runtime/metro/01662__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const items2 = [sharedValue1, conjureControlPhase, stateFromStores];
  const effect = noop.useEffect(() => {
    if ("controlling" === c0) {
      let num5 = 1;
      if (!c1) {
        num5 = spring_spring.withSpring(1, springPresets.SUBTLE_SPRING);
      }
      const result = sharedValue1.set(num5);
    } else if ("handoff" === tmp) {
      let num2 = 280;
      const diff = useConjureControlBar.CONJURE_CONTROL_HANDOFF_MS - 280;
      const obj = _mod1662;
      if (c1) {
        num2 = 0;
      }
      const obj3 = { duration: num2, easing: null };
      const Easing = _mod1662.Easing;
      obj3.easing = Easing.in(_mod1662.Easing.ease);
      const result1 = sharedValue1.set(obj.withDelay(diff, timing_timing.withTiming(0, obj3)));
    } else {
      const result2 = sharedValue1.set(0);
    }
  }, items2);
  const tmp2Result6 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0.5);
  const items3 = [stateFromStores1, tmp9, sharedValue2, stateFromStores];
  const effect1 = noop.useEffect(() => {
    if (closure_3) {
      if (stateFromStores1) {
        if (!c1) {
          const result = sharedValue2.set(0.2);
          const obj = _mod1662;
          const obj3 = { duration: 1200, easing: null };
          const Easing = _mod1662.Easing;
          obj3.easing = Easing.inOut(_mod1662.Easing.ease);
          const result1 = sharedValue2.set(obj.withRepeat(timing_timing.withTiming(0.7, obj3), -1, true));
          const fn = () => c0(stateFromStores1[10]).cancelAnimation(sharedValue2);
        }
        return fn;
      }
    }
    _mod1662.cancelAnimation(sharedValue2);
    const result2 = sharedValue2.set(0.5);
  }, items3);
  const tmp2Result7 = require("../../../../../_runtime/metro/01662__.js");
  const items4 = [closure_11, sharedValue1, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp15, tmp16, tmp17] = items4;
  class ConjureNativeControlOverlayTsx1 {
    constructor() {
      obj = { height: null };
      bound = Math.max(0, closure_0.get());
      obj.height = bound * closure_1.get();
      return obj;
    }
  }
  const items5 = [tmp16, tmp17];
  ConjureNativeControlOverlayTsx1.__closure = items5;
  ConjureNativeControlOverlayTsx1.__workletHash = 2210719149660;
  ConjureNativeControlOverlayTsx1.__initData = tmp15;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureNativeControlOverlayTsx1,
  );
  const tmp2Result8 = require("../../../../../_runtime/metro/01662__.js");
  const items6 = [closure_12, sharedValue1, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp19, tmp20, tmp21] = items6;
  class ConjureNativeControlOverlayTsx2 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: null };
      diff = closure_0.get() - 1;
      obj1.translateY = diff * closure_1.get();
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items7 = [tmp20, tmp21];
  ConjureNativeControlOverlayTsx2.__closure = items7;
  ConjureNativeControlOverlayTsx2.__workletHash = 12257928691075;
  ConjureNativeControlOverlayTsx2.__initData = tmp19;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureNativeControlOverlayTsx2,
  );
  const tmp2Result9 = require("../../../../../_runtime/metro/01662__.js");
  const items8 = [closure_13, sharedValue2];
  _require = undefined;
  [tmp23, tmp24] = items8;
  class ConjureNativeControlOverlayTsx3 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items9 = [tmp24];
  ConjureNativeControlOverlayTsx3.__closure = items9;
  ConjureNativeControlOverlayTsx3.__workletHash = 14753805314992;
  ConjureNativeControlOverlayTsx3.__initData = tmp23;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureNativeControlOverlayTsx3,
  );
  const intl = tmp2(tmp3[14]).intl;
  const tmp27 = require("../../intl/ConjureUntranslated.messages.js");
  if (tmp9) {
    if (conjureControlTuning) {
      let prop = tmp27["VJW/5P"];
    } else {
      prop = tmp27["+hD2Iz"];
    }
  } else {
    const stringResult = intl.string(tmp27["h+i1r9"]);
    const obj6 = { style: tmp.root, children: null };
    let tmp47Result4 = null;
    if (visible) {
      tmp47Result4 = null;
      if ("idle" !== conjureControlPhase) {
        const obj7 = { style: null, children: null };
        const items10 = [tmp.barArea, animatedStyle];
        obj7.style = items10;
        const obj8 = { style: null, onLayout: null, accessibilityLiveRegion: "polite", children: null };
        const items11 = [tmp.bar, animatedStyle1];
        obj8.style = items11;
        obj8.onLayout = function onLayout(nativeEvent) {
          return sharedValue.set(nativeEvent.nativeEvent.layout.height);
        };
        if (tmp9) {
          let tmp47Result = closure_7(tmp2(tmp3[16]).AILoader, { size: 12, color: "text-overlay-light" });
        } else {
          const obj9 = { size: "sm", color: tmp26(tmp3[6]).colors.TEXT_OVERLAY_LIGHT };
          tmp47Result = closure_7(tmp2(tmp3[17]).SparklesIcon, obj9);
        }
        const items12 = [tmp47Result, ,];
        const obj10 = {
          variant: "body-sm/semibold",
          color: "text-overlay-light",
          lineClamp: 1,
          style: tmp.title,
          accessibilityLabel: null,
          children: null,
        };
        let combined = stringResult;
        if (tmp9) {
          const intl2 = tmp2(tmp3[14]).intl;
          const _HermesInternal = HermesInternal;
          combined = "" + stringResult + ". " + intl2.string(tmp26(tmp3[15]).fg1sor);
        }
        obj10.accessibilityLabel = combined;
        obj10.children = stringResult;
        items12[1] = closure_7(tmp2(tmp3[18]).Text, obj10);
        let tmp47Result3 = null;
        if (tmp9) {
          tmp47Result3 = null;
          if (null != stop) {
            const obj11 = { style: tmp.actions, children: null };
            const obj12 = { variant: "primary-overlay", size: "sm", text: null, loading: null, onPress: null };
            const intl3 = tmp2(tmp3[14]).intl;
            obj12.text = intl3.string(tmp26(tmp3[15]).oU59sU);
            obj12.loading = stopping;
            obj12.onPress = stop;
            obj11.children = closure_7(tmp2(tmp3[19]).Button, obj12);
            tmp47Result3 = closure_7(tmp35, obj11);
          }
        }
        items12[2] = tmp47Result3;
        obj8.children = items12;
        obj7.children = closure_8(tmp26(tmp3[10]).View, obj8);
        tmp47Result4 = closure_7(tmp26(tmp3[10]).View, obj7);
      }
    }
    const items13 = [tmp47Result4, ,];
    const obj13 = { style: tmp.content, children: null };
    const items14 = [children];
    let tmp42 = null;
    if (tmp9) {
      const obj14 = { style: tmp.block, pointerEvents: "box-only" };
      tmp42 = closure_7(tmp35, obj14);
    }
    items14[1] = tmp42;
    obj13.children = items14;
    items13[1] = closure_8(sharedValue, obj13);
    let tmp34Result = null;
    if (tmp9) {
      const obj15 = { children: null };
      const obj16 = { style: null, pointerEvents: "none" };
      const items15 = [tmp.glow, animatedStyle2];
      obj16.style = items15;
      const items16 = [closure_7(tmp26(tmp3[10]).View, obj16)];
      const obj17 = { style: tmp.border, pointerEvents: "none" };
      items16[1] = closure_7(tmp35, obj17);
      obj15.children = items16;
      tmp34Result = closure_8(closure_9, obj15);
    }
    items13[2] = tmp34Result;
    obj6.children = items13;
    return closure_8(sharedValue, obj6);
  }
  const tmp2Result10 = require("../../../../../_runtime/metro/01662__.js");
}
