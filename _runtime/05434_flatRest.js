// === Module 5434: flatRest ===

// Module 5434 (flatRest)
import _mod5435 from "module_5435" /* 5435 */;
import basePick from "basePick" /* 5445 */;


export default _mod5435((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});