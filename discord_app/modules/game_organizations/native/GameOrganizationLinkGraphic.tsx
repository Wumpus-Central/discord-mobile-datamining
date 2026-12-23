// discord_app/modules/game_organizations/native/GameOrganizationLinkGraphic.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5396);
let obj2 = { linkDots: { flexDirection: "row", gap: nativeDefault.space.PX_8 }, linkDot: null };
let size = {
  width: 7,
  height: 7,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_MUTED,
};
obj2.linkDot = size;
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkGraphic.tsx");

export default function GameOrganizationLinkGraphic(arg0) {
  ({ start, end } = arg0);
  const tmp = closure_6();
  const obj = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null };
  const obj2 = {
    direction: "horizontal",
    justify: "center",
    align: "center",
    spacing: nativeDefault.space.PX_10,
    children: null,
  };
  items = [start, ,];
  const obj3 = { style: tmp.linkDots, children: null };
  const items1 = [
    React4(View, { style: tmp.linkDot }),
    React4(View, { style: tmp.linkDot }),
    React4(View, { style: tmp.linkDot }),
  ];
  obj3.children = items1;
  items[1] = hasOwnProperty(View, obj3);
  items[2] = end;
  obj2.children = items;
  obj.children = hasOwnProperty(Stack_Stack.Stack, obj2);
  return React4(View, obj);
}
