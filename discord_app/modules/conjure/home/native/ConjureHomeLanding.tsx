// discord_app/modules/conjure/home/native/ConjureHomeLanding.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Link from "../../../../../_runtime/01507_Link.js";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_32 = nativeDefault.space.PX_32;
const createStyles = fn(5244);
let obj2 = {
  root: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  scroll: { flex: 1 },
  content: null,
  hero: null,
  badgeRow: null,
  carousel: null,
  showcase: null,
  showcaseTitle: null,
  error: null,
};
const obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.content = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
let obj4 = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
obj2.hero = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj2.badgeRow = { flexDirection: "row" };
let obj6 = { marginBottom: null };
const diff = nativeDefault.space.PX_48 - PX_32;
obj6.marginBottom = diff - fn(19476).CONJURE_HOME_CAROUSEL_ROOM_BELOW;
obj2.carousel = obj6;
let obj5 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj2.showcase = { gap: nativeDefault.space.PX_16 };
let obj7 = { gap: nativeDefault.space.PX_16 };
obj2.showcaseTitle = { paddingHorizontal: nativeDefault.space.PX_16 };
let obj8 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.error = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = {
  code: "(function ConjureHomeLandingTsx1(){let[keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),safeAreaBottom)};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeLanding.tsx");

export default function ConjureHomeLanding(focusRequest) {
  focusRequest = focusRequest.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  _require = undefined;
  let first;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let ref;
  const tmp2 = closure_9();
  const navigation = require("useNavigation").useNavigation();
  _require = navigation;
  const obj = require("useNavigation");
  const tmp7 = first(19072)();
  items = [closure_10, tmp7, first(1634)().bottom];
  _require = undefined;
  first = undefined;
  [tmp8, tmp9, tmp10] = items;
  class ConjureHomeLandingTsx1 {
    constructor() {
      obj = { paddingBottom: Math.max(closure_0.get(), closure_1) };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10];
  ConjureHomeLandingTsx1.__closure = items1;
  ConjureHomeLandingTsx1.__workletHash = 1190769444170;
  ConjureHomeLandingTsx1.__initData = tmp8;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureHomeLandingTsx1);
  const tmp13 = _slicedToArray(ref.useState(require("conjureTarget").CONJURE_TARGET_USER), 2);
  first = tmp13[0];
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  const tmp12 = _slicedToArray;
  const conjureEligibleGuilds = require("useConjureProjects").useConjureEligibleGuilds("ConjureHomeLanding");
  let CONJURE_TARGET_USER = first;
  if (first !== require("conjureTarget").CONJURE_TARGET_USER) {
    CONJURE_TARGET_USER = first;
    if (!conjureEligibleGuilds.some((id) => id.id === first)) {
      CONJURE_TARGET_USER = tmp3(19491).CONJURE_TARGET_USER;
    }
  }
  let tmp15 = null;
  if (CONJURE_TARGET_USER !== require("conjureTarget").CONJURE_TARGET_USER) {
    tmp15 = CONJURE_TARGET_USER;
  }
  dependencyMap = obj3.useRef(0);
  const tmp3Result = require("useConjureProjects");
  [tmp17, c3] = tmp12(ref.useState(true), 2);
  const callback = obj3.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.contentOffset.y < ref.current);
  }, []);
  const callback1 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    closure_2.current = layout.y + layout.height;
  }, []);
  ref = obj3.useRef(null);
  const callback2 = obj3.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [navigation];
  const callback3 = obj3.useCallback((projectId) => {
    if (_undefined.isFocused()) {
      const obj2 = { projectId, entryPoint: "create" };
      _undefined.dispatch(Link.StackActions.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj2));
    }
  }, items2);
  const tmp12Result = tmp12(ref.useState(true), 2);
  ({ createError, sending, handleSend } = first(19492)({ guildId: tmp15, onCreated: callback3 }));
  const obj4 = { style: null, children: null };
  const items3 = [tmp2.root, animatedStyle];
  obj4.style = items3;
  const items4 = [closure_7(first(19498), {}), , ,];
  const obj5 = {
    style: tmp2.scroll,
    contentContainerStyle: tmp2.content,
    keyboardShouldPersistTaps: "handled",
    onScrollBeginDrag: callback2,
    onTouchEnd: callback2,
    onScroll: callback,
    scrollEventThrottle: 100,
    children: null,
  };
  const obj6 = { style: tmp2.hero, children: null };
  const obj7 = { style: tmp2.badgeRow, children: null };
  const obj8 = { type: null, variant: "primary" };
  const obj9 = { text: null };
  const intl = tmp3(1113).intl;
  obj9.text = intl.string(first(4381).y6T1Nu);
  obj8.type = obj9;
  obj7.children = closure_7(require("Badge").Badge, obj8);
  const items5 = [closure_7(closure_6, obj7), ,];
  const obj10 = { variant: "display-md", color: "text-strong", accessibilityRole: "header", children: null };
  const intl2 = tmp3(1113).intl;
  obj10.children = intl2.string(first(4381).doYpEy);
  items5[1] = closure_7(require("Text/Text").Text, obj10);
  const obj11 = { variant: "body-sm/normal", color: "text-strong", children: null };
  const intl3 = tmp3(1113).intl;
  obj11.children = intl3.string(first(4381).BH58fD);
  items5[2] = closure_7(require("Text/Text").Text, obj11);
  obj6.children = items5;
  const items6 = [closure_8(closure_6, obj6), ,];
  const tmp23 = first(19492)({ guildId: tmp15, onCreated: callback3 });
  items6[1] = closure_7(closure_6, {
    style: tmp2.carousel,
    onLayout: callback1,
    children: closure_7(first(19476), { onScreen: tmp17 }),
  });
  const obj13 = { style: tmp2.showcase, children: null };
  const obj14 = {
    variant: "heading-lg/medium",
    color: "text-strong",
    accessibilityRole: "header",
    style: tmp2.showcaseTitle,
    children: null,
  };
  const intl4 = tmp3(1113).intl;
  obj14.children = intl4.string(first(4381).IiQEVd);
  const items7 = [closure_7(require("Text/Text").Text, obj14), closure_7(first(19499), {})];
  obj13.children = items7;
  items6[2] = closure_8(closure_6, obj13);
  obj5.children = items6;
  items4[1] = closure_8(closure_5, obj5);
  let tmp25Result = null;
  if (null != createError) {
    const obj15 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      style: tmp2.error,
      children: createError,
    };
    tmp25Result = closure_7(tmp3(5762).Text, obj15);
  }
  items4[2] = tmp25Result;
  const obj16 = {
    projectId: null,
    canSend: true,
    running: false,
    onSendFiles: null,
    sending: null,
    focusRequest: null,
    ref: null,
    placeholder: null,
    stackedAccessory: null,
  };
  const obj12 = { style: tmp2.carousel, onLayout: callback1, children: closure_7(first(19476), { onScreen: tmp17 }) };
  obj16.projectId = require("ConjureHomeTypes").CONJURE_HOME_DRAFT_KEY;
  obj16.onSendFiles = handleSend;
  obj16.sending = sending;
  obj16.focusRequest = focusRequest;
  obj16.ref = ref;
  const intl5 = tmp3(1113).intl;
  obj16.placeholder = intl5.string(first(4381).Hy0OLY);
  obj16.stackedAccessory = closure_7(first(19501), {
    target: CONJURE_TARGET_USER,
    guilds: conjureEligibleGuilds,
    onChange: tmp13[1],
  });
  items4[3] = closure_7(first(19470), obj16);
  obj4.children = items4;
  return closure_8(first(1659).View, obj4);
}
