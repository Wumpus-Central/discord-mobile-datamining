// discord_app/modules/interaction_components/native/actions/ColorPickerActionComponent.tsx
import _modDef38 from "../../../../../_runtime/metro/00038__.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import KeyboardManagerUtils from "../../../../utils/native/KeyboardManagerUtils.tsx";
import showCustomColorPickerActionSheetDefault from "../../../color_picker/native/showCustomColorPickerActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const PX_24 = nativeDefault.space.PX_24;
const createStyles = fn(5186);
let obj = {
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    minHeight: nativeDefault.space.PX_48,
    paddingEnd: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.md,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_NORMAL,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  },
  fieldError: null,
  swatch: null,
  emptySwatch: null,
  emptySwatchSlash: null,
  trigger: null,
  value: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_48,
  paddingEnd: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.md,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_NORMAL,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj.fieldError = {
  borderColor: nativeDefault.colors.BORDER_FEEDBACK_CRITICAL,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
let size = {
  width: PX_24,
  height: PX_24,
  borderRadius: nativeDefault.radii.xs,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj.swatch = size;
let obj4 = {
  borderColor: nativeDefault.colors.BORDER_FEEDBACK_CRITICAL,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
obj.emptySwatch = {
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
obj.emptySwatchSlash = size1;
let obj5 = {
  borderWidth: 1.5,
  borderColor: nativeDefault.colors.ICON_MUTED,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
};
obj.trigger = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_10,
  alignSelf: "stretch",
  paddingStart: nativeDefault.space.PX_12,
};
obj.value = { flex: 1 };
let closure_7 = createStyles.createStyles(obj);
let obj6 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_10,
  alignSelf: "stretch",
  paddingStart: nativeDefault.space.PX_12,
};
size = fn(2);
let result = size.fileFinishedImporting("modules/interaction_components/native/actions/ColorPickerActionComponent.tsx");

export default noop.memo(function ColorPickerActionComponent(type) {
  type = type.type;
  const iter = closure_7();
  const componentStateContext = type(8608).useComponentStateContext();
  _modDef38(
    null != componentStateContext,
    "ColorPickerActionComponent must be rendered inside a ComponentStateContext",
  );
  let tmp5;
  if (null != type.default) {
    const obj2 = { type, value: _default };
    tmp5 = obj2;
  }
  const componentState = componentStateContext.useComponentState(type, tmp5);
  ({ state, executeStateUpdate: importDefault } = componentState);
  let obj = type(8608);
  const tmpResult = type(8608);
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
  if (type1 === type(2122).ComponentType.LABEL) {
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
    const tmpResult2 = tmp(1089);
    formatted = tmp(1089).int2hex(value).toUpperCase();
    const str = tmp(1089).int2hex(value);
  }
  let stringResult = formatted;
  if (formatted == null) {
    const intl = tmp(1113).intl;
    stringResult = intl.string(tmp(1113).t["c+eVbX"]);
  }
  items = [iter.field];
  let fieldError = null;
  if (tmp7) {
    fieldError = iter.fieldError;
  }
  const obj3 = { style: items, children: null };
  items[1] = fieldError;
  let formatToPlainStringResult;
  if (null != label) {
    const intl2 = tmp(1113).intl;
    const obj4 = { label: label.label, value: stringResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t.IprHdI, obj4);
  }
  function handlePress() {
    const result = KeyboardManagerUtils.dismissGlobalKeyboard();
    let num = value;
    if (value == null) {
      num = 0;
    }
    showCustomColorPickerActionSheetDefault({
      color: num,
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
    children: null,
  };
  const items1 = [iter.swatch];
  if (null != formatted) {
    const obj6 = { backgroundColor: formatted };
    let emptySwatch = obj6;
  } else {
    emptySwatch = iter.emptySwatch;
  }
  const obj7 = {
    importantForAccessibility: "no-hide-descendants",
    accessibilityElementsHidden: true,
    style: items1,
    children: null,
  };
  items1[1] = emptySwatch;
  let tmp21Result = null;
  if (null == formatted) {
    const obj8 = { style: iter.emptySwatchSlash };
    tmp21Result = closure_5(closure_4, obj8);
  }
  obj7.children = tmp21Result;
  const items2 = [closure_5(closure_4, obj7)];
  let str2 = "text-muted";
  if (null != formatted) {
    str2 = "text-default";
  }
  items2[1] = closure_5(type(5708).Text, {
    variant: "body-md/normal",
    color: str2,
    style: iter.value,
    children: stringResult,
  });
  obj5.children = items2;
  const items3 = [closure_6(closure_3, obj5), ,];
  let tmp23 = null;
  if (!type.required) {
    tmp23 = null;
    if (null != formatted) {
      const obj10 = {
        size: "sm",
        variant: "secondary",
        icon: closure_5(tmp(6884).XSmallIcon, { size: "sm" }),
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
      closure_5(tmp(8039).IconButton, obj10);
    }
  }
  items3[1] = tmp23;
  const obj12 = {
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    accessibilityElementsHidden: true,
    onPress: handlePress,
    children: null,
  };
  const obj9 = { variant: "body-md/normal", color: str2, style: iter.value, children: stringResult };
  tmp7 = null != type(8608).useComponentError(type);
  obj12.children = closure_5(type(7662).ChevronSmallRightIcon, { size: "sm", color: nativeDefault.colors.ICON_MUTED });
  items3[2] = closure_5(closure_3, obj12);
  obj3.children = items3;
  return closure_6(closure_4, obj3);
});
