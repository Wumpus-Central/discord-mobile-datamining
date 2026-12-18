// === Module 16367: Checkbox/Checkbox ===

// Module 16367 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6051 */;
import _modDef16368 from "module_16368" /* 16368 */;
import _modDef16369 from "module_16369" /* 16369 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16368;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16369;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};