// === Module 15994: Checkbox/Checkbox ===

// Module 15994 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 5907 */;
import _modDef15995 from "module_15995" /* 15995 */;
import _modDef15996 from "module_15996" /* 15996 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef15995;
    let tmp5 = obj;
  } else {
    obj.source = _modDef15996;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};