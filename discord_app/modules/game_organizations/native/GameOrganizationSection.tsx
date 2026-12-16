// discord_app/modules/game_organizations/native/GameOrganizationSection.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import IconButton from "../../../design/components/Button/native/IconButton.native.tsx";
import _modDef12070 from "../../../../_runtime/metro/12070__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5310);
let closure_5 = createStyles.createStyles({ headerText: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationSection.tsx");

export default function GameOrganizationSection(arg0) {
  ({ title, onPress } = arg0);
  ({ description, children } = arg0);
  const obj = { spacing: nativeDefault.space.PX_24, children: null };
  const obj2 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: null };
  const obj3 = { spacing: nativeDefault.space.PX_4, style: closure_5().headerText, children: null };
  items = [
    React3(Text_Text.Text, {
      variant: "body-md/semibold",
      color: "text-strong",
      accessibilityRole: "header",
      children: title,
    }),
    React3(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: description }),
  ];
  obj3.children = items;
  const items1 = [React4(Stack_Stack.Stack, obj3)];
  let tmp6Result = null;
  if (null != onPress) {
    const obj4 = { icon: _modDef12070, accessibilityLabel: title, variant: "tertiary", size: "sm", onPress };
    tmp6Result = React3(IconButton.IconButton, obj4);
  }
  items1[1] = tmp6Result;
  obj2.children = items1;
  const items2 = [React4(Stack_Stack.Stack, obj2), children];
  obj.children = items2;
  return React4(Stack_Stack.Stack, obj);
}
