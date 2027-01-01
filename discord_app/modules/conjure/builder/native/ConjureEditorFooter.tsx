// discord_app/modules/conjure/builder/native/ConjureEditorFooter.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useConjureActivityLineDefault from "../../home/useConjureActivityLine.tsx";
import ExperimentalDirectSelectIcon from "../../../../design/components/Icon/native/redesign/generated/ExperimentalDirectSelectIcon.tsx";
import ConjureEditorIconButtonDefault from "ConjureEditorIconButton.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import 01662__ from "../../../../../_runtime/metro/01662__.js";

require = fn;
let closure_3 = ["style"];
get_ActivityIndicator = fn(17);
const Pressable = get_ActivityIndicator.Pressable;
const View = get_ActivityIndicator.View;
const jsxProd = fn(21);
({ jsx: closure_8, Fragment: closure_9, jsxs: closure_10 } = jsxProd);
let closure_11 = module_1662.createAnimatedComponent(Pressable);
const PX_32 = nativeDefault.space.PX_32;
const rect = { top: fn(5945).BUTTON_BORDER_WIDTH, bottom: fn(5945).BUTTON_BORDER_WIDTH, right: fn(5945).BUTTON_BORDER_WIDTH, left: 0 };
let items = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
const createStyles = fn(5398);
let obj = { footer: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 }, prompt: null, workingTint: null, promptPress: null, promptPressWithAnnotate: null, promptText: null, statusLine: null, annotateButton: null, annotateInner: null, annotateInnerActive: null, annotateInnerPressed: null, annotateInnerDisabled: null };
let obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 };
obj.prompt = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", minHeight: fn(19698).CONJURE_EDITOR_BUTTON_SIZES.lg, borderWidth: fn(5945).BUTTON_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, overflow: "hidden" };
const rect1 = { position: "absolute", top: -fn(5945).BUTTON_BORDER_WIDTH, bottom: -fn(5945).BUTTON_BORDER_WIDTH, left: -fn(5945).BUTTON_BORDER_WIDTH, right: -fn(5945).BUTTON_BORDER_WIDTH, opacity: 0.16 };
obj.workingTint = rect1;
let obj4 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", minHeight: fn(19698).CONJURE_EDITOR_BUTTON_SIZES.lg, borderWidth: fn(5945).BUTTON_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, overflow: "hidden" };
obj.promptPress = { flex: 1, minWidth: 0, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_12 };
let obj5 = { flex: 1, minWidth: 0, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_12 };
obj.promptPressWithAnnotate = { paddingRight: nativeDefault.space.PX_4 };
obj.promptText = { flex: 1 };
obj.statusLine = { flex: 1, minWidth: 0, overflow: "hidden" };
let obj6 = { paddingRight: nativeDefault.space.PX_4 };
obj.annotateButton = { width: fn(5945).MINIMUM_HIT_AREA, minHeight: fn(19698).CONJURE_EDITOR_BUTTON_SIZES.lg - 2 * fn(5945).BUTTON_BORDER_WIDTH, alignSelf: "stretch", alignItems: "center", justifyContent: "center", flexShrink: 0 };
let size = { width: PX_32, height: PX_32, borderRadius: nativeDefault.radii.sm, alignItems: "center", justifyContent: "center" };
obj.annotateInner = size;
let obj7 = { width: fn(5945).MINIMUM_HIT_AREA, minHeight: fn(19698).CONJURE_EDITOR_BUTTON_SIZES.lg - 2 * fn(5945).BUTTON_BORDER_WIDTH, alignSelf: "stretch", alignItems: "center", justifyContent: "center", flexShrink: 0 };
obj.annotateInnerActive = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj.annotateInnerPressed = { opacity: 0.7 };
obj.annotateInnerDisabled = { opacity: 0.4 };
let closure_16 = createStyles.createStyles(obj);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(annotateAction) {
  ({ projectId, paused } = annotateAction);
  if (paused === undefined) {
    paused = false;
  }
  annotateAction = annotateAction.annotateAction;
  if (annotateAction === undefined) {
    annotateAction = null;
  }
  let publishAction = annotateAction.publishAction;
  if (publishAction === undefined) {
    publishAction = null;
  }
  ({ onOpenMenu, onOpenChat } = annotateAction);
  const tmp3 = closure_16();
  importDefault = tmp3;
  const token = annotateAction(5917).useToken(nativeDefault.colors.TEXT_BRAND);
  const tmp8 = useConjureActivityLineDefault(projectId);
  dependencyMap = tmp8;
  let obj = annotateAction(5917);
  const tmp4Result = annotateAction(7998);
  const intl = tmp4(1114).intl;
  const stringResult = intl.string(_modDef4499.vq1Qlq);
  let tmp13 = tmp8;
  if (null == tmp8) {
    let combined = stringResult;
    if (tmp11) {
      const intl2 = tmp4(1114).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl2.string(tmp6(4499)["N+3Pzk"]);
    }
    tmp13 = combined;
  }
  items = [tmp8];
  const callback = noop.useCallback(() => React5(Text_Text.Text, { variant: "body-sm/normal", color: "text-strong", lineClamp: 1, ellipsizeMode: "tail", children }), items);
  tmp11 = null != annotateAction(7998).useConjureProjectBadge(projectId) && null == tmp8;
  const sharedValue = annotateAction(1662).useSharedValue(0);
  const tmp4Result3 = annotateAction(1662);
  const buttonPressAnimationProps = annotateAction(5946).useButtonPressAnimationProps(sharedValue);
  const tmp4Result4 = annotateAction(5946);
  const obj2 = { style: tmp3.footer, children: null };
  const obj3 = { IconComponent: null, onPress: null, accessibilityLabel: null };
  const tmp19 = _objectWithoutProperties(buttonPressAnimationProps, closure_3);
  obj3.IconComponent = annotateAction(8088).MoreHorizontalIcon;
  obj3.onPress = onOpenMenu;
  const intl3 = tmp4(1114).intl;
  obj3.accessibilityLabel = intl3.string(annotateAction(1114).t["UKOtz+"]);
  const items1 = [closure_8(ConjureEditorIconButtonDefault, obj3), , ];
  const obj4 = { style: null, children: null };
  const items2 = [tmp3.prompt, buttonPressAnimationProps.style];
  obj4.style = items2;
  let tmp22Result = null;
  if (null != tmp8) {
    const obj5 = { colors: items, start, end, style: tmp3.workingTint, pointerEvents: "none" };
    tmp22Result = closure_8(tmp6(5953), obj5);
  }
  const items3 = [tmp22Result, , ];
  const obj6 = {};
  const merged = Object.assign(tmp19);
  const items4 = [tmp3.promptPress, ];
  let promptPressWithAnnotate = tmp10;
  if (null != annotateAction && null == tmp8) {
    promptPressWithAnnotate = tmp3.promptPressWithAnnotate;
  }
  items4[1] = promptPressWithAnnotate;
  obj6.style = items4;
  obj6.onPress = onOpenChat;
  obj6.accessibilityRole = "button";
  obj6.accessibilityLabel = tmp13;
  if (null != tmp8) {
    const obj7 = { children: null };
    const obj8 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: null };
    const obj9 = { size: 20, paused };
    obj8.children = closure_8(tmp6(15213), obj9);
    const items5 = [closure_8(View, obj8), ];
    const obj10 = { style: tmp3.statusLine, children: null };
    const obj11 = { renderFace: callback, live: !paused, tint: token };
    obj10.children = closure_8(tmp6(11378), obj11);
    items5[1] = closure_8(View, obj10);
    obj7.children = items5;
    let tmp22Result2 = closure_10(closure_9, obj7);
  } else {
    const obj12 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp3.promptText, children: stringResult };
    tmp22Result2 = closure_8(tmp4(5926).Text, obj12);
  }
  obj6.children = tmp22Result2;
  items3[1] = closure_8(closure_11, obj6);
  let tmp22Result3 = null;
  if (null != annotateAction && null == tmp8) {
    const obj13 = { style: tmp3.annotateButton, hitSlop: rect, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null };
    ({ onPress: obj16.onPress, disabled: obj16.disabled, accessibilityLabel: obj16.accessibilityLabel } = annotateAction);
    ({ active: obj17.selected, disabled: obj17.disabled } = annotateAction);
    obj13.accessibilityState = { selected: null, disabled: null };
    obj13.children = function children(pressed) {
      let annotateInnerPressed = pressed.pressed;
      items = [annotateInner.annotateInner, , , ];
      let annotateInnerActive = annotateAction.active;
      if (annotateInnerActive) {
        annotateInnerActive = annotateInner.annotateInnerActive;
      }
      items[1] = annotateInnerActive;
      if (annotateInnerPressed) {
        annotateInnerPressed = annotateInner.annotateInnerPressed;
      }
      items[2] = annotateInnerPressed;
      const obj = { style: items, children: null };
      items[3] = annotateAction.disabled && annotateInner.annotateInnerDisabled;
      colors = nativeDefault.colors;
      obj.children = React5(ExperimentalDirectSelectIcon.ExperimentalDirectSelectIcon, { size: "refresh_sm", color: annotateAction.active ? colors.ICON_OVERLAY_LIGHT : colors.INTERACTIVE_ICON_DEFAULT });
      return React5(View, obj);
    };
    tmp22Result3 = closure_8(Pressable, obj13);
    const obj14 = { selected: null, disabled: null };
  }
  items3[2] = tmp22Result3;
  obj4.children = items3;
  items1[1] = closure_10(module_1662.View, obj4);
  items1[2] = publishAction;
  obj2.children = items1;
  return closure_10(View, obj2);
};