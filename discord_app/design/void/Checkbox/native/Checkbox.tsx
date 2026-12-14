// === Module 16113: Checkbox/Checkbox ===

// Module 16113 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5958 */;
import _modDef16114 from "module_16114" /* 16114 */;
import _modDef16115 from "module_16115" /* 16115 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16114;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16115;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};