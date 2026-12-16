// === Module 16205: Checkbox/Checkbox ===

// Module 16205 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6027 */;
import _modDef16206 from "module_16206" /* 16206 */;
import _modDef16207 from "module_16207" /* 16207 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16206;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16207;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};