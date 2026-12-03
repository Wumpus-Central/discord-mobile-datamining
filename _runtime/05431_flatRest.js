// === Module 5431: flatRest ===

// Module 5431 (flatRest)
import _mod5432 from "module_5432" /* 5432 */;
import basePick from "basePick" /* 5442 */;


export default _mod5432((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});