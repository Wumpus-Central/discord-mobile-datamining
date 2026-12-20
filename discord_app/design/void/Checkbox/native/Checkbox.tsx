// === Module 16427: Checkbox/Checkbox ===

// Module 16427 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6023 */;
import _modDef16428 from "module_16428" /* 16428 */;
import _modDef16429 from "module_16429" /* 16429 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16428;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16429;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};