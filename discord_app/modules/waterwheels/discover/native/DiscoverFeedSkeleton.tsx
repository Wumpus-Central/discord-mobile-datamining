// discord_app/modules/waterwheels/discover/native/DiscoverFeedSkeleton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _modDef2689 from "../../Waterwheels.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import _modDef6924 from "../../../../../_runtime/metro/06924__.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const diff = nativeDefault.space.PX_192 - fn(18563).DISCOVER_SHORT_WINDOW_ART_DELTA;
const createStyles = fn(5242);
let obj2 = {
  container: {
    flex: 1,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_12,
    overflow: "hidden",
  },
  group: null,
  identity: null,
  labels: null,
  shape: null,
  icon: null,
  title: null,
  subtitle: null,
  art: null,
  shortArt: null,
  masked: null,
  fill: null,
  staticFill: null,
  band: null,
  gradient: null,
};
let obj3 = {
  flex: 1,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_12,
  overflow: "hidden",
};
obj2.group = { gap: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_24 };
let obj4 = { gap: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_24 };
obj2.identity = {
  height: nativeDefault.space.PX_40,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
};
let obj5 = {
  height: nativeDefault.space.PX_40,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
};
obj2.labels = { flex: 1, gap: nativeDefault.space.PX_8 };
let obj6 = { flex: 1, gap: nativeDefault.space.PX_8 };
obj2.shape = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.xs };
let size = {
  width: nativeDefault.space.PX_40,
  height: nativeDefault.space.PX_40,
  borderRadius: nativeDefault.radii.md,
};
obj2.icon = size;
const size1 = { width: "64%", height: nativeDefault.space.PX_16 };
obj2.title = size1;
const size2 = { width: "48%", height: nativeDefault.space.PX_12 };
obj2.subtitle = size2;
let obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.xs };
obj2.art = { height: nativeDefault.space.PX_192, borderRadius: nativeDefault.radii.lg };
obj2.shortArt = { height: diff };
obj2.masked = { flex: 1 };
obj2.fill = { flex: 1, overflow: "hidden" };
let obj8 = { height: nativeDefault.space.PX_192, borderRadius: nativeDefault.radii.lg };
obj2.staticFill = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj2.band = { height: "100%" };
obj2.gradient = { flex: 1 };
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = {
  code: "(function DiscoverFeedSkeletonTsx1(){let[width,progress]=this.__closure;return{transform:[{translateX:-2*width*(1-progress.get())}]};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverFeedSkeleton.tsx");

