// discord_app/modules/conjure/share/native/ConjureRecipientFrame.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import ConjureAppSheetIconDefault from "../../app_hover_card/native/ConjureAppSheetIcon.tsx";
import useConjureSharedProjectFrameDefault from "../useConjureSharedProjectFrame.tsx";
import useConjureDemoProgress from "../useConjureDemoProgress.tsx";
import useConjureRecipientFrameDefault from "../useConjureRecipientFrame.tsx";
import useInlineFrameOAuthNavigationDefault from "../../../frames/native/useInlineFrameOAuthNavigation.tsx";
import conjureShareIncludesDefault from "../conjureShareIncludes.tsx";
import conjurePublishIncludeIcons from "../../publish/native/conjurePublishIncludeIcons.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;
const _modDef1662 = _mod1662;
const useConjureDemoProgressDefault = useConjureDemoProgress;

require = fn;
function RevealVeil() {
  const tmp = closure_12();
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(1);
  _require = sharedValue;
  items = [sharedValue];
  const effect = noop.useEffect(() => {
    const obj = timing_timing;
    const result = _undefined.set(obj.withTiming(0, { duration: useConjureDemoProgress.DEMO_REVEAL_FADE_MS }));
    return () => c0(dependencyMap[7]).cancelAnimation(_undefined);
  }, items);
  let obj = require("../../../../../_runtime/metro/01662__.js");
  const items1 = [closure_13, sharedValue];
  _require = undefined;
  [tmp5, tmp6] = items1;
  class ConjureRecipientFrameTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items2 = [tmp6];
  ConjureRecipientFrameTsx1.__closure = items2;
  ConjureRecipientFrameTsx1.__workletHash = 573807664424;
  ConjureRecipientFrameTsx1.__initData = tmp5;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureRecipientFrameTsx1);
  const obj3 = { pointerEvents: "none", style: null, accessible: false };
  const items3 = [tmp.revealVeil, animatedStyle];
  obj3.style = items3;
  return closure_8(_modDef1662.View, obj3);
}
function DemoLoadingOverlay(application) {
  const demoProgress = application.demoProgress;
  _require = demoProgress;
  const reducedMotion = application.reducedMotion;
  importDefault = reducedMotion;
  const tmp = closure_12();
  dependencyMap = tmp2;
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(demoProgress.progress);
  let obj = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj3 = require("../../../../../_runtime/metro/01662__.js");
  let num = 1;
  const sharedValue3 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(1);
  let obj4 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue4 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj5 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue5 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(1);
  let obj6 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue6 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  items = [sharedValue1];
  const items1 = [demoProgress.progress, "completing" === demoProgress.phase, sharedValue];
  const callback = sharedValue.useCallback((nativeEvent) => {
    const result = sharedValue1.set(nativeEvent.nativeEvent.layout.width);
  }, items);
  const effect = sharedValue.useEffect(() => {
    let num = 160;
    if (c2) {
      num = useConjureDemoProgress.DEMO_COMPLETE_FILL_MS;
    }
    const obj2 = { duration: num, easing: null };
    const Easing = _mod1662.Easing;
    const out = Easing.out;
    const Easing2 = _mod1662.Easing;
    if (c2) {
      let outResult = out(Easing2.cubic);
    } else {
      outResult = out(Easing2.quad);
    }
    obj2.easing = outResult;
    const result = sharedValue.set(timing_timing.withTiming(_undefined.progress, obj2));
  }, items1);
  const items2 = [sharedValue6, sharedValue4, sharedValue2, sharedValue3, sharedValue5, sharedValue];
  const effect1 = sharedValue.useEffect(
    () => () => {
      c0(1662).cancelAnimation(sharedValue);
      const obj = c0(1662);
      c0(1662).cancelAnimation(sharedValue2);
      const obj2 = c0(1662);
      c0(1662).cancelAnimation(sharedValue3);
      const obj3 = c0(1662);
      c0(1662).cancelAnimation(sharedValue4);
      const obj4 = c0(1662);
      c0(1662).cancelAnimation(sharedValue5);
      const obj5 = c0(1662);
      c0(1662).cancelAnimation(sharedValue6);
    },
    items2,
  );
  const items3 = [
    sharedValue6,
    sharedValue4,
    sharedValue2,
    sharedValue3,
    "completing" === demoProgress.phase,
    sharedValue5,
    reducedMotion,
  ];
  const effect2 = sharedValue.useEffect(() => {
    if (c1) {
      _mod1662.cancelAnimation(sharedValue2);
      _mod1662.cancelAnimation(sharedValue4);
      const result = sharedValue2.set(0);
      const result1 = sharedValue4.set(0);
    } else if (c2) {
      _mod1662.cancelAnimation(sharedValue2);
      _mod1662.cancelAnimation(sharedValue4);
      const obj4 = { duration: 110, easing: null };
      const Easing4 = _mod1662.Easing;
      obj4.easing = Easing4.out(_mod1662.Easing.ease);
      const result2 = sharedValue2.set(timing_timing.withTiming(0, obj4));
      const result3 = sharedValue4.set(1);
      const obj14 = _mod1662;
      const obj6 = { duration: 110, easing: null };
      const Easing5 = _mod1662.Easing;
      obj6.easing = Easing5.out(_mod1662.Easing.cubic);
      const withTimingResult = timing_timing.withTiming(1.09, obj6);
      const obj9 = { duration: 110, easing: null };
      const Easing6 = _mod1662.Easing;
      obj9.easing = Easing6.out(_mod1662.Easing.cubic);
      const result4 = sharedValue3.set(obj14.withSequence(withTimingResult, timing_timing.withTiming(1, obj9)));
      const obj19 = _mod1662;
      const obj13 = { duration: useConjureDemoProgress.DEMO_REVEAL_FADE_MS, easing: null };
      const Easing7 = _mod1662.Easing;
      obj13.easing = Easing7.out(_mod1662.Easing.ease);
      const result5 = sharedValue5.set(
        obj19.withDelay(useConjureDemoProgress.DEMO_COMPLETE_FILL_MS, timing_timing.withTiming(0, obj13)),
      );
      const obj22 = _mod1662;
      const obj16 = { duration: useConjureDemoProgress.DEMO_REVEAL_FADE_MS, easing: null };
      const Easing8 = _mod1662.Easing;
      obj16.easing = Easing8.out(_mod1662.Easing.ease);
      const result6 = sharedValue6.set(
        obj22.withDelay(useConjureDemoProgress.DEMO_COMPLETE_FILL_MS, timing_timing.withTiming(1, obj16)),
      );
    } else {
      const result7 = sharedValue5.set(1);
      const result8 = sharedValue6.set(0);
      const result9 = sharedValue3.set(1);
      const obj = _mod1662;
      const obj2 = _mod1662;
      const obj18 = { duration: 1200, easing: null };
      const obj3 = timing_timing;
      const Easing = _mod1662.Easing;
      obj18.easing = Easing.inOut(_mod1662.Easing.ease);
      const tmp17 = -nativeDefault.space.PX_4;
      const withTimingResult1 = obj3.withTiming(-nativeDefault.space.PX_4, obj18);
      const obj21 = { duration: 1200, easing: null };
      const Easing2 = _mod1662.Easing;
      obj21.easing = Easing2.inOut(_mod1662.Easing.ease);
      const result10 = sharedValue2.set(
        obj.withRepeat(obj2.withSequence(withTimingResult1, timing_timing.withTiming(0, obj21)), -1, false),
      );
      const result11 = sharedValue4.set(0);
      const obj7 = _mod1662;
      const obj24 = { duration: 1900, easing: null };
      const Easing3 = _mod1662.Easing;
      obj24.easing = Easing3.out(_mod1662.Easing.ease);
      const result12 = sharedValue4.set(obj7.withRepeat(timing_timing.withTiming(1, obj24), -1, false));
    }
    return tmp41;
  }, items3);
  let obj7 = require("../../../../../_runtime/metro/01662__.js");
  const items4 = [closure_15, sharedValue5];
  _require = undefined;
  [tmp16, tmp17] = items4;
  class ConjureRecipientFrameTsx2 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items5 = [tmp17];
  ConjureRecipientFrameTsx2.__closure = items5;
  ConjureRecipientFrameTsx2.__workletHash = 13723150928139;
  ConjureRecipientFrameTsx2.__initData = tmp16;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureRecipientFrameTsx2);
  let obj8 = require("../../../../../_runtime/metro/01662__.js");
  const items6 = [closure_16, sharedValue6, nativeDefault];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items6;
  class ConjureRecipientFrameTsx3 {
    constructor() {
      value = closure_0.get();
      obj = { transform: null };
      obj1 = { translateY: -closure_1.space.PX_6 * value };
      items = [,];
      items[0] = obj1;
      obj4 = { scale: 1 - 0.04 * value };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items7 = [tmp21, tmp22];
  ConjureRecipientFrameTsx3.__closure = items7;
  ConjureRecipientFrameTsx3.__workletHash = 3843365718515;
  ConjureRecipientFrameTsx3.__initData = tmp20;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureRecipientFrameTsx3,
  );
  const tmp3Result = require("../../../../../_runtime/metro/01662__.js");
  const items8 = [closure_17, sharedValue2, sharedValue3];
  _require = undefined;
  importDefault = undefined;
  [tmp24, tmp25, tmp26] = items8;
  class ConjureRecipientFrameTsx4 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() };
      items = [,];
      items[0] = obj1;
      obj4 = { scale: closure_1.get() };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items9 = [tmp25, tmp26];
  ConjureRecipientFrameTsx4.__closure = items9;
  ConjureRecipientFrameTsx4.__workletHash = 3556126212672;
  ConjureRecipientFrameTsx4.__initData = tmp24;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureRecipientFrameTsx4,
  );
  const tmp3Result4 = require("../../../../../_runtime/metro/01662__.js");
  const items10 = [closure_18, sharedValue4];
  _require = undefined;
  [tmp28, tmp29] = items10;
  class ConjureRecipientFrameTsx5 {
    constructor() {
      value = closure_0.get();
      obj = { opacity: 0.7 * (1 - value), transform: null };
      obj1 = { scale: 0.92 + 0.46 * value };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items11 = [tmp29];
  ConjureRecipientFrameTsx5.__closure = items11;
  ConjureRecipientFrameTsx5.__workletHash = 16113603481297;
  ConjureRecipientFrameTsx5.__initData = tmp28;
  const animatedStyle3 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureRecipientFrameTsx5,
  );
  if (sharedValue1.isRTL) {
    num = -1;
  }
  const tmp3Result5 = require("../../../../../_runtime/metro/01662__.js");
  const items12 = [closure_19, sharedValue1, sharedValue, num];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp31, tmp32, tmp33, tmp34] = items12;
  class ConjureRecipientFrameTsx6 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      if (value <= 0) {
        obj1 = { width: null };
        tmp4 = globalThis;
        _HermesInternal = HermesInternal;
        str = "%";
        str2 = "";
        obj1.width = "" + value1 + "%";
        obj = obj1;
      } else {
        obj = { width: "100%", transform: null };
        obj4 = { translateX: null };
        tmp3 = closure_2;
        num = 100;
        obj4.translateX = closure_2 * ((value1 - 100) / 100) * value;
        items = [];
        items[0] = obj4;
        obj.transform = items;
      }
      return obj;
    }
  }
  const items13 = [tmp32, tmp33, tmp34];
  ConjureRecipientFrameTsx6.__closure = items13;
  ConjureRecipientFrameTsx6.__workletHash = 1381154309884;
  ConjureRecipientFrameTsx6.__initData = tmp31;
  const animatedStyle4 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureRecipientFrameTsx6,
  );
  let str = "auto";
  let str2 = "auto";
  if ("completing" === demoProgress.phase) {
    str2 = "none";
  }
  let obj9 = {
    pointerEvents: str2,
    accessible: false,
    accessibilityElementsHidden: "completing" === demoProgress.phase,
    importantForAccessibility: null,
    style: null,
    children: null,
  };
  if ("completing" === demoProgress.phase) {
    str = "no-hide-descendants";
  }
  obj9.importantForAccessibility = str;
  const items14 = [tmp.loadingOverlay, animatedStyle];
  obj9.style = items14;
  let obj10 = { style: null, children: null };
  const items15 = [tmp.loadingCard, animatedStyle1];
  obj10.style = items15;
  let obj11 = { spacing: nativeDefault.space.PX_12, align: "center", children: null };
  let obj12 = { style: tmp.loadingIconWrap, children: null };
  let tmp36Result = null;
  if (!reducedMotion) {
    tmp36Result = null;
    if (!tmp2) {
      let obj13 = { pointerEvents: "none", accessible: false, style: null };
      const items16 = [tmp.loadingIconHalo, animatedStyle3];
      obj13.style = items16;
      tmp36Result = tmp36(tmp19(1662).View, obj13);
    }
  }
  const items17 = [tmp36Result];
  let obj14 = { style: animatedStyle2, children: null };
  let obj15 = { application: application.application, size: PX_48, radius: null };
  const tmp3Result6 = require("../../../../../_runtime/metro/01662__.js");
  obj15.radius = nativeDefault.radii.sm;
  obj14.children = sharedValue5(ConjureAppSheetIconDefault, obj15);
  items17[1] = sharedValue5(_modDef1662.View, obj14);
  obj12.children = items17;
  const items18 = [sharedValue6(sharedValue2, obj12), , ,];
  let str3 = "polite";
  if ("completing" === demoProgress.phase) {
    str3 = "none";
  }
  items18[1] = sharedValue5(require("Text/Text").Text, {
    variant: "body-md/medium",
    color: "text-strong",
    accessibilityLiveRegion: str3,
    children: demoProgress.label,
  });
  let obj17 = {
    style: tmp.progressTrack,
    onLayout: callback,
    accessible: "completing" !== demoProgress.phase,
    accessibilityRole: "progressbar",
    accessibilityLabel: demoProgress.label,
    accessibilityValue: { min: 0, max: 100, now: demoProgress.progress },
    children: null,
  };
  let obj18 = { style: null };
  const items19 = [tmp.progressFill, animatedStyle4];
  obj18.style = items19;
  obj17.children = sharedValue5(_modDef1662.View, obj18);
  items18[2] = sharedValue5(sharedValue2, obj17);
  let tmp36Result2 = null;
  if (demoProgress.showSlowHint) {
    let obj19 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hint, children: null };
    const intl = tmp3(1114).intl;
    obj19.children = intl.string(tmp19(4499).N6PmyL);
    tmp36Result2 = tmp36(tmp3(5926).Text, obj19);
  }
  items18[3] = tmp36Result2;
  obj11.children = items18;
  obj10.children = sharedValue6(require("Stack/Stack").Stack, obj11);
  obj9.children = sharedValue5(_modDef1662.View, obj10);
  return sharedValue5(_modDef1662.View, obj9);
}
get_ActivityIndicator = fn(17);
({ I18nManager: closure_4, StyleSheet, View: hasOwnProperty } = get_ActivityIndicator);
const FrameLayoutModes = fn(5580).FrameLayoutModes;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
const PX_48 = nativeDefault.space.PX_48;
const createStyles = fn(5398);
let obj2 = {
  noticeBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
    marginHorizontal: -nativeDefault.space.PX_16,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_6,
    borderBottomWidth: 1,
  },
  previewNoticeBar: null,
  liveNoticeBar: null,
  noticeMeta: null,
  noticeText: null,
  stage: null,
  spinner: null,
  revealVeil: null,
  notice: null,
  loadingOverlay: null,
  loadingCard: null,
  loadingIconWrap: null,
  loadingIconHalo: null,
  progressTrack: null,
  progressFill: null,
  hint: null,
  rows: null,
  row: null,
  name: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  marginHorizontal: -nativeDefault.space.PX_16,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_6,
  borderBottomWidth: 1,
};
obj2.previewNoticeBar = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO,
};
let obj4 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO,
};
obj2.liveNoticeBar = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_POSITIVE,
};
let obj5 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_POSITIVE,
};
obj2.noticeMeta = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.noticeText = { flexShrink: 1 };
let obj6 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.stage = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  marginHorizontal: -nativeDefault.space.PX_16,
  justifyContent: "center",
  overflow: "hidden",
};
obj2.spinner = { alignSelf: "center" };
let obj8 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj8.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
obj2.revealVeil = obj8;
let obj7 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  marginHorizontal: -nativeDefault.space.PX_16,
  justifyContent: "center",
  overflow: "hidden",
};
obj2.notice = { padding: nativeDefault.space.PX_16, width: "100%", alignSelf: "center" };
let obj10 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj10.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
obj10.alignItems = "center";
obj10.justifyContent = "center";
obj2.loadingOverlay = obj10;
let obj9 = { padding: nativeDefault.space.PX_16, width: "100%", alignSelf: "center" };
obj2.loadingCard = { padding: nativeDefault.space.PX_24, width: "100%", maxWidth: 300, alignSelf: "center" };
obj2.loadingIconWrap = { alignItems: "center", justifyContent: "center" };
let size = {
  position: "absolute",
  width: PX_48 + nativeDefault.space.PX_12,
  height: PX_48 + nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
};
obj2.loadingIconHalo = size;
const size1 = {
  width: "100%",
  height: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
  overflow: "hidden",
};
obj2.progressTrack = size1;
const size2 = {
  width: "100%",
  height: "100%",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.progressFill = size2;
obj2.hint = { textAlign: "center" };
let obj11 = { padding: nativeDefault.space.PX_24, width: "100%", maxWidth: 300, alignSelf: "center" };
obj2.rows = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
let obj12 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
obj2.row = { padding: nativeDefault.space.PX_12 };
obj2.name = { flex: 1 };
let closure_12 = createStyles.createStyles(obj2);
let closure_13 = {
  code: "(function ConjureRecipientFrameTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})",
};
let closure_15 = {
  code: "(function ConjureRecipientFrameTsx2(){let[overlayOpacity]=this.__closure;return{opacity:overlayOpacity.get()};})",
};
let closure_16 = {
  code: "(function ConjureRecipientFrameTsx3(){let[cardExit,tokens]=this.__closure;const exit=cardExit.get();return{transform:[{translateY:-tokens.space.PX_6*exit},{scale:1-0.04*exit}]};})",
};
let closure_17 = {
  code: "(function ConjureRecipientFrameTsx4(){let[iconFloat,iconScale]=this.__closure;return{transform:[{translateY:iconFloat.get()},{scale:iconScale.get()}]};})",
};
let closure_18 = {
  code: "(function ConjureRecipientFrameTsx5(){let[haloProgress]=this.__closure;const p=haloProgress.get();return{opacity:0.7*(1-p),transform:[{scale:0.92+0.46*p}]};})",
};
let closure_19 = {
  code: "(function ConjureRecipientFrameTsx6(){let[trackWidth,progress,fillDirection]=this.__closure;const width=trackWidth.get();const pct=progress.get();if(width<=0){return{width:pct+\"%\"};}return{width:'100%',transform:[{translateX:fillDirection*((pct-100)/100)*width}]};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/share/native/ConjureRecipientFrame.tsx");

export default function ConjureRecipientFrame(onClose) {
  onClose = onClose.onClose;
  const merged = Object.assign(onClose, Object.assign({ onClose: 0 }));
  importDefault = undefined;
  const tmp4 = closure_12();
  ({ shared, guildId, channelId } = merged);
  ({ demo, frameId, attempt, state, retry, reset } = useConjureRecipientFrameDefault(merged));
  let tmp7 = demo;
  const tmp5 = useConjureRecipientFrameDefault(merged);
  if (demo) {
    tmp7 = "ready" === state;
  }
  const tmp6Result = useConjureDemoProgressDefault("pending" === state, tmp7, attempt);
  items = [AccessibilityStore];
  const stateFromStores = onClose(504).useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { guildId, channelId };
  const tmp11 = useConjureSharedProjectFrameDefault(shared.project, shared.application, obj2);
  importDefault = tmp11;
  const obj = onClose(504);
  const sharedFrameDestinationLabel = onClose(13050).useSharedFrameDestinationLabel(
    shared.project,
    shared.application,
    obj2,
  );
  let id = null;
  const obj3 = onClose(13050);
  if (!demo) {
    id = null;
    if ("ready" === state) {
      id = shared.application.id;
    }
  }
  useInlineFrameOAuthNavigationDefault(id);
  const items1 = [tmp4.noticeBar];
  const obj4 = { style: items1, children: null };
  items1[1] = demo ? tmp4.previewNoticeBar : tmp4.liveNoticeBar;
  const obj5 = { style: tmp4.noticeMeta, children: null };
  colors = tmp2(575).colors;
  const items2 = [
    closure_8(onClose(6139).CircleInformationIcon, {
      size: "xs",
      color: demo ? colors.ICON_FEEDBACK_INFO : colors.ICON_FEEDBACK_POSITIVE,
    }),
    ,
  ];
  let str3 = "text-feedback-positive";
  if (demo) {
    str3 = "text-feedback-info";
  }
  const obj7 = { variant: "body-xs/semibold", color: str3, children: null };
  const intl = tmp9(1114).intl;
  const tmp2Result5 = _modDef4499;
  obj7.children = intl.string(demo ? tmp2Result5["SPpJ9/"] : tmp2Result5.JIiqbR);
  items2[1] = closure_8(onClose(5926).Text, obj7);
  const obj8 = {
    variant: "body-xs/normal",
    color: "text-default",
    style: tmp4.noticeText,
    lineClamp: 1,
    children: null,
  };
  const intl2 = tmp9(1114).intl;
  const tmp2Result6 = _modDef4499;
  obj8.children = intl2.string(demo ? tmp2Result6.LNvYZ9 : tmp2Result6.JY8K8F);
  items2[2] = closure_8(onClose(5926).Text, obj8);
  obj5.children = items2;
  const items3 = [closure_9(closure_5, obj5)];
  if (demo) {
    if ("ready" === state) {
      const obj9 = {
        variant: "tertiary",
        size: "sm",
        icon: closure_8(tmp9(13066).RefreshIcon, { size: "xs" }),
        accessibilityLabel: null,
        onPress: null,
      };
      const intl4 = tmp9(1114).intl;
      obj9.accessibilityLabel = intl4.string(tmp2(4499)["jq/Gas"]);
      obj9.onPress = reset;
      let tmp18Result = closure_8(tmp9(8274).IconButton, obj9);
    }
    items3[1] = tmp18Result;
    obj4.children = items3;
    const items4 = [closure_9(closure_5, obj4)];
    const obj10 = { style: null, children: null };
    const items5 = [tmp4.stage];
    const obj11 = { height: 0.46 * useWindowDimensionsDefault().height };
    items5[1] = obj11;
    obj10.style = items5;
    if ("ready" === state) {
      const obj12 = { frameId, level: tmp9(12319).FrameStackLevel.AboveAppContent, presentation: null };
      const obj13 = { layoutMode: FrameLayoutModes.FOCUSED };
      obj12.presentation = obj13;
      const items6 = [closure_8(tmp2(13068), obj12)];
      let tmp18Result3 = null;
      if (!demo) {
        tmp18Result3 = null;
        if (!stateFromStores) {
          const _HermesInternal = HermesInternal;
          tmp18Result3 = closure_8(RevealVeil, {}, "" + frameId + ":" + attempt);
        }
      }
      const obj14 = { children: null };
      items6[1] = tmp18Result3;
      obj14.children = items6;
      let tmp18Result4 = closure_9(closure_10, obj14);
      const tmp2Result7 = tmp2(13068);
    } else if ("loading" === state) {
      const obj15 = { style: tmp4.spinner, children: closure_8(tmp9(6868).ActivityIndicator, {}) };
      tmp18Result4 = closure_8(closure_5, obj15);
    } else {
      tmp18Result4 = null;
      if ("failed" === state) {
        const obj16 = { spacing: tmp2(575).space.PX_12, align: "center", style: tmp4.notice, children: null };
        let Text = tmp9(5926).Text;
        let string = tmp9(1114).intl;
        let string2 = string.string;
        let tmp2Result8 = tmp2(4499);
        const obj17 = {
          variant: "body-md/normal",
          color: "text-default",
          accessibilityRole: "alert",
          children: string2(demo ? tmp2Result8.X0c9Bw : tmp2Result8.yP8QfR),
        };
        tmp2Result8 = [closure_8(Text, obj17)];
        const obj18 = { variant: "secondary", size: "sm", text: null, onPress: null };
        const intl5 = tmp9(1114).intl;
        string = intl5.string;
        string2 = string(tmp9(1114).t["5911Lb"]);
        obj18.text = string2;
        obj18.onPress = retry;
        Text = closure_8(tmp9(5940).Button, obj18);
        tmp2Result8[1] = Text;
        obj16.children = tmp2Result8;
        closure_9(tmp9(5925).Stack, obj16);
      }
    }
    const items7 = [tmp18Result4];
    if ("loading" === tmp6Result.phase) {
      const obj19 = { application: shared.application, demoProgress: tmp6Result, reducedMotion: stateFromStores };
      let tmp18Result5 = closure_8(DemoLoadingOverlay, obj19, attempt);
    } else {
      tmp18Result5 = null;
    }
    const obj20 = { children: null };
    items7[1] = tmp18Result5;
    obj10.children = items7;
    items4[1] = closure_9(closure_5, obj10);
    obj20.children = items4;
    return closure_9(closure_5, obj20);
  }
  tmp18Result = null;
  if (!demo) {
    tmp18Result = null;
    if (null != tmp11) {
      let stringResult = sharedFrameDestinationLabel;
      if (sharedFrameDestinationLabel == null) {
        const intl3 = tmp9(1114).intl;
        stringResult = intl3.string(tmp9(1114).t["Cia+A8"]);
      }
      const obj21 = {
        variant: "primary",
        size: "sm",
        text: stringResult,
        onPress() {
          if (onClose != null) {
            tmp();
          }
          closure_1();
        },
      };
      tmp18Result = closure_8(tmp9(5940).Button, obj21);
    }
  }
  const obj6 = { size: "xs", color: demo ? colors.ICON_FEEDBACK_INFO : colors.ICON_FEEDBACK_POSITIVE };
  const tmp2Result = useInlineFrameOAuthNavigationDefault;
}
export function ConjureShareIncludes(shared) {
  shared = shared.shared;
  const tmp = closure_12();
  _require = tmp;
  const arr = conjureShareIncludesDefault(shared.project, shared.application.name);
  let tmp4 = null;
  if (0 !== arr.length) {
    let obj = { spacing: nativeDefault.space.PX_8, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const intl = require("util").intl;
    obj2.children = intl.string(_modDef4499.BqNMms);
    items = [closure_8(require("Text/Text").Text, obj2)];
    const obj3 = {
      style: tmp.rows,
      children: arr.map((children) => {
        ({ icon, hint } = children);
        const obj = {
          direction: "horizontal",
          align: "center",
          spacing: nativeDefault.space.PX_8,
          style: closure_0.row,
          children: null,
        };
        items = [
          React5(conjurePublishIncludeIcons.INCLUDE_ICONS[icon], {
            size: "xs",
            color: nativeDefault.colors.ICON_MUTED,
          }),
          React5(Text_Text.Text, {
            variant: "body-md/medium",
            color: "text-default",
            style: closure_0.name,
            lineClamp: 1,
            children: children.label,
          }),
        ];
        let tmp4Result = null;
        if (null != hint) {
          const obj4 = { variant: "body-xs/normal", color: "text-subtle", children: hint };
          tmp4Result = React5(Text_Text.Text, obj4);
        }
        items[2] = tmp4Result;
        obj.children = items;
        return React6(Stack_Stack.Stack, obj, icon);
      }),
    };
    items[1] = closure_8(closure_5, obj3);
    obj.children = items;
    tmp4 = closure_9(require("Stack/Stack").Stack, obj);
  }
  return tmp4;
}
