// discord_app/modules/interaction_components/native/actions/ColorPickerActionComponent.tsx
import _modDef38 from "../../../../../_runtime/metro/00038__.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1659 from "../../../../../_runtime/metro/01659__.js";
import KeyboardManagerUtils from "../../../../utils/native/KeyboardManagerUtils.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import showCustomColorPickerActionSheetDefault from "../../../color_picker/native/showCustomColorPickerActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const PX_24 = nativeDefault.space.PX_24;
let obj = { duration: 150, easing: null };
const Easing = fn(1659).Easing;
obj.easing = Easing.inOut(fn(1659).Easing.ease);
let obj2 = { duration: 250, easing: null };
const Easing2 = fn(1659).Easing;
obj2.easing = Easing2.inOut(fn(1659).Easing.ease);
const createStyles = fn(5204);
let obj3 = {
  field: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: nativeDefault.space.PX_40,
    paddingEnd: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.sm,
    borderWidth: 1,
    borderColor: nativeDefault.colors.INPUT_BORDER_DEFAULT,
    backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT,
  },
  fieldError: null,
  swatch: null,
  emptySwatch: null,
  emptySwatchSlash: null,
  trigger: null,
  value: null,
};
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_40,
  paddingEnd: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.INPUT_BORDER_DEFAULT,
  backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT,
};
obj3.fieldError = { borderColor: nativeDefault.colors.INPUT_BORDER_ERROR_DEFAULT };
let size = {
  width: PX_24,
  height: PX_24,
  borderRadius: nativeDefault.radii.xs,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj3.swatch = size;
let obj6 = { borderColor: nativeDefault.colors.INPUT_BORDER_ERROR_DEFAULT };
obj3.emptySwatch = {
  borderWidth: 1.5,
  borderColor: nativeDefault.colors.ICON_MUTED,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};
const size1 = {
  width: 1.5,
  height: PX_24 * Math.SQRT2,
  backgroundColor: nativeDefault.colors.ICON_MUTED,
  transform: null,
};
let items = [{ rotate: "45deg" }];
size1.transform = items;
obj3.emptySwatchSlash = size1;
let obj7 = {
  borderWidth: 1.5,
  borderColor: nativeDefault.colors.ICON_MUTED,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};
obj3.trigger = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_10,
  alignSelf: "stretch",
  paddingStart: nativeDefault.space.PX_8,
};
obj3.value = { flex: 1 };
let closure_9 = createStyles.createStyles(obj3);
let closure_10 = {
  code: "(function ColorPickerActionComponentTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})",
};
let obj8 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_10,
  alignSelf: "stretch",
  paddingStart: nativeDefault.space.PX_8,
};
size = fn(2);
let result = size.fileFinishedImporting("modules/interaction_components/native/actions/ColorPickerActionComponent.tsx");

