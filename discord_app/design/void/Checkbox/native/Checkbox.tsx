// === Module 16081: Checkbox/Checkbox ===

// Module 16081 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5958 */;
import _modDef16082 from "module_16082" /* 16082 */;
import _modDef16083 from "module_16083" /* 16083 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16082;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16083;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};