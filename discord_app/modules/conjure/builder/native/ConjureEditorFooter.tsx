// discord_app/modules/conjure/builder/native/ConjureEditorFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4462 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05882_LinearGradient.js";
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton.tsx";
import useConjureActivityLineDefault from "../../home/useConjureActivityLine.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import 01661__ from "../../../../../_runtime/metro/01661__.js";

const require = fn;
let closure_3 = ["style"];
get_ActivityIndicator = fn(17);
({ View: closure_6, Pressable } = get_ActivityIndicator);
const interruptTurn = fn(7964).interruptTurn;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let closure_10 = module_1661.createAnimatedComponent(Pressable);
const createStyles = fn(5327);
let obj = { footer: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4 }, prompt: null, workingTint: null, promptPress: null, promptText: null, statusLine: null, dotSlot: null };
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4 };
obj.prompt = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minHeight: fn(19513).CONJURE_EDITOR_BUTTON_SIZES.lg.size, paddingRight: nativeDefault.space.PX_6, borderWidth: fn(5874).BUTTON_BORDER_WIDTH, borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS, overflow: "hidden" };
const rect = { position: "absolute", top: -fn(5874).BUTTON_BORDER_WIDTH, bottom: -fn(5874).BUTTON_BORDER_WIDTH, left: -fn(5874).BUTTON_BORDER_WIDTH, right: -fn(5874).BUTTON_BORDER_WIDTH, opacity: 0.16 };
obj.workingTint = rect;
let obj4 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minHeight: fn(19513).CONJURE_EDITOR_BUTTON_SIZES.lg.size, paddingRight: nativeDefault.space.PX_6, borderWidth: fn(5874).BUTTON_BORDER_WIDTH, borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS, overflow: "hidden" };
obj.promptPress = { flex: 1, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingLeft: nativeDefault.space.PX_12 };
obj.promptText = { flex: 1 };
obj.statusLine = { flex: 1, overflow: "hidden" };
let obj5 = { flex: 1, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingLeft: nativeDefault.space.PX_12 };
obj.dotSlot = { width: fn(19513).CONJURE_EDITOR_BUTTON_SIZES.sm.size, alignItems: "center", justifyContent: "center" };
let closure_11 = createStyles.createStyles(obj);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(projectId) {
  projectId = projectId.projectId;
  ({ onOpenMenu, onOpenChat } = projectId);
  const tmp = closure_11();
  const tmp4 = useConjureActivityLineDefault(projectId);
  const tmp7 = null != projectId(7918).useConjureProjectBadge(projectId) && null == tmp4;
  items = [projectId];
  const callback = noop.useCallback(() => interruptTurn(projectId), items);
  const intl = tmp6(1114).intl;
  const stringResult = intl.string(_modDef4462.vq1Qlq);
  const obj = projectId(7918);
  const sharedValue = projectId(1661).useSharedValue(0);
  const tmp6Result = projectId(1661);
  const buttonPressAnimationProps = projectId(5875).useButtonPressAnimationProps(sharedValue);
  const tmp6Result3 = projectId(5875);
  const tmp12 = _objectWithoutProperties(buttonPressAnimationProps, closure_3);
  const obj2 = { style: tmp.footer, children: null };
  const buttonPillStyles = projectId(5875).useButtonPillStyles("secondary", sharedValue);
  const obj3 = { IconComponent: null, size: "lg", onPress: null, accessibilityLabel: null };
  const tmp6Result4 = projectId(5875);
  obj3.IconComponent = projectId(8015).MoreHorizontalIcon;
  obj3.onPress = onOpenMenu;
  const intl2 = tmp6(1114).intl;
  obj3.accessibilityLabel = intl2.string(projectId(1114).t["UKOtz+"]);
  const items1 = [closure_8(ConjureEditorIconButtonDefault, obj3), ];
  const obj4 = { style: null, children: null };
  const items2 = [tmp.prompt, buttonPillStyles, buttonPressAnimationProps.style];
  obj4.style = items2;
  let tmp16Result = null;
  if (null != tmp4) {
    const obj5 = { colors: null, start: null, end: null, style: null };
    const items3 = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
    obj5.colors = items3;
    obj5.start = { x: 0, y: 0.5 };
    obj5.end = { x: 1, y: 0.5 };
    obj5.style = tmp.workingTint;
    tmp16Result = closure_8(LinearGradientDefault, obj5);
    const tmp2Result3 = LinearGradientDefault;
  }
  const items4 = [tmp16Result, , ];
  const obj6 = {};
  const merged = Object.assign(tmp12);
  obj6.style = tmp.promptPress;
  obj6.onPress = onOpenChat;
  obj6.accessibilityRole = "button";
  let tmp22 = tmp4;
  if (null == tmp4) {
    let combined = stringResult;
    if (tmp7) {
      const intl3 = tmp6(1114).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl3.string(_modDef4462["N+3Pzk"]);
    }
    tmp22 = combined;
  }
  obj6.accessibilityLabel = tmp22;
  const tmp2Result = ConjureEditorIconButtonDefault;
  const items5 = [closure_8(projectId(11002).MagicWandIcon, { size: "refresh_sm", color: nativeDefault.colors.ICON_MUTED }), , ];
  if (null != tmp4) {
    const obj8 = { style: tmp.statusLine, children: null };
    const obj9 = { text: tmp4, variant: "body-md/normal", color: "text-muted" };
    obj8.children = closure_8(tmp6(15742).AIShimmer, obj9);
    let tmp16Result4 = closure_8(closure_6, obj8);
  } else {
    const obj10 = { variant: "body-md/normal", color: "text-muted", lineClamp: 1, style: tmp.promptText, children: stringResult };
    tmp16Result4 = closure_8(tmp6(5855).Text, obj10);
  }
  items5[1] = tmp16Result4;
  let tmp16Result5 = null;
  if (tmp7) {
    const obj11 = { style: tmp.dotSlot, children: closure_8(tmp6(8926).IndicatorDot, { variant: "primary", size: "lg" }) };
    tmp16Result5 = closure_8(closure_6, obj11);
  }
  items5[2] = tmp16Result5;
  obj6.children = items5;
  items4[1] = closure_9(closure_10, obj6);
  let tmp16Result6 = null;
  if (null != tmp4) {
    const obj12 = { IconComponent: tmp6(19518).StopIcon, size: "sm", muted: true, onPress: callback, accessibilityLabel: null };
    const intl4 = tmp6(1114).intl;
    obj12.accessibilityLabel = intl4.string(_modDef4462.wiguT0);
    tmp16Result6 = closure_8(ConjureEditorIconButtonDefault, obj12);
    const tmp2Result4 = ConjureEditorIconButtonDefault;
  }
  items4[2] = tmp16Result6;
  obj4.children = items4;
  items1[1] = closure_9(module_1661.View, obj4);
  obj2.children = items1;
  return closure_9(closure_6, obj2);
};