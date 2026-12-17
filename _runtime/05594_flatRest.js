// === Module 5594: flatRest ===

// Module 5594 (flatRest)
import _mod5595 from "module_5595" /* 5595 */;
import basePick from "basePick" /* 5605 */;


export default _mod5595((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});