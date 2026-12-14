// === Module 8335: Arrow ===

// Module 8335 (Arrow)
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1188 */;
import _modDef8336 from "module_8336" /* 8336 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const createStyles = fn(5244);
const obj2 = { tintColor: { tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT } };
let closure_4 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/Arrow.tsx");

export default function Arrow() {
  const tmp = closure_4();
  return jsx(native.Icon, { source: _modDef8336, size: native.Icon.Sizes.MEDIUM, style: closure_4().tintColor });
};