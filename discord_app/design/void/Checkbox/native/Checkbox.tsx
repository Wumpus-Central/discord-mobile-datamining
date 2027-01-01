// === Module 16725: Checkbox/Checkbox ===

// Module 16725 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef16726 from "module_16726" /* 16726 */;
import _modDef16727 from "module_16727" /* 16727 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16726;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16727;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};