// === Module 15583: Checkbox/Checkbox ===

// Module 15583 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5730 */;
import _modDef15584 from "module_15584" /* 15584 */;
import _modDef15585 from "module_15585" /* 15585 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15584;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15585;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};