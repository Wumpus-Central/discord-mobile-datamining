// discord_app/modules/conjure/builder/native/ConjureEditorFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import useConjureOtherActiveUsersDefault from "../../collaborators/useConjureOtherActiveUsers.tsx";
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton.tsx";
import useConjureActivityLineDefault from "../../home/useConjureActivityLine.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;
const module_1662 = _mod1662;

require = fn;
let closure_3 = ["style"];
get_ActivityIndicator = fn(17);
({ View: closure_6, Pressable } = get_ActivityIndicator);
const interruptTurn = fn(8040).interruptTurn;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
let closure_11 = module_1662.createAnimatedComponent(Pressable);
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
  gap: nativeDefault.space.PX_6,
  minHeight: fn(19619).CONJURE_EDITOR_BUTTON_SIZES.lg.size,
  paddingRight: nativeDefault.space.PX_6,
  borderWidth: fn(5944).BUTTON_BORDER_WIDTH,
  borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS,
  overflow: "hidden",
};
const rect = {
  position: "absolute",
  top: -fn(5944).BUTTON_BORDER_WIDTH,
  bottom: -fn(5944).BUTTON_BORDER_WIDTH,
  left: -fn(5944).BUTTON_BORDER_WIDTH,
  right: -fn(5944).BUTTON_BORDER_WIDTH,
  opacity: 0.18,
};
obj.workingTint = rect;
let obj4 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  minHeight: fn(19619).CONJURE_EDITOR_BUTTON_SIZES.lg.size,
  paddingRight: nativeDefault.space.PX_6,
  borderWidth: fn(5944).BUTTON_BORDER_WIDTH,
  borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS,
  overflow: "hidden",
};
obj.promptPress = {
  flex: 1,
  alignSelf: "stretch",
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_10,
  paddingLeft: nativeDefault.space.PX_16,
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
let closure_16 = createStyles.createStyles(obj);
let closure_17 = {
  code: "(function ConjureEditorFooterTsx1(){let[working,pulse]=this.__closure;return{opacity:working?0.35+pulse.get()*0.65:0,transform:[{scale:working?0.98+pulse.get()*0.08:1}]};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(projectId) {
  projectId = projectId.projectId;
  _require = projectId;
  let flag = projectId.paused;
  if (flag === undefined) {
    flag = false;
  }
  importDefault = flag;
  let stateFromStores;
  let sharedValue;
  ({ onOpenMenu, onOpenChat } = projectId);
  const tmp = closure_16();
  const tmp4 = useConjureActivityLineDefault(projectId);
  dependencyMap = tmp5;
  const tmp7 = null != require("conjureUnread").useConjureProjectBadge(projectId) && null == tmp4;
  const arr = useConjureOtherActiveUsersDefault(projectId);
  items = [projectId];
  const callback = noop.useCallback(() => interruptTurn(c0), items);
  const intl = tmp6(1114).intl;
  const stringResult = intl.string(_modDef4499.vq1Qlq);
  let tmp10 = tmp4;
  if (null == tmp4) {
    let combined = stringResult;
    if (tmp7) {
      const intl2 = tmp6(1114).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl2.string(tmp2(4499)["N+3Pzk"]);
    }
    tmp10 = combined;
  }
  let combined1 = tmp10;
  if (arr.length > 0) {
    const intl3 = tmp6(1114).intl;
    const stringResult1 = intl3.string(tmp2(4499).pQZqMA);
    const _HermesInternal2 = HermesInternal;
    combined1 =
      "" +
      tmp10 +
      ", " +
      stringResult1 +
      ": " +
      tmp6(14073).getListSummaryLabel(
        arr.map((item) => _undefined(closure_2[17]).getName(item)),
        arr.length,
      );
    const tmp6Result = tmp6(14073);
  }
  let obj = require("conjureUnread");
  items1 = [AccessibilityStore];
  stateFromStores = require("initialize").useStateFromStores(items1, () => useReducedMotion.useReducedMotion);
  const tmp6Result7 = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const items2 = [flag, sharedValue, stateFromStores, null != tmp4];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      if (!c1) {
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
          const fn = () => c0(closure_2[6]).cancelAnimation(sharedValue);
        }
        return fn;
      }
    }
    _mod1662.cancelAnimation(sharedValue);
    let num4 = 0;
    if (closure_2) {
      num4 = 0;
      if (stateFromStores) {
        num4 = 0.5;
      }
    }
    const result1 = sharedValue.set(num4);
  }, items2);
  const tmp6Result8 = require("../../../../../_runtime/metro/01662__.js");
  const items3 = [closure_17, null != tmp4, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items3;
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
  const items4 = [tmp21, tmp22];
  ConjureEditorFooterTsx1.__closure = items4;
  ConjureEditorFooterTsx1.__workletHash = 5737557315508;
  ConjureEditorFooterTsx1.__initData = tmp20;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureEditorFooterTsx1);
  const tmp6Result9 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp6Result10 = require("../../../../../_runtime/metro/01662__.js");
  const buttonPressAnimationProps = require("ButtonHooks").useButtonPressAnimationProps(sharedValue1);
  const tmp6Result11 = require("ButtonHooks");
  const tmp26 = sharedValue(buttonPressAnimationProps, stateFromStores);
  let obj3 = { style: tmp.footer, children: null };
  const buttonPillStyles = require("ButtonHooks").useButtonPillStyles("secondary", sharedValue1);
  let obj4 = { IconComponent: null, size: "lg", onPress: null, accessibilityLabel: null };
  const tmp6Result12 = require("ButtonHooks");
  obj4.IconComponent = require("MoreHorizontalIcon").MoreHorizontalIcon;
  obj4.onPress = onOpenMenu;
  const intl4 = tmp6(1114).intl;
  obj4.accessibilityLabel = intl4.string(require("util").t["UKOtz+"]);
  const items5 = [closure_9(ConjureEditorIconButtonDefault, obj4)];
  let obj5 = { style: null, children: null };
  const items6 = [tmp.prompt, buttonPillStyles, buttonPressAnimationProps.style];
  obj5.style = items6;
  let tmp30Result = null;
  if (null != tmp4) {
    let obj6 = { colors: items, start, end, style: tmp.workingTint };
    tmp30Result = closure_9(tmp2(5952), obj6);
  }
  const items7 = [tmp30Result, ,];
  let obj7 = {};
  const merged = Object.assign(tmp26);
  obj7.style = tmp.promptPress;
  obj7.onPress = onOpenChat;
  obj7.accessibilityRole = "button";
  obj7.accessibilityLabel = combined1;
  if (null != tmp4) {
    const obj8 = { style: tmp.statusLine, children: null };
    if (flag) {
      const obj9 = { variant: "body-md/normal", color: "text-strong", lineClamp: 1, children: tmp4 };
      let tmp30Result7 = closure_9(tmp6(5925).Text, obj9);
    } else {
      const obj10 = { text: tmp4, variant: "body-md/normal", color: "text-strong" };
      tmp30Result7 = closure_9(tmp6(15948).AIShimmer, obj10);
    }
    obj8.children = tmp30Result7;
    closure_9(closure_6, obj8);
  } else {
    const obj11 = {
      variant: "body-md/normal",
      color: "text-muted",
      lineClamp: 1,
      style: tmp.promptText,
      children: stringResult,
    };
    const items8 = [closure_9(tmp6(5925).Text, obj11), ,];
    let tmp30Result9 = null;
    if (arr.length > 0) {
      const obj12 = {
        importantForAccessibility: "no-hide-descendants",
        accessibilityElementsHidden: true,
        children: null,
      };
      const obj13 = { projectId, guildId: projectId.guildId, maxAvatars: 2, animate: !flag };
      obj12.children = closure_9(tmp2(19527), obj13);
      tmp30Result9 = closure_9(closure_6, obj12);
    }
    items8[1] = tmp30Result9;
    const obj14 = {
      style: tmp.avatarWrap,
      importantForAccessibility: "no-hide-descendants",
      accessibilityElementsHidden: true,
      children: null,
    };
    let tmp30Result10 = null;
    if (tmp5) {
      const obj15 = { style: null, children: null };
      const items9 = [tmp.avatarHalo, animatedStyle];
      obj15.style = items9;
      const obj16 = { colors: items1, start, end, style: tmp.avatarHalo };
      obj15.children = closure_9(tmp2(5952), obj16);
      tmp30Result10 = closure_9(tmp2(1662).View, obj15);
    }
    const items10 = [tmp30Result10, ,];
    const obj17 = { style: tmp.avatarInner, children: closure_9(tmp6(19623).ConjureAvatar, { size: 28 }) };
    items10[1] = closure_9(closure_6, obj17);
    let tmp30Result11 = null;
    if (tmp7) {
      const obj18 = {
        style: tmp.unreadBadge,
        children: closure_9(tmp6(9017).IndicatorDot, { variant: "primary", size: "sm" }),
      };
      tmp30Result11 = closure_9(closure_6, obj18);
    }
    items10[2] = tmp30Result11;
    obj14.children = items10;
    items8[2] = closure_10(closure_6, obj14);
    obj7.children = items8;
    items7[1] = closure_10(closure_11, obj7);
    let tmp30Result12 = null;
    if (tmp5) {
      const obj19 = {
        IconComponent: tmp6(15141).StopIcon,
        size: "sm",
        muted: true,
        onPress: callback,
        accessibilityLabel: null,
      };
      const intl5 = tmp6(1114).intl;
      obj19.accessibilityLabel = intl5.string(tmp2(4499).wiguT0);
      tmp30Result12 = closure_9(tmp2(19619), obj19);
      const tmp2Result2 = tmp2(19619);
    }
    items7[2] = tmp30Result12;
    obj5.children = items7;
    items5[1] = closure_10(tmp2(1662).View, obj5);
    obj3.children = items5;
    return closure_10(closure_6, obj3);
  }
  const tmp2Result = ConjureEditorIconButtonDefault;
}
