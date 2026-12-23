// === Module 16555: Checkbox/Checkbox ===

// Module 16555 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6119 */;
import _modDef16556 from "module_16556" /* 16556 */;
import _modDef16557 from "module_16557" /* 16557 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16556;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16557;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};