// === Module 16627: Checkbox/Checkbox ===

// Module 16627 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef16628 from "module_16628" /* 16628 */;
import _modDef16629 from "module_16629" /* 16629 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16628;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16629;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};