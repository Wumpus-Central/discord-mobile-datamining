// === Module 16432: Checkbox/Checkbox ===

// Module 16432 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6023 */;
import _modDef16433 from "module_16433" /* 16433 */;
import _modDef16434 from "module_16434" /* 16434 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16433;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16434;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};