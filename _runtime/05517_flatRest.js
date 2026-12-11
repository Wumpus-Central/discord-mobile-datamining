// === Module 5517: flatRest ===

// Module 5517 (flatRest)
import _mod5518 from "module_5518" /* 5518 */;
import basePick from "basePick" /* 5528 */;


export default _mod5518((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});