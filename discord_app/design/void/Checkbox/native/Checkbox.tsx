// === Module 16021: Checkbox/Checkbox ===

// Module 16021 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5921 */;
import _modDef16022 from "module_16022" /* 16022 */;
import _modDef16023 from "module_16023" /* 16023 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16022;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16023;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};