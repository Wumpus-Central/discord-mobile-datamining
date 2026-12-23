// === Module 16557: Checkbox/Checkbox ===

// Module 16557 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6121 */;
import _modDef16558 from "module_16558" /* 16558 */;
import _modDef16559 from "module_16559" /* 16559 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16558;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16559;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};