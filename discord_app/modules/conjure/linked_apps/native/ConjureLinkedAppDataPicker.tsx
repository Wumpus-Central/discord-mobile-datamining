// === Module 19581: ConjureLinkedAppDataPicker ===

// Module 19581 (ConjureLinkedAppDataPicker)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5830 */;
import Text_Text from "Text/Text" /* 5831 */;
import ConjureLinkedAppHeaderDefault from "ConjureLinkedAppHeader" /* 19582 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/linked_apps/native/ConjureLinkedAppDataPicker.tsx");

export default function ConjureLinkedAppDataPicker(link) {
  link = link.link;
  const obj = { spacing: nativeDefault.space.PX_4, children: null };
  items = [React3(ConjureLinkedAppHeaderDefault, { caller: link.sides.caller, target: link.sides.target, callerProject: link.callerProject, targetProject: link.targetProject, flow: link.flow }), ];
  let tmp4Result = null;
  if (null != link.purpose) {
    const obj3 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: link.purpose };
    tmp4Result = React3(Text_Text.Text, obj3);
  }
  items[1] = tmp4Result;
  obj.children = items;
  return React4(Stack_Stack.Stack, obj);
};