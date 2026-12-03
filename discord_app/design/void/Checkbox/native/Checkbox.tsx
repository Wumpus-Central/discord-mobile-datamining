// === Module 15785: Checkbox/Checkbox ===

// Module 15785 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5866 */;
import _modDef15786 from "module_15786" /* 15786 */;
import _modDef15787 from "module_15787" /* 15787 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15786;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15787;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};