export default noop.memo(function ColorPickerActionComponent(type) {
  type = type.type;
  _require = type;
  const iter = closure_9();
  const componentStateContext = require("ComponentStateContext").useComponentStateContext();
  _modDef38(
    null != componentStateContext,
    "ColorPickerActionComponent must be rendered inside a ComponentStateContext",
  );
  let tmp5;
  if (null != type.default) {
    obj2 = { type, value: _default };
    tmp5 = obj2;
  }
  const componentState = componentStateContext.useComponentState(type, tmp5);
  ({ state, executeStateUpdate: importDefault } = componentState);
  obj = require("ComponentStateContext");
  const tmpResult = require("ComponentStateContext");
  const parents = componentStateContext.getParents(type);
  let first;
  if (parents != null) {
    first = parents[0];
  }
  let type1;
  if (first != null) {
    type1 = first.type;
  }
  let label;
  if (type1 === require("Server").ComponentType.LABEL) {
    label = first;
  }
  let type2;
  if (state != null) {
    type2 = state.type;
  }
  value = null;
  if (type2 === type) {
    value = state.value;
  }
  dependencyMap = value;
  let formatted = null;
  if (null != value) {
    const tmpResult4 = tmp(1089);
    formatted = tmp(1089).int2hex(value).toUpperCase();
    const str = tmp(1089).int2hex(value);
  }
  let stringResult = formatted;
  if (formatted == null) {
    const intl = tmp(1113).intl;
    stringResult = intl.string(tmp(1113).t["c+eVbX"]);
  }
  const tmp7 = null != require("ComponentStateContext").useComponentError(type);
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(1);
  const tmpResult5 = require("../../../../../_runtime/metro/01659__.js");
  items = [closure_10, sharedValue];
  _require = undefined;
  [tmp17, tmp18] = items;
  class ColorPickerActionComponentTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items1 = [tmp18];
  ColorPickerActionComponentTsx1.__closure = items1;
  ColorPickerActionComponentTsx1.__workletHash = 12602369515886;
  ColorPickerActionComponentTsx1.__initData = tmp17;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    ColorPickerActionComponentTsx1,
  );
  const items2 = [iter.field, ,];
  let fieldError = null;
  if (tmp7) {
    fieldError = iter.fieldError;
  }
  const obj3 = { style: items2, children: null };
  items2[1] = fieldError;
  items2[2] = animatedStyle;
  let formatToPlainStringResult;
  if (null != label) {
    const intl2 = tmp(1113).intl;
    const obj4 = { label: label.label, value: stringResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t.IprHdI, obj4);
  }
  function handlePressIn() {
    obj = timing_timing;
    const result = sharedValue.set(obj.withTiming(0.2, obj));
  }
  function handlePressOut() {
    const result = sharedValue.set(timing_timing.withTiming(1, obj2));
  }
  function handlePress() {
    const result = KeyboardManagerUtils.dismissGlobalKeyboard();
    let num = value;
    if (value == null) {
      num = 0;
    }
    showCustomColorPickerActionSheetDefault({
      color: num,
      actionButtonVariant: "primary",
      onSelect(value) {
        return closure_1_1({ type, value });
      },
      onDismiss() {},
    });
  }
  const obj5 = {
    accessibilityRole: "button",
    accessibilityLabel: formatToPlainStringResult,
    style: iter.trigger,
    onPress: handlePress,
    onPressIn: handlePressIn,
    onPressOut: handlePressOut,
    children: null,
  };
  const items3 = [iter.swatch];
  if (null != formatted) {
    const obj6 = { backgroundColor: formatted };
    let emptySwatch = obj6;
  } else {
    emptySwatch = iter.emptySwatch;
  }
  const obj7 = {
    importantForAccessibility: "no-hide-descendants",
    accessibilityElementsHidden: true,
    style: items3,
    children: null,
  };
  items3[1] = emptySwatch;
  let tmp24Result = null;
  if (null == formatted) {
    const obj8 = { style: iter.emptySwatchSlash };
    tmp24Result = closure_5(closure_4, obj8);
  }
  obj7.children = tmp24Result;
  const items4 = [closure_5(closure_4, obj7)];
  let str2 = "text-subtle";
  if (null != formatted) {
    str2 = "text-default";
  }
  items4[1] = closure_5(require("Text/Text").Text, {
    variant: "body-md/normal",
    color: str2,
    style: iter.value,
    children: stringResult,
  });
  obj5.children = items4;
  const items5 = [closure_6(sharedValue, obj5), ,];
  let tmp27 = null;
  if (!type.required) {
    tmp27 = null;
    if (null != formatted) {
      const obj10 = {
        size: "sm",
        variant: "tertiary",
        icon: closure_5(tmp(6901).XSmallIcon, { size: "sm" }),
        accessibilityLabel: null,
        onPress: null,
      };
      if (null != label) {
        const intl4 = tmp(1113).intl;
        const obj11 = { label: null };
        label = label.label;
        obj11.label = label;
        let formatToPlainStringResult1 = intl4.formatToPlainString(tmp(1113).t.xVq7HE, obj11);
      } else {
        const intl3 = tmp(1113).intl;
        formatToPlainStringResult1 = intl3.string(tmp(1113).t.VkKicb);
      }
      obj10.accessibilityLabel = formatToPlainStringResult1;
      obj10.onPress = function onPress() {
        return importDefault({ type, value: null });
      };
      closure_5(tmp(8059).IconButton, obj10);
    }
  }
  items5[1] = tmp27;
  const obj9 = { variant: "body-md/normal", color: str2, style: iter.value, children: stringResult };
  const tmpResult6 = require("../../../../../_runtime/metro/01659__.js");
  items5[2] = closure_5(sharedValue, {
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    accessibilityElementsHidden: true,
    onPress: handlePress,
    onPressIn: handlePressIn,
    onPressOut: handlePressOut,
    children: closure_5(require("TableRowArrow").TableRowArrow, {}),
  });
  obj3.children = items5;
  return closure_6(_modDef1659.View, obj3);
});
