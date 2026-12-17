// === Module 16244: Checkbox/Checkbox ===

// Module 16244 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6042 */;
import _modDef16245 from "module_16245" /* 16245 */;
import _modDef16246 from "module_16246" /* 16246 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16245;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16246;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};