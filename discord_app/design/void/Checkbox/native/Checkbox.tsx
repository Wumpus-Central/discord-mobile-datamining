// === Module 16424: Checkbox/Checkbox ===

// Module 16424 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6023 */;
import _modDef16425 from "module_16425" /* 16425 */;
import _modDef16426 from "module_16426" /* 16426 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16425;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16426;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};