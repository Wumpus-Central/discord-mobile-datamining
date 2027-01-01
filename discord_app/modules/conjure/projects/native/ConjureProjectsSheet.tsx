// discord_app/modules/conjure/projects/native/ConjureProjectsSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import useMountEffectDefault from "../../../../hooks/useMountEffect.tsx";
import BottomSheetModal from "../../../../../_runtime/07162_BottomSheetModal.js";
import Search_SearchBar from "../../../../design/components/Search/native/SearchBar.native.tsx";
import _modDef7589 from "../../../../../_runtime/metro/07589__.js";
import useConjureEntryPointPlacementDefault from "../../title_bar/native/useConjureEntryPointPlacement.tsx";
import ThemedGradientDefault from "../../../client_themes/native/ThemedGradient.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import ConjureHomePromptComposerDefault from "../../home/native/ConjureHomePromptComposer.tsx";
import confirmConjureYouBarPinDefault from "../../title_bar/native/confirmConjureYouBarPin.tsx";
import ConjureProjectListGradientDefault from "ConjureProjectListGradient.tsx";
import ConjureProjectGroupListDefault from "ConjureProjectGroupList.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function confirmPin() {
  confirmConjureYouBarPinDefault(true);
}
function SheetBackground(style) {
  const merged = Object.assign(style, Object.assign({ style: 0 }));
  const obj = {};
  const merged1 = Object.assign(merged);
  obj.style = style.style;
  if (tmp4) {
    let tmp5Result = timestampProducer(ThemedGradientDefault, { absolute: true, mix: true });
  } else {
    tmp5Result = timestampProducer(ConjureProjectListGradientDefault, {});
  }
  obj.children = tmp5Result;
  return timestampProducer(View, obj);
}
function ProjectSearchBar(arg0) {
  const shouldHandleKeyboardEvents = BottomSheetModal.useBottomSheetInternal().shouldHandleKeyboardEvents;
  items = [shouldHandleKeyboardEvents];
  const callback = noop.useCallback(() => shouldHandleKeyboardEvents.set(false), items);
  const obj2 = {};
  const merged = Object.assign(arg0);
  obj2.onFocus = callback;
  return timestampProducer(Search_SearchBar.SearchBar, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const ConjureProjectsSheet = "ConjureProjectsSheet";
const createStyles = fn(5398);
let obj2 = {
  sheetBackground: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
  header: null,
  headerRow: null,
  title: null,
  headerActions: null,
  body: null,
  inner: null,
  scroll: null,
  scrollContent: null,
  scrimLayer: null,
  backdrop: null,
  backdropDismiss: null,
  composerWrap: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj2.header = { gap: nativeDefault.space.PX_12 };
let obj4 = { gap: nativeDefault.space.PX_12 };
obj2.headerRow = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
obj2.title = { flex: 1 };
const obj5 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
obj2.headerActions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.body = { flex: 1, minHeight: 0 };
obj2.inner = { flex: 1, minHeight: 0 };
let obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.scroll = { flex: 1, minHeight: 0, marginHorizontal: -nativeDefault.space.PX_16 };
let obj7 = { flex: 1, minHeight: 0, marginHorizontal: -nativeDefault.space.PX_16 };
obj2.scrollContent = {
  gap: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
  paddingBottom: nativeDefault.space.PX_32,
};
const rect = { position: "absolute", left: -nativeDefault.space.PX_16, right: -nativeDefault.space.PX_16, bottom: 0 };
obj2.scrimLayer = rect;
const rect1 = {
  position: "absolute",
  top: 0,
  bottom: 0,
  left: -nativeDefault.space.PX_16,
  right: -nativeDefault.space.PX_16,
};
obj2.backdrop = rect1;
obj2.backdropDismiss = { top: 0 };
let obj8 = {
  gap: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
  paddingBottom: nativeDefault.space.PX_32,
};
obj2.composerWrap = { marginHorizontal: -nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
let closure_9 = createStyles.createStyles(obj2);
let closure_13 = {
  code: "(function ConjureProjectsSheetTsx1(){let[keyboardHeight,bottomInset]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset)};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectsSheet.tsx");

export default function ConjureProjectsSheet() {
  const bottom = useSafeAreaInsetsDefault().bottom;
  let bound = bottom;
  if (obj.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - tmp(575).space.PX_12);
  }
  const tmp6 = closure_9();
  obj = expanded(1383);
  const token = expanded(5917).useToken(tmp(575).colors.BACKGROUND_BASE_LOWEST);
  const tmp3Result = expanded(5917);
  let gradientValue = expanded(5537).useGradientValue(tmp3(5537).GradientPercentage.END);
  if (gradientValue == null) {
    gradientValue = token;
  }
  const tmp3Result4 = expanded(5537);
  const tmp9 = useAnimatedKeyboardHeightDefault();
  items = [closure_13, tmp9, bound];
  expanded = undefined;
  importDefault = undefined;
  [tmp10, tmp11, tmp12] = items;
  class ConjureProjectsSheetTsx1 {
    constructor() {
      obj = { paddingBottom: Math.max(closure_0.get(), closure_1) };
      return obj;
    }
  }
  const items1 = [tmp11, tmp12];
  ConjureProjectsSheetTsx1.__closure = items1;
  ConjureProjectsSheetTsx1.__workletHash = 9662456592107;
  ConjureProjectsSheetTsx1.__initData = tmp10;
  const animatedStyle = expanded(1662).useAnimatedStyle(ConjureProjectsSheetTsx1);
  const tmp15 = ref(ref1.useState(false), 2);
  expanded = tmp15[0];
  importDefault = tmp15[1];
  const tmp17 = ref(ref1.useState(""), 2);
  dependencyMap = tmp18;
  ref = ref1.useRef(null);
  const tmp3Result5 = expanded(1662);
  const conjureHomeTarget = expanded(11393).useConjureHomeTarget(ConjureProjectsSheet);
  ({ target, setTarget, guilds } = conjureHomeTarget);
  const tmp21 = useConjureEntryPointPlacementDefault(ConjureProjectsSheet);
  let placement;
  if (tmp21 != null) {
    placement = tmp21.placement;
  }
  ref1 = ref1.useRef(null);
  const tmp3Result6 = expanded(11393);
  [tmp25, tmp26] = ref(ref1.useState(false), 2);
  const tmp14Result = ref(ref1.useState(false), 2);
  [tmp28, View] = ref(ref1.useState(0), 2);
  const callback = obj5.useCallback((nativeEvent) => View(nativeEvent.nativeEvent.layout.height), []);
  const callback1 = obj5.useCallback(() => {
    const current = ref1.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [expanded];
  const items3 = [expanded];
  const callback2 = obj5.useCallback(() => {
    if (first) {
      const current2 = ref.current;
      if (current2 != null) {
        current2.blur();
      }
      const current3 = ref.current;
      if (current3 != null) {
        current3.setText("");
      }
      dependencyMap("");
      closure_1(false);
    } else {
      const current = ref1.current;
      if (current != null) {
        current.blur();
      }
      closure_1(true);
    }
  }, items2);
  const effect = obj5.useEffect(() => {
    if (first) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
    }
  }, items3);
  const callback3 = obj5.useCallback((arg0) => {
    closure_1(11047)(arg0, { entryPoint: "create" });
  }, []);
  useMountEffectDefault(() => {
    first(7990).listMyProjects();
  });
  const intl = tmp3(1114).intl;
  const tmp14Result2 = ref(ref1.useState(0), 2);
  const replaced = intl.string(_modDef4499.ykCgos).replace(/\n/g, " ");
  const obj2 = {
    scrollable: true,
    startExpanded: true,
    keyboardShouldPersistTaps: "handled",
    backgroundStyles: tmp6.sheetBackground,
    backgroundComponent: SheetBackground,
    children: null,
  };
  const obj3 = { style: null, children: null };
  const items4 = [tmp6.body, animatedStyle];
  obj3.style = items4;
  const obj4 = { style: tmp6.inner, children: null };
  const obj6 = {
    style: tmp6.scroll,
    contentContainerStyle: tmp6.scrollContent,
    keyboardShouldPersistTaps: "handled",
    keyboardDismissMode: "on-drag",
    onScrollBeginDrag: callback1,
    children: null,
  };
  const obj7 = { style: tmp6.header, children: null };
  const obj8 = { style: tmp6.headerRow, children: null };
  const items5 = [
    closure_6(expanded(5926).Text, {
      variant: "nitro-sm",
      color: "text-default",
      accessibilityRole: "header",
      style: tmp6.title,
      children: replaced,
    }),
  ];
  const obj10 = { style: tmp6.headerActions, children: null };
  const obj11 = {
    icon: _modDef7589,
    variant: "icon-only",
    size: "sm",
    accessibilityLabel: null,
    accessibilityState: null,
    onPress: null,
  };
  const intl2 = tmp3(1114).intl;
  obj11.accessibilityLabel = intl2.string(_modDef4499.u0kEN9);
  obj11.accessibilityState = { expanded };
  obj11.onPress = callback2;
  const items6 = [closure_6(expanded(8274).IconButton, obj11)];
  let tmp36Result = null;
  if ("you_screen" === placement) {
    const obj12 = { icon: tmp(11564), variant: "icon-only", size: "sm", accessibilityLabel: null, onPress: null };
    const intl3 = tmp3(1114).intl;
    obj12.accessibilityLabel = intl3.string(tmp(4499).qCBh6V);
    obj12.onPress = confirmPin;
    tmp36Result = closure_6(tmp3(8274).IconButton, obj12);
  }
  items6[1] = tmp36Result;
  obj10.children = items6;
  items5[1] = closure_7(View, obj10);
  obj8.children = items5;
  const items7 = [closure_7(View, obj8)];
  let tmp36Result3 = null;
  if (expanded) {
    const obj13 = { ref, size: "md", onChange: tmp18, placeholder: null, accessibilityLabel: null };
    const intl4 = tmp3(1114).intl;
    obj13.placeholder = intl4.string(tmp(4499)["2y8sUh"]);
    const intl5 = tmp3(1114).intl;
    obj13.accessibilityLabel = intl5.string(tmp(4499).u0kEN9);
    tmp36Result3 = closure_6(ProjectSearchBar, obj13);
  }
  items7[1] = tmp36Result3;
  obj7.children = items7;
  const items8 = [closure_7(View, obj7), closure_6(ConjureProjectGroupListDefault, { query: tmp17[0] })];
  obj6.children = items8;
  const items9 = [closure_7(expanded(7162).BottomSheetScrollView, obj6), , ,];
  const obj14 = {
    style: null,
    pointerEvents: "none",
    children: closure_6(expanded(13912).ChatInputScrimGradient, { inline: true, scrimBase: gradientValue }),
  };
  const items10 = [tmp6.scrimLayer, { height: tmp28 }];
  obj14.style = items10;
  items9[1] = closure_6(View, obj14);
  let tmp36Result4 = null;
  if (tmp25) {
    const obj15 = { style: tmp6.backdrop, entering: tmp3(1662).FadeIn, exiting: tmp3(1662).FadeOut, children: null };
    const obj16 = { onDismiss: callback1, accessibilityLabel: null, accessibleDismissStyle: null };
    const intl6 = tmp3(1114).intl;
    obj16.accessibilityLabel = intl6.string(tmp(4499)["teP/Rk"]);
    obj16.accessibleDismissStyle = tmp6.backdropDismiss;
    obj15.children = closure_6(tmp3(5910).Backdrop, obj16);
    tmp36Result4 = closure_6(tmp(1662).View, obj15);
  }
  items9[2] = tmp36Result4;
  const obj17 = { style: tmp6.composerWrap, onLayout: callback, children: null };
  const obj18 = {
    target,
    guilds,
    onChangeTarget: setTarget,
    onCreated: callback3,
    onFocusChange: tmp26,
    placeholder: null,
    ref: null,
  };
  const obj9 = {
    variant: "nitro-sm",
    color: "text-default",
    accessibilityRole: "header",
    style: tmp6.title,
    children: replaced,
  };
  const str = intl.string(_modDef4499.ykCgos);
  const intl7 = tmp3(1114).intl;
  obj18.placeholder = intl7.string(_modDef4499.Hy0OLY);
  obj18.ref = ref1;
  obj17.children = closure_6(ConjureHomePromptComposerDefault, obj18);
  items9[3] = closure_6(View, obj17);
  obj4.children = items9;
  obj3.children = closure_7(View, obj4);
  obj2.children = closure_6(_modDef1662.View, obj3);
  return closure_6(expanded(7877).ActionSheet, obj2);
}