export default function DiscoverFeedSkeleton() {
  const tmp = closure_9();
  _require = tmp;
  require("DiscoverShortWindowLayout").useDiscoverShortWindow();
  let obj = require("DiscoverShortWindowLayout");
  const tmp2 = _require;
  const token = require("useToken").useToken(nativeDefault.colors.BACKGROUND_MOD_MUTED);
  let obj2 = require("useToken");
  const token1 = require("useToken").useToken(nativeDefault.colors.BACKGROUND_MOD_SUBTLE);
  let obj3 = require("useToken");
  [tmp8, dependencyMap] = stateFromStores(first.useState(0), 2);
  const tmp7 = stateFromStores(first.useState(0), 2);
  items = [sharedValue];
  stateFromStores = require("initialize").useStateFromStores(items, () => sharedValue.useReducedMotion);
  const tmp10 = stateFromStores(first.useState(false), 2);
  first = tmp10[0];
  closure_5 = tmp10[1];
  let obj4 = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const effect = first.useEffect(() => {
    const timeout = setTimeout(() => closure_1_5(true), 80);
    return () => clearTimeout(closure_0);
  }, []);
  let items1 = [sharedValue, stateFromStores, first];
  const effect1 = first.useEffect(() => {
    if (!stateFromStores) {
      if (first) {
        const result = sharedValue.set(0);
        const obj = _mod1659;
        const obj2 = _mod1659;
        const obj4 = { duration: 1400, easing: _mod1659.Easing.linear };
        const withTimingResult = timing_timing.withTiming(1, obj4);
        const obj5 = _mod1659;
        const result1 = sharedValue.set(
          obj.withRepeat(
            obj2.withSequence(withTimingResult, obj5.withDelay(350, timing_timing.withTiming(0, { duration: 0 }))),
            -1,
            false,
          ),
        );
        return () => c0(1659).cancelAnimation(sharedValue);
      }
    }
  }, items1);
  let obj5 = require("../../../../../_runtime/metro/01659__.js");
  let items2 = [closure_10, tmp8, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp15, tmp16, tmp17] = items2;
  class DiscoverFeedSkeletonTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateX: null };
      result = -2 * closure_0;
      obj1.translateX = result * (1 - closure_1.get());
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  let items3 = [tmp16, tmp17];
  DiscoverFeedSkeletonTsx1.__closure = items3;
  DiscoverFeedSkeletonTsx1.__workletHash = 13926202515563;
  DiscoverFeedSkeletonTsx1.__initData = tmp15;
  const obj7 = { children: null };
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(DiscoverFeedSkeletonTsx1);
  obj7.children = Array.from({ length: 3 }, (arg0, arg1) => {
    const obj = { style: _undefined.group, children: null };
    const obj2 = { style: _undefined.identity, children: null };
    const obj3 = { style: null };
    items = [,];
    ({ shape: arr[0], icon: arr[1] } = _undefined);
    obj3.style = items;
    const items1 = [metroImportDefault(View, obj3)];
    const obj4 = { style: _undefined.labels, children: null };
    const obj5 = { style: null };
    const items2 = [,];
    ({ shape: arr3[0], title: arr3[1] } = _undefined);
    obj5.style = items2;
    const items3 = [metroImportDefault(View, obj5)];
    const obj6 = { style: null };
    const items4 = [,];
    ({ shape: arr5[0], subtitle: arr5[1] } = _undefined);
    obj6.style = items4;
    items3[1] = metroImportDefault(View, obj6);
    obj4.children = items3;
    items1[1] = React5(View, obj4);
    obj2.children = items1;
    const items5 = [React5(View, obj2)];
    const items6 = [, ,];
    ({ shape: arr7[0], art: arr7[1] } = _undefined);
    let shortArt = c1;
    if (c1) {
      shortArt = _undefined.shortArt;
    }
    items6[2] = shortArt;
    items5[1] = metroImportDefault(View, { style: items6 });
    obj.children = items5;
    return React5(View, obj, arg1);
  });
  const obj8 = {
    style: tmp.container,
    onLayout(nativeEvent) {
      return dependencyMap(nativeEvent.nativeEvent.layout.width);
    },
    accessible: true,
    accessibilityLabel: null,
    accessibilityState: null,
    accessibilityLiveRegion: "polite",
    children: null,
  };
  let obj6 = require("../../../../../_runtime/metro/01659__.js");
  const intl = tmp2(1113).intl;
  obj8.accessibilityLabel = intl.string(_modDef2689["71GnER"]);
  obj8.accessibilityState = { busy: true };
  const obj9 = { style: tmp.masked, maskElement: closure_7(closure_5, obj7), children: null };
  let items4 = [tmp.fill];
  let staticFill = stateFromStores;
  const tmp21 = closure_7(closure_5, obj7);
  if (!stateFromStores) {
    staticFill = !first;
  }
  if (!staticFill) {
    staticFill = tmp8 <= 0;
  }
  if (staticFill) {
    staticFill = tmp.staticFill;
  }
  const obj10 = { style: items4, children: null };
  items4[1] = staticFill;
  let tmp19Result = !stateFromStores;
  if (!stateFromStores) {
    tmp19Result = first;
  }
  if (tmp19Result) {
    tmp19Result = tmp8 > 0;
  }
  if (tmp19Result) {
    const obj11 = { style: null, children: null };
    let items5 = [tmp.band, ,];
    const obj12 = { width: 3 * tmp8 };
    items5[1] = obj12;
    items5[2] = animatedStyle;
    obj11.style = items5;
    const obj13 = { colors: null, start: null, end: null, style: null };
    let items6 = [token, token1, token];
    obj13.colors = items6;
    obj13.start = { x: 0, y: 0 };
    obj13.end = { x: 1, y: 0 };
    obj13.style = tmp.gradient;
    obj11.children = closure_7(tmp4(5789), obj13);
    tmp19Result = closure_7(tmp4(1659).View, obj11);
  }
  obj10.children = tmp19Result;
  obj9.children = closure_7(closure_5, obj10);
  obj8.children = closure_7(_modDef6924, obj9);
  return closure_7(closure_5, obj8);
}
