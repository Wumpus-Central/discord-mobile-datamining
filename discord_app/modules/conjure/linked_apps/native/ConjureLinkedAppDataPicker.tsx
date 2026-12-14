// discord_app/modules/conjure/linked_apps/native/ConjureLinkedAppDataPicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ConjureLinkedAppHeaderDefault from "ConjureLinkedAppHeader.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/linked_apps/native/ConjureLinkedAppDataPicker.tsx");

export default function ConjureLinkedAppDataPicker(link) {
  link = link.link;
  const obj = { spacing: nativeDefault.space.PX_4, children: null };
  items = [
    React3(ConjureLinkedAppHeaderDefault, {
      caller: link.sides.caller,
      target: link.sides.target,
      callerProject: link.callerProject,
      targetProject: link.targetProject,
      flow: link.flow,
    }),
  ];
  let tmp4Result = null;
  if (null != link.purpose) {
    const obj3 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: link.purpose };
    tmp4Result = React3(Text_Text.Text, obj3);
  }
  items[1] = tmp4Result;
  obj.children = items;
  return React4(Stack_Stack.Stack, obj);
}
