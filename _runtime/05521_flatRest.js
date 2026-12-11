// === Module 5521: flatRest ===

// Module 5521 (flatRest)
import _mod5522 from "module_5522" /* 5522 */;
import basePick from "basePick" /* 5532 */;


export default _mod5522((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});