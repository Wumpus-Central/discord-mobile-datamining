// discord_app/modules/conjure/contextual_composer/native/ConjureContextualComposerSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ExpressiveGradient from "../../../../design/components/ExpressiveGradient/native/ExpressiveGradient.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function SheetGradientBackground(arg0) {
  const obj = {};
  const merged = Object.assign(arg0);
  obj.children = timestampProducer(ExpressiveGradient.ExpressiveGradient, {
    offsetBottom: 0.25,
    color: "blue",
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  });
  return timestampProducer(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  sheetBackground: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER },
  body: { flex: 1, minHeight: 0 },
  inner: { flex: 1, minHeight: 0 },
  scroll: null,
  scrollContent: null,
  header: null,
  brand: null,
  backdrop: null,
  backdropDismiss: null,
  composerWrap: null,
  targetError: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
obj2.scroll = { flex: 1, minHeight: 0, marginHorizontal: -nativeDefault.space.PX_16 };
let obj4 = { flex: 1, minHeight: 0, marginHorizontal: -nativeDefault.space.PX_16 };
obj2.scrollContent = {
  gap: nativeDefault.space.PX_20,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
  paddingBottom: nativeDefault.space.PX_24,
};
let obj5 = {
  gap: nativeDefault.space.PX_20,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
  paddingBottom: nativeDefault.space.PX_24,
};
obj2.header = { gap: nativeDefault.space.PX_8 };
let obj6 = { gap: nativeDefault.space.PX_8 };
obj2.brand = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
const rect = {
  position: "absolute",
  top: 0,
  bottom: 0,
  left: -nativeDefault.space.PX_16,
  right: -nativeDefault.space.PX_16,
};
obj2.backdrop = rect;
obj2.backdropDismiss = { top: 0 };
let obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6 };
obj2.composerWrap = {
  marginHorizontal: -nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_6,
};
let obj8 = {
  marginHorizontal: -nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_6,
};
obj2.targetError = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj2);
let closure_10 = {
  code: "(function ConjureContextualComposerSheetTsx1(){let[keyboardHeight,bottomInset]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset)};})",
};
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/conjure/contextual_composer/native/ConjureContextualComposerSheet.tsx",
);

