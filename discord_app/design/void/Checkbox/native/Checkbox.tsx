// === Module 15853: Checkbox/Checkbox ===

// Module 15853 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5930 */;
import _modDef15854 from "module_15854" /* 15854 */;
import _modDef15855 from "module_15855" /* 15855 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15854;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15855;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};