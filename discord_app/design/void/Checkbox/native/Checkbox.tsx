// === Module 15730: Checkbox/Checkbox ===

// Module 15730 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5864 */;
import _modDef15731 from "module_15731" /* 15731 */;
import _modDef15732 from "module_15732" /* 15732 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15731;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15732;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};