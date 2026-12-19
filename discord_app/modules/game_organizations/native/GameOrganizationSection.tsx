// === Module 21011: GameOrganizationSection ===

// Module 21011 (GameOrganizationSection)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import Text_Text from "Text/Text" /* 5827 */;
import IconButton from "IconButton" /* 8173 */;
import _modDef12264 from "module_12264" /* 12264 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5299);
let closure_5 = createStyles.createStyles({ headerText: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationSection.tsx");

export default function GameOrganizationSection(arg0) {
  ({ title, onPress } = arg0);
  ({ description, children } = arg0);
  const obj = { spacing: nativeDefault.space.PX_24, children: null };
  const obj2 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: null };
  const obj3 = { spacing: nativeDefault.space.PX_4, style: closure_5().headerText, children: null };
  items = [React3(Text_Text.Text, { variant: "body-md/semibold", color: "text-strong", accessibilityRole: "header", children: title }), React3(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: description })];
  obj3.children = items;
  const items1 = [React4(Stack_Stack.Stack, obj3), ];
  let tmp6Result = null;
  if (null != onPress) {
    const obj4 = { icon: _modDef12264, accessibilityLabel: title, variant: "tertiary", size: "sm", onPress };
    tmp6Result = React3(IconButton.IconButton, obj4);
  }
  items1[1] = tmp6Result;
  obj2.children = items1;
  const items2 = [React4(Stack_Stack.Stack, obj2), children];
  obj.children = items2;
  return React4(Stack_Stack.Stack, obj);
};