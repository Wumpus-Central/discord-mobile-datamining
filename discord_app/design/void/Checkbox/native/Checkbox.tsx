// === Module 16110: Checkbox/Checkbox ===

// Module 16110 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5958 */;
import _modDef16111 from "module_16111" /* 16111 */;
import _modDef16112 from "module_16112" /* 16112 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16111;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16112;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};