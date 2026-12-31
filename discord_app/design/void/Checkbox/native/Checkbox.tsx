// === Module 16711: Checkbox/Checkbox ===

// Module 16711 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef16712 from "module_16712" /* 16712 */;
import _modDef16713 from "module_16713" /* 16713 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16712;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16713;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};