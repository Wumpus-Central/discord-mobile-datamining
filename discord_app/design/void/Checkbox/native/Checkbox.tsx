// === Module 16189: Checkbox/Checkbox ===

// Module 16189 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6022 */;
import _modDef16190 from "module_16190" /* 16190 */;
import _modDef16191 from "module_16191" /* 16191 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16190;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16191;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};