// === Module 16568: Checkbox/Checkbox ===

// Module 16568 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6121 */;
import _modDef16569 from "module_16569" /* 16569 */;
import _modDef16570 from "module_16570" /* 16570 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16569;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16570;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};