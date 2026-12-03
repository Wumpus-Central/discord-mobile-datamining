// === Module 17646: UserSettingsDesignSystemText ===

// Module 17646 (UserSettingsDesignSystemText)
import nativeDefault from "native" /* 575 */;
import useToken from "useToken" /* 5663 */;
import Stack_Stack from "Stack/Stack" /* 5671 */;
import Text_Text from "Text/Text" /* 5672 */;
import TextVariants from "TextVariants" /* 5673 */;
import TableRow from "TableRow" /* 6759 */;
import TableRowGroup from "TableRowGroup" /* 6850 */;
import noop from "module_19" /* 19 */;

require = fn;
const ScrollView = fn(17).ScrollView;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/design_system/native/UserSettingsDesignSystemText.tsx");

export default function UserSettingsDesignSystemText() {
  const obj2 = { children: null };
  const token = useToken.useToken(nativeDefault.modules.mobile.TABLE_ROW_PADDING);
  const obj3 = { spacing: nativeDefault.space.PX_24, style: { paddingHorizontal: token }, children: null };
  const obj4 = { title: "Text Variants", hasIcons: false, children: null };
  const TEXT_VARIANT = TextVariants.TEXT_VARIANT;
  obj4.children = TEXT_VARIANT.map((variant) => {
    const obj = { label: jsx(Text_Text.Text, { variant, children: variant }, variant) };
    return jsx(TableRow.TableRow, { label: jsx(Text_Text.Text, { variant, children: variant }, variant) }, variant);
  });
  obj3.children = jsx(TableRowGroup.TableRowGroup, { title: "Text Variants", hasIcons: false, children: null });
  obj2.children = jsx(Stack_Stack.Stack, { spacing: nativeDefault.space.PX_24, style: { paddingHorizontal: token }, children: null });
  return <ScrollView>{null}</ScrollView>;
};