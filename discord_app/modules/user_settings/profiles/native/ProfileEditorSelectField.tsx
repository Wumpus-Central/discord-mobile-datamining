// discord_app/modules/user_settings/profiles/native/ProfileEditorSelectField.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Input from "../../../../design/components/Input/native/Input.native.tsx";
import InputFieldContainer from "../../../../design/components/Input/native/InputFieldContainer.native.tsx";
import ChevronSmallDownIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: c2, View: c3 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5238);
let obj2 = {
  field: {
    flex: 1,
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_16,
  },
  fieldPressed: { opacity: 0.5 },
  content: null,
};
let obj3 = {
  flex: 1,
  alignSelf: "stretch",
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
};
obj2.content = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileEditorSelectField.tsx");

export default function ProfileEditorSelectField(onPress) {
  ({ label, accessibilityValueText, disabled } = onPress);
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_6();
  closure_0 = tmp;
  const obj = { label, children: null };
  const obj2 = { size: "lg", disabled, children: null };
  const obj3 = {
    style(pressed) {
      let fieldPressed = pressed.pressed;
      items = [closure_0.field];
      if (fieldPressed) {
        fieldPressed = closure_0.fieldPressed;
      }
      items[1] = fieldPressed;
      return items;
    },
    onPress: onPress.onPress,
    disabled,
    accessibilityRole: "button",
    accessibilityLabel: label,
    accessibilityValue: null,
    accessibilityHint: null,
    accessibilityState: null,
    children: null,
  };
  let tmp7;
  if (null != accessibilityValueText) {
    const obj4 = { text: accessibilityValueText };
    tmp7 = obj4;
  }
  obj3.accessibilityValue = tmp7;
  let stringResult;
  if (!disabled) {
    const intl = util.intl;
    stringResult = intl.string(util.t["4lAcxv"]);
  }
  obj3.accessibilityHint = stringResult;
  obj3.accessibilityState = { disabled };
  items = [
    React4(React3, { style: tmp.content, children: onPress.children }),
    React4(ChevronSmallDownIcon.ChevronSmallDownIcon, { size: "sm" }),
  ];
  obj3.children = items;
  obj2.children = hasOwnProperty(React2, obj3);
  obj.children = React4(InputFieldContainer.InputFieldContainer, obj2);
  return React4(Input.Input, obj);
}
