// === Module 16730: Checkbox/Checkbox ===

// Module 16730 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef16731 from "module_16731" /* 16731 */;
import _modDef16732 from "module_16732" /* 16732 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16731;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16732;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};