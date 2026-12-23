// discord_app/modules/game_organizations/native/GameOrganizationSection.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import ChevronLargeRightIcon from "../../../design/components/Icon/native/redesign/generated/ChevronLargeRightIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = { headerText: { flex: 1 }, chevron: null };
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};
obj2.chevron = size;
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationSection.tsx");

export default function GameOrganizationSection(children) {
  ({ title, description, onPress } = children);
  const tmp = closure_6();
  const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: null };
  const obj2 = { spacing: nativeDefault.space.PX_4, style: tmp.headerText, children: null };
  let str;
  if (null == onPress) {
    str = "header";
  }
  items = [
    React4(Text_Text.Text, {
      variant: "body-md/semibold",
      color: "text-strong",
      accessibilityRole: str,
      children: title,
    }),
    React4(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: description }),
  ];
  obj2.children = items;
  const items1 = [hasOwnProperty(Stack_Stack.Stack, obj2)];
  let tmp6Result = null;
  if (null != onPress) {
    const obj3 = {
      style: tmp.chevron,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj4 = { size: "sm", color: nativeDefault.colors.ICON_DEFAULT, accessible: false };
    obj3.children = React4(ChevronLargeRightIcon.ChevronLargeRightIcon, obj4);
    tmp6Result = React4(View, obj3);
  }
  items1[1] = tmp6Result;
  obj.children = items1;
  const tmp2Result = hasOwnProperty(Stack_Stack.Stack, obj);
  const obj5 = { spacing: nativeDefault.space.PX_24, children: null };
  let tmp6Result2 = tmp2Result;
  if (null != onPress) {
    const obj6 = { onPress, accessibilityRole: "button", accessibilityLabel: null, children: null };
    const _HermesInternal = HermesInternal;
    obj6.accessibilityLabel = "" + title + ", " + description;
    obj6.children = tmp2Result;
    tmp6Result2 = React4(Pressables.PressableOpacity, obj6);
  }
  const items2 = [tmp6Result2, children.children];
  obj5.children = items2;
  return hasOwnProperty(Stack_Stack.Stack, obj5);
}
