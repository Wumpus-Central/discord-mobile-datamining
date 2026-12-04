// === Module 5498: flatRest ===

// Module 5498 (flatRest)
import _mod5499 from "module_5499" /* 5499 */;
import basePick from "basePick" /* 5509 */;


export default _mod5499((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});