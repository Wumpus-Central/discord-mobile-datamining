// discord_app/modules/share/native/ShareUnavailableScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: {
    flex: 1,
    justifyContent: "center",
    padding: nativeDefault.space.PX_24,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  },
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareUnavailableScreen.tsx");

export default function ShareUnavailableScreen(arg0) {
  ({ reason, onClose } = arg0);
  const obj = { style: closure_6().container, children: null };
  const obj2 = { spacing: nativeDefault.space.PX_16, children: null };
  const obj3 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", children: null };
  const intl = util.intl;
  obj3.children = intl.string(util.t.jb6ad9);
  items = [React4(Text_Text.Heading, obj3), ,];
  const intl2 = util.intl;
  if ("signed-out" === reason) {
    let IXl42j = util.t.kweNBL;
  } else {
    IXl42j = util.t.IXl42j;
  }
  items[1] = React4(Text_Text.Text, {
    variant: "body-md/normal",
    color: "text-default",
    children: intl2.string(IXl42j),
  });
  const obj5 = { variant: "primary", size: "md", text: null, onPress: null };
  const intl3 = util.intl;
  obj5.text = intl3.string(util.t.cpT0Cq);
  obj5.onPress = onClose;
  items[2] = React4(components_Button_Button.Button, obj5);
  obj2.children = items;
  obj.children = hasOwnProperty(Stack_Stack.Stack, obj2);
  return React4(View, obj);
}