export default function ConjureContextualComposerSheet(target) {
  target = target.target;
  let setTarget;
  importDefault = undefined;
  let ref;
  const tmp = closure_8();
  const bottom = require("useSafeAreaInsets")().bottom;
  let bound = bottom;
  if (obj.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - tmp2(tmp3[5]).space.PX_12);
  }
  obj = setTarget(ref[8]);
  const tmp7 = require("useAnimatedKeyboardHeight")();
  items = [closure_10, tmp7, bound];
  setTarget = undefined;
  importDefault = undefined;
  [tmp8, tmp9, tmp10] = items;
  class ConjureContextualComposerSheetTsx1 {
    constructor() {
      obj = { paddingBottom: Math.max(setTarget.get(), closure_1) };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10];
  ConjureContextualComposerSheetTsx1.__closure = items1;
  ConjureContextualComposerSheetTsx1.__workletHash = 16357678138352;
  ConjureContextualComposerSheetTsx1.__initData = tmp8;
  const animatedStyle = setTarget(ref[10]).useAnimatedStyle(ConjureContextualComposerSheetTsx1);
  const tmp4Result = setTarget(ref[10]);
  const conjureContextualComposerConfig = setTarget(ref[11]).getConjureContextualComposerConfig(target.surface);
  const tmp13 = require("useConjureContextualComposerTarget")(target, "ConjureContextualComposerSheet");
  setTarget = tmp13.setTarget;
  ({ target: target2, guilds, canChangeTarget } = tmp13);
  const tmp4Result3 = setTarget(ref[11]);
  [tmp15, c1] = noop.useState(null);
  ref = noop.useRef(null);
  const tmp14 = _slicedToArray(noop.useState(null), 2);
  [tmp18, tmp19] = noop.useState(false);
  const callback = noop.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [setTarget];
  const callback1 = noop.useCallback((arg0) => {
    _undefined(ref[13])(arg0, { entryPoint: "create" });
  }, []);
  const callback2 = noop.useCallback((ref) => {
    setTarget(ref);
    _undefined(null);
  }, items2);
  const callback3 = noop.useCallback(() => {
    const intl = util.intl;
    const stringResult = intl.string(_modDef4499["5WxaFS"]);
    _undefined(stringResult);
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    AccessibilityAnnouncer.announce(stringResult, "assertive");
  }, []);
  const obj2 = {
    scrollable: true,
    startExpanded: true,
    keyboardShouldPersistTaps: "handled",
    backgroundStyles: tmp.sheetBackground,
    backgroundComponent: SheetGradientBackground,
    children: null,
  };
  const obj3 = { style: null, children: null };
  const items3 = [tmp.body, animatedStyle];
  obj3.style = items3;
  const obj4 = { style: tmp.inner, children: null };
  const obj5 = {
    style: tmp.scroll,
    contentContainerStyle: tmp.scrollContent,
    keyboardShouldPersistTaps: "handled",
    keyboardDismissMode: "on-drag",
    onScrollBeginDrag: callback,
    children: null,
  };
  const obj6 = { style: tmp.header, children: null };
  const obj7 = { style: tmp.brand, children: null };
  const tmp17 = _slicedToArray(noop.useState(false), 2);
  const items4 = [
    closure_6(setTarget(ref[19]).MagicWandIcon, {
      size: "xs",
      color: require("native").colors.ICON_BRAND,
      accessible: false,
    }),
  ];
  const obj9 = { variant: "body-sm/semibold", color: "text-strong", children: null };
  let intl = tmp4(tmp3[14]).intl;
  obj9.children = intl.string(require("../../intl/ConjureUntranslated.messages.js").uk6jhJ);
  items4[1] = closure_6(setTarget(ref[20]).Text, obj9);
  obj7.children = items4;
  const items5 = [closure_7(View, obj7), ,];
  const obj10 = { variant: "nitro-sm", color: "text-subtle", accessibilityRole: "header", children: null };
  const intl2 = tmp4(tmp3[14]).intl;
  obj10.children = intl2.format(conjureContextualComposerConfig.title, {
    surfaceHook(children, arg1) {
      return closure_1_6(setTarget(ref[20]).Text, { variant: "nitro-sm", color: "text-strong", children }, arg1);
    },
  });
  items5[1] = closure_6(setTarget(ref[20]).Text, obj10);
  const obj12 = { variant: "body-sm/normal", color: "text-default", children: null };
  const intl3 = tmp4(tmp3[14]).intl;
  obj12.children = intl3.string(conjureContextualComposerConfig.body);
  items5[2] = closure_6(setTarget(ref[20]).Text, obj12);
  obj6.children = items5;
  const items6 = [
    closure_7(View, obj6),
    closure_6(require("ConjureContextualComposerShowcase"), { surface: target.surface }),
  ];
  obj5.children = items6;
  const items7 = [closure_7(setTarget(ref[18]).BottomSheetScrollView, obj5), ,];
  let tmp24Result = null;
  if (tmp18) {
    const obj14 = {
      style: tmp.backdrop,
      entering: tmp4(tmp3[10]).FadeIn,
      exiting: tmp4(tmp3[10]).FadeOut,
      children: null,
    };
    const obj15 = { onDismiss: callback, accessibilityLabel: null, accessibleDismissStyle: null };
    const intl4 = tmp4(tmp3[14]).intl;
    obj15.accessibilityLabel = intl4.string(tmp2(tmp3[15])["teP/Rk"]);
    obj15.accessibleDismissStyle = tmp.backdropDismiss;
    obj14.children = closure_6(tmp4(tmp3[22]).Backdrop, obj15);
    tmp24Result = closure_6(tmp2(tmp3[10]).View, obj14);
  }
  items7[1] = tmp24Result;
  const obj16 = { style: tmp.composerWrap, children: null };
  let tmp24Result2 = null;
  if (null != tmp15) {
    const obj17 = { style: tmp.targetError, accessibilityRole: "alert", children: null };
    const obj18 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp15 };
    obj17.children = closure_6(tmp4(tmp3[20]).Text, obj18);
    tmp24Result2 = closure_6(View, obj17);
  }
  const items8 = [tmp24Result2];
  const obj19 = {
    target: target2,
    guilds,
    onChangeTarget: null,
    targetPlaceholder: null,
    onTargetRequired: null,
    onCreated: null,
    onFocusChange: null,
    placeholder: null,
    initialPrompt: null,
    clearable: true,
    ref: null,
  };
  let tmp30;
  const obj11 = {
    surfaceHook(children, arg1) {
      return closure_1_6(setTarget(ref[20]).Text, { variant: "nitro-sm", color: "text-strong", children }, arg1);
    },
  };
  const obj13 = { surface: target.surface };
  const obj8 = { size: "xs", color: require("native").colors.ICON_BRAND, accessible: false };
  if (canChangeTarget) {
    tmp30 = callback2;
  }
  obj19.onChangeTarget = tmp30;
  const intl5 = tmp4(tmp3[14]).intl;
  obj19.targetPlaceholder = intl5.string(require("../../intl/ConjureUntranslated.messages.js").BRveuj);
  obj19.onTargetRequired = callback3;
  obj19.onCreated = callback1;
  obj19.onFocusChange = tmp19;
  const intl6 = tmp4(tmp3[14]).intl;
  obj19.placeholder = intl6.string(conjureContextualComposerConfig.placeholder);
  const tmp2Result = require("ConjureHomePromptComposer");
  obj19.initialPrompt = setTarget(ref[11]).getConjureContextualComposerPrefill(target.surface);
  obj19.ref = ref;
  items8[1] = closure_6(tmp2Result, obj19);
  obj16.children = items8;
  items7[2] = closure_7(View, obj16);
  obj4.children = items7;
  obj3.children = closure_7(View, obj4);
  obj2.children = closure_6(require("../../../../../_runtime/metro/01662__.js").View, obj3);
  return closure_6(setTarget(ref[17]).ActionSheet, obj2);
}
export const CONJURE_CONTEXTUAL_COMPOSER_SHEET_KEY = "ConjureContextualComposerSheet";
