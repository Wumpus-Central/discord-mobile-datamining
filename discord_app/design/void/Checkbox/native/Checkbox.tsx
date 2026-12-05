// === Module 15925: Checkbox/Checkbox ===

// Module 15925 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5903 */;
import _modDef15926 from "module_15926" /* 15926 */;
import _modDef15927 from "module_15927" /* 15927 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15926;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15927;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};