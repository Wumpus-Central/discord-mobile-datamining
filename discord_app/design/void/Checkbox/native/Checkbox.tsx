// === Module 16063: Checkbox/Checkbox ===

// Module 16063 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5955 */;
import _modDef16064 from "module_16064" /* 16064 */;
import _modDef16065 from "module_16065" /* 16065 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16064;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16065;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};