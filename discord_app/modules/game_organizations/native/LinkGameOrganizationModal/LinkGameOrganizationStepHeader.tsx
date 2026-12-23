// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationStepHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5396);
let closure_5 = createStyles.createStyles({ text: { textAlign: "center" } });
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationStepHeader.tsx",
);

export default function LinkGameOrganizationStepHeader(children) {
  const subtitle = children.subtitle;
  const tmp = closure_5();
  const obj = { spacing: nativeDefault.space.PX_8, align: "center", children: null };
  items = [
    React3(Text_Text.Heading, {
      variant: "heading-xl/semibold",
      color: "text-strong",
      style: tmp.text,
      children: children.title,
    }),
  ];
  let tmp5Result = null != subtitle;
  if (tmp5Result) {
    const obj3 = { variant: "body-md/normal", color: "text-subtle", style: tmp.text, children: subtitle };
    tmp5Result = React3(Text_Text.Text, obj3);
  }
  items[1] = tmp5Result;
  obj.children = items;
  return React4(Stack_Stack.Stack, obj);
}
