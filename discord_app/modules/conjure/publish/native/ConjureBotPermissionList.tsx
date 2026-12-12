// === Module 10885: ConjureBotPermissionList ===

// Module 10885 (ConjureBotPermissionList)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import ShieldIcon from "ShieldIcon" /* 10886 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
const obj2 = { list: { padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE } };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureBotPermissionList.tsx");

export default function ConjureBotPermissionList(permissions) {
  permissions = permissions.permissions;
  let obj = {
    style: closure_5().list,
    children: React3(Stack_Stack.Stack, {
      spacing: 8,
      children: permissions.map((children) => {
        const obj = { direction: "horizontal", spacing: 8, align: "center", children: null };
        items = [closure_1_3(ShieldIcon.ShieldIcon, { size: "xs", color: "text-subtle" }), closure_1_3(Text_Text.Text, { variant: "body-sm/medium", color: "text-strong", children })];
        obj.children = items;
        return closure_1_4(Stack_Stack.Stack, obj, children);
      })
    })
  };
  return React3(View, obj);
};