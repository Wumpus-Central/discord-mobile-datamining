// === Module 5583: flatRest ===

// Module 5583 (flatRest)
import _mod5584 from "module_5584" /* 5584 */;
import basePick from "basePick" /* 5594 */;


export default _mod5584((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});