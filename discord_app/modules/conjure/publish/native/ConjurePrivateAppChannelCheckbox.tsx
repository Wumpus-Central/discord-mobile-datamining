// === Module 19111: ConjurePrivateAppChannelCheckbox ===

// Module 19111 (ConjurePrivateAppChannelCheckbox)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import useA11yRolesNative from "useA11yRolesNative" /* 5305 */;
import Text_Text from "Text/Text" /* 5762 */;
import Pressables from "Pressables" /* 6866 */;
import FormCheckbox from "FormCheckbox" /* 6876 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
let obj2 = { checkbox: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 } };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePrivateAppChannelCheckbox.tsx");

export default function ConjurePrivateAppChannelCheckbox(channel) {
  const checked = channel.checked;
  ({ onToggle: importDefault, disabled } = channel);
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_5();
  const checkboxA11yNative = useA11yRolesNative.useCheckboxA11yNative({ checked, disabled });
  ({ accessibilityRole, accessibilityState } = checkboxA11yNative);
  const obj2 = { style: tmp.checkbox, accessibilityRole, accessibilityState, accessibilityLabel: null, disabled: null, onPress: null, children: null };
  const intl = util.intl;
  obj2.accessibilityLabel = intl.formatToPlainString(_modDef4381["/qaFpv"], { channel: channel.channelLabel });
  obj2.disabled = disabled;
  obj2.onPress = function onPress() {
    return importDefault(!checked);
  };
  items = [React3(FormCheckbox.FormCheckbox, { checked }), ];
  const obj3 = { variant: "body-sm/medium", color: "text-muted", children: null };
  const intl2 = util.intl;
  obj3.children = intl2.string(_modDef4381.RSyIc9);
  items[1] = React3(Text_Text.Text, obj3);
  obj2.children = items;
  return React4(Pressables.PressableOpacity, obj2);
};