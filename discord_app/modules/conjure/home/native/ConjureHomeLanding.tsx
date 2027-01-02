// discord_app/modules/conjure/home/native/ConjureHomeLanding.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Link from "../../../../../_runtime/01510_Link.js";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import ConjureHomePromptComposerDefault from "ConjureHomePromptComposer.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import ConjureHomeCarouselDefault from "ConjureHomeCarousel.tsx";
import ConjureHomeBackdropDefault from "ConjureHomeBackdrop.tsx";
import ConjureHomeFeatureListDefault from "ConjureHomeFeatureList.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_32 = nativeDefault.space.PX_32;
const createStyles = fn(5398);
let obj2 = {
  root: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  scroll: { flex: 1 },
  content: null,
  hero: null,
  badgeRow: null,
  carousel: null,
  showcase: null,
  showcaseTitle: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.content = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
let obj4 = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
obj2.hero = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj2.badgeRow = { flexDirection: "row" };
let obj6 = { marginBottom: null };
const diff = nativeDefault.space.PX_48 - PX_32;
obj6.marginBottom = diff - fn(19938).CONJURE_HOME_CAROUSEL_ROOM_BELOW;
obj2.carousel = obj6;
let obj5 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj2.showcase = { gap: nativeDefault.space.PX_16 };
let obj7 = { gap: nativeDefault.space.PX_16 };
obj2.showcaseTitle = { paddingHorizontal: nativeDefault.space.PX_16 };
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
  dependencyMap = undefined;
  let ref;
  const tmp2 = closure_9();
  const navigation = require("useNavigation").useNavigation();
  _require = navigation;
  const obj = require("useNavigation");
  const tmp7 = useAnimatedKeyboardHeightDefault();
  items = [closure_10, tmp7, useSafeAreaInsetsDefault().bottom];
  _require = undefined;
  importDefault = undefined;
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
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureHomeLandingTsx1);
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  const conjureHomeTarget = require("ConjureHomePromptComposer").useConjureHomeTarget("ConjureHomeLanding");
  ({ target, setTarget, guilds } = conjureHomeTarget);
  importDefault = noop.useRef(0);
  const tmp3Result = require("ConjureHomePromptComposer");
  [tmp14, c2] = ref(noop.useState(true), 2);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.contentOffset.y < ref.current);
  }, []);
  const callback1 = noop.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    closure_1.current = layout.y + layout.height;
  }, []);
  ref = noop.useRef(null);
  const callback2 = noop.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [navigation];
  const callback3 = noop.useCallback((projectId) => {
    if (_undefined.isFocused()) {
      const obj2 = { projectId, entryPoint: "create" };
      _undefined.dispatch(Link.StackActions.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj2));
    }
  }, items2);
  const obj3 = { style: null, children: null };
  const items3 = [tmp2.root, animatedStyle];
  obj3.style = items3;
  const items4 = [closure_7(ConjureHomeBackdropDefault, {}), ,];
  const obj4 = {
    style: tmp2.scroll,
    contentContainerStyle: tmp2.content,
    keyboardShouldPersistTaps: "handled",
    onScrollBeginDrag: callback2,
    onTouchEnd: callback2,
    onScroll: callback,
    scrollEventThrottle: 100,
    children: null,
  };
  const obj5 = { style: tmp2.hero, children: null };
  const obj6 = { style: tmp2.badgeRow, children: null };
  const obj7 = { type: null, variant: "primary" };
  const obj8 = { text: null };
  const intl = tmp3(1114).intl;
  obj8.text = intl.string(_modDef4499.y6T1Nu);
  obj7.type = obj8;
  obj6.children = closure_7(require("Badge").Badge, obj7);
  const items5 = [closure_7(closure_6, obj6), ,];
  const obj9 = { variant: "display-md", color: "text-strong", accessibilityRole: "header", children: null };
  const intl2 = tmp3(1114).intl;
  obj9.children = intl2.string(_modDef4499.doYpEy);
  items5[1] = closure_7(require("Text/Text").Text, obj9);
  const obj10 = { variant: "body-sm/normal", color: "text-strong", children: null };
  const intl3 = tmp3(1114).intl;
  obj10.children = intl3.string(_modDef4499.BH58fD);
  items5[2] = closure_7(require("Text/Text").Text, obj10);
  obj5.children = items5;
  const items6 = [closure_8(closure_6, obj5), ,];
  const tmp13 = ref(noop.useState(true), 2);
  items6[1] = closure_7(closure_6, {
    style: tmp2.carousel,
    onLayout: callback1,
    children: closure_7(ConjureHomeCarouselDefault, { onScreen: tmp14 }),
  });
  const obj12 = { style: tmp2.showcase, children: null };
  const obj13 = {
    variant: "heading-lg/medium",
    color: "text-strong",
    accessibilityRole: "header",
    style: tmp2.showcaseTitle,
    children: null,
  };
  const intl4 = tmp3(1114).intl;
  obj13.children = intl4.string(_modDef4499.IiQEVd);
  const items7 = [closure_7(require("Text/Text").Text, obj13), closure_7(ConjureHomeFeatureListDefault, {})];
  obj12.children = items7;
  items6[2] = closure_8(closure_6, obj12);
  obj4.children = items6;
  items4[1] = closure_8(closure_5, obj4);
  const obj14 = {
    target,
    guilds,
    onChangeTarget: setTarget,
    onCreated: callback3,
    focusRequest,
    ref,
    placeholder: null,
  };
  const obj11 = {
    style: tmp2.carousel,
    onLayout: callback1,
    children: closure_7(ConjureHomeCarouselDefault, { onScreen: tmp14 }),
  };
  const intl5 = tmp3(1114).intl;
  obj14.placeholder = intl5.string(_modDef4499.Hy0OLY);
  items4[2] = closure_7(ConjureHomePromptComposerDefault, obj14);
  obj3.children = items4;
  return closure_8(_modDef1662.View, obj3);
}
