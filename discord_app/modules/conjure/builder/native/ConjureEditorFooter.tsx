// discord_app/modules/conjure/builder/native/ConjureEditorFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;
const module_1662 = _mod1662;

require = fn;
let closure_3 = ["style"];
get_ActivityIndicator = fn(17);
({ View: closure_6, Pressable } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let closure_10 = module_1662.createAnimatedComponent(Pressable);
let items = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
let items1 = [
  nativeDefault.unsafe_rawColors.ILLO_BLUE_40,
  nativeDefault.unsafe_rawColors.ILLO_PURPLE_40,
  nativeDefault.unsafe_rawColors.ILLO_PINK_40,
];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
const createStyles = fn(5398);
let obj = {
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_4,
  },
  prompt: null,
  workingTint: null,
  promptPress: null,
  promptText: null,
  statusLine: null,
  avatarWrap: null,
  avatarHalo: null,
  avatarInner: null,
  unreadBadge: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
};
obj.prompt = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  minHeight: fn(19653).CONJURE_EDITOR_BUTTON_SIZES.lg,
  borderWidth: fn(5945).BUTTON_BORDER_WIDTH,
  borderRadius: nativeDefault.radii.round,
  overflow: "hidden",
};
const rect = {
  position: "absolute",
  top: -fn(5945).BUTTON_BORDER_WIDTH,
  bottom: -fn(5945).BUTTON_BORDER_WIDTH,
  left: -fn(5945).BUTTON_BORDER_WIDTH,
  right: -fn(5945).BUTTON_BORDER_WIDTH,
  opacity: 0.18,
};
obj.workingTint = rect;
let obj4 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  minHeight: fn(19653).CONJURE_EDITOR_BUTTON_SIZES.lg,
  borderWidth: fn(5945).BUTTON_BORDER_WIDTH,
  borderRadius: nativeDefault.radii.round,
  overflow: "hidden",
};
obj.promptPress = {
  flex: 1,
  alignSelf: "stretch",
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_10,
  paddingLeft: nativeDefault.space.PX_16,
  paddingRight: nativeDefault.space.PX_6 - fn(5945).BUTTON_BORDER_WIDTH,
};
obj.promptText = { flex: 1 };
obj.statusLine = { flex: 1, overflow: "hidden" };
let size = {
  width: 28 + nativeDefault.space.PX_4,
  height: 28 + nativeDefault.space.PX_4,
  alignItems: "center",
  justifyContent: "center",
};
obj.avatarWrap = size;
const rect1 = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderRadius: nativeDefault.radii.round,
  overflow: "hidden",
};
obj.avatarHalo = rect1;
const size1 = { width: 28, height: 28, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
obj.avatarInner = size1;
const rect2 = {
  position: "absolute",
  top: -1,
  right: -1,
  borderRadius: nativeDefault.radii.round,
  borderWidth: 2,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj.unreadBadge = rect2;
let closure_15 = createStyles.createStyles(obj);
let closure_16 = {
  code: "(function ConjureEditorFooterTsx1(){let[working,pulse]=this.__closure;return{opacity:working?0.35+pulse.get()*0.65:0,transform:[{scale:working?0.98+pulse.get()*0.08:1}]};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(surfaceActions) {
  ({ projectId, paused } = surfaceActions);
  if (paused === undefined) {
    paused = false;
  }
  _require = paused;
  surfaceActions = surfaceActions.surfaceActions;
  if (surfaceActions === undefined) {
    surfaceActions = [];
  }
  importDefault = undefined;
  let stateFromStores;
  let sharedValue;
  ({ onOpenMenu, onOpenChat } = surfaceActions);
  const tmp = closure_15();
  const tmp4 = require("useConjureActivityLine")(projectId);
  importDefault = tmp5;
  const tmp7 = null != require("conjureUnread").useConjureProjectBadge(projectId) && null == tmp4;
  const arr2 = require("useConjureOtherActiveUsers")(projectId);
  const intl = tmp6(tmp3[13]).intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js").vq1Qlq);
  let tmp9 = tmp4;
  if (null == tmp4) {
    let combined = stringResult;
    if (tmp7) {
      const intl2 = tmp6(tmp3[13]).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl2.string(tmp2(tmp3[14])["N+3Pzk"]);
    }
    tmp9 = combined;
  }
  let combined1 = tmp9;
  if (arr2.length > 0) {
    const intl3 = tmp6(tmp3[13]).intl;
    const stringResult1 = intl3.string(tmp2(tmp3[14]).pQZqMA);
    const _HermesInternal2 = HermesInternal;
    combined1 =
      "" +
      tmp9 +
      ", " +
      stringResult1 +
      ": " +
      tmp6(tmp3[15]).getListSummaryLabel(
        arr2.map((item) => _undefined(stateFromStores[16]).getName(item)),
        arr2.length,
      );
    const tmp6Result = tmp6(tmp3[15]);
  }
  let obj = require("conjureUnread");
  items = [AccessibilityStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const tmp6Result7 = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  items1 = [paused, sharedValue, stateFromStores, null != tmp4];
  const effect = noop.useEffect(() => {
    if (c1) {
      if (!c0) {
        if (!stateFromStores) {
          const obj = _mod1662;
          const obj2 = _mod1662;
          const obj4 = { duration: 900, easing: null };
          const Easing = _mod1662.Easing;
          obj4.easing = Easing.inOut(_mod1662.Easing.ease);
          const withTimingResult = timing_timing.withTiming(1, obj4);
          const obj6 = { duration: 900, easing: null };
          const Easing2 = _mod1662.Easing;
          obj6.easing = Easing2.inOut(_mod1662.Easing.ease);
          const result = sharedValue.set(
            obj.withRepeat(obj2.withSequence(withTimingResult, timing_timing.withTiming(0.25, obj6)), -1, false),
          );
          const fn = () => c0(stateFromStores[5]).cancelAnimation(sharedValue);
        }
        return fn;
      }
    }
    _mod1662.cancelAnimation(sharedValue);
    let num4 = 0;
    if (c1) {
      num4 = 0;
      if (stateFromStores) {
        num4 = 0.5;
      }
    }
    const result1 = sharedValue.set(num4);
  }, items1);
  const tmp6Result8 = require("../../../../../_runtime/metro/01662__.js");
  const items2 = [closure_16, null != tmp4, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp19, tmp20, tmp21] = items2;
  class ConjureEditorFooterTsx1 {
    constructor() {
      num = 0;
      tmp = closure_0;
      if (closure_0) {
        tmp2 = closure_1;
        num2 = 0.65;
        num3 = 0.35;
        num = 0.35 + 0.65 * closure_1.get();
      }
      obj = { opacity: num, transform: null };
      num4 = 1;
      if (tmp) {
        tmp3 = closure_1;
        num5 = 0.08;
        num6 = 0.98;
        num4 = 0.98 + 0.08 * closure_1.get();
      }
      items = [];
      items[0] = { scale: num4 };
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp20, tmp21];
  ConjureEditorFooterTsx1.__closure = items3;
  ConjureEditorFooterTsx1.__workletHash = 5737557315508;
  ConjureEditorFooterTsx1.__initData = tmp19;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureEditorFooterTsx1);
  const tmp6Result9 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp6Result10 = require("../../../../../_runtime/metro/01662__.js");
  const buttonPressAnimationProps = require("ButtonHooks").useButtonPressAnimationProps(sharedValue1);
  const tmp6Result11 = require("ButtonHooks");
  const tmp25 = _objectWithoutProperties(buttonPressAnimationProps, sharedValue);
  let obj2 = { style: tmp.footer, children: null };
  const buttonPillStyles = require("ButtonHooks").useButtonPillStyles("secondary", sharedValue1);
  let obj3 = { IconComponent: null, onPress: null, accessibilityLabel: null };
  const tmp6Result12 = require("ButtonHooks");
  obj3.IconComponent = require("MoreHorizontalIcon").MoreHorizontalIcon;
  obj3.onPress = onOpenMenu;
  const intl4 = tmp6(tmp3[13]).intl;
  obj3.accessibilityLabel = intl4.string(require("util").t["UKOtz+"]);
  const items4 = [
    closure_8(require("ConjureEditorIconButton"), obj3),
    surfaceActions.map((IconComponent) =>
      closure_1_8(
        _undefined2(stateFromStores[8]),
        {
          IconComponent: IconComponent.IconComponent,
          onPress: IconComponent.onPress,
          accessibilityLabel: IconComponent.accessibilityLabel,
          active: IconComponent.active,
          disabled: IconComponent.disabled,
        },
        IconComponent.key,
      ),
    ),
  ];
  let obj4 = { style: null, children: null };
  const items5 = [tmp.prompt, buttonPillStyles, buttonPressAnimationProps.style];
  obj4.style = items5;
  let tmp29Result = null;
  if (null != tmp4) {
    let obj5 = { colors: items, start, end, style: tmp.workingTint };
    tmp29Result = closure_8(tmp2(tmp3[21]), obj5);
  }
  const items6 = [tmp29Result];
  let obj6 = {};
  const merged = Object.assign(tmp25);
  obj6.style = tmp.promptPress;
  obj6.onPress = onOpenChat;
  obj6.accessibilityRole = "button";
  obj6.accessibilityLabel = combined1;
  if (null != tmp4) {
    let obj7 = { style: tmp.statusLine, children: null };
    if (paused) {
      const obj8 = { variant: "body-md/normal", color: "text-strong", lineClamp: 1, children: tmp4 };
      let tmp29Result6 = closure_8(tmp6(tmp3[22]).Text, obj8);
    } else {
      const obj9 = { text: tmp4, variant: "body-md/normal", color: "text-strong" };
      tmp29Result6 = closure_8(tmp6(tmp3[23]).AIShimmer, obj9);
    }
    obj7.children = tmp29Result6;
    closure_8(closure_6, obj7);
  } else {
    const obj10 = {
      variant: "body-md/normal",
      color: "text-muted",
      lineClamp: 1,
      style: tmp.promptText,
      children: stringResult,
    };
    const items7 = [closure_8(tmp6(tmp3[22]).Text, obj10), ,];
    let tmp29Result8 = null;
    if (arr2.length > 0) {
      const obj11 = {
        importantForAccessibility: "no-hide-descendants",
        accessibilityElementsHidden: true,
        children: null,
      };
      const obj12 = { projectId, guildId: surfaceActions.guildId, maxAvatars: 2, animate: !paused };
      obj11.children = closure_8(tmp2(tmp3[24]), obj12);
      tmp29Result8 = closure_8(closure_6, obj11);
    }
    items7[1] = tmp29Result8;
    const obj13 = {
      style: tmp.avatarWrap,
      importantForAccessibility: "no-hide-descendants",
      accessibilityElementsHidden: true,
      children: null,
    };
    let tmp29Result9 = null;
    if (tmp5) {
      const obj14 = { style: null, children: null };
      const items8 = [tmp.avatarHalo, animatedStyle];
      obj14.style = items8;
      const obj15 = { colors: items1, start, end, style: tmp.avatarHalo };
      obj14.children = closure_8(tmp2(tmp3[21]), obj15);
      tmp29Result9 = closure_8(tmp2(tmp3[5]).View, obj14);
    }
    const items9 = [tmp29Result9, ,];
    const obj16 = { style: tmp.avatarInner, children: closure_8(tmp6(tmp3[25]).ConjureAvatar, { size: 28 }) };
    items9[1] = closure_8(closure_6, obj16);
    let tmp29Result10 = null;
    if (tmp7) {
      const obj17 = {
        style: tmp.unreadBadge,
        children: closure_8(tmp6(tmp3[26]).IndicatorDot, { variant: "primary", size: "sm" }),
      };
      tmp29Result10 = closure_8(closure_6, obj17);
    }
    items9[2] = tmp29Result10;
    obj13.children = items9;
    items7[2] = closure_9(closure_6, obj13);
    obj6.children = items7;
    items6[1] = closure_9(closure_10, obj6);
    obj4.children = items6;
    items4[2] = closure_9(tmp2(tmp3[5]).View, obj4);
    obj2.children = items4;
    return closure_9(closure_6, obj2);
  }
  const tmp2Result = require("ConjureEditorIconButton");
}
