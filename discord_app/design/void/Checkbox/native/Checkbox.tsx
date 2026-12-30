// === Module 16690: Checkbox/Checkbox ===

// Module 16690 (Checkbox/Checkbox)
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef16691 from "module_16691" /* 16691 */;
import _modDef16692 from "module_16692" /* 16692 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16691;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16692;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
};