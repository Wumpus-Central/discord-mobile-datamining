// === Module 15981: Checkbox/Checkbox ===

// Module 15981 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5904 */;
import _modDef15982 from "module_15982" /* 15982 */;
import _modDef15983 from "module_15983" /* 15983 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15982;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15983;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};