// === Module 5571: flatRest ===

// Module 5571 (flatRest)
import _mod5572 from "module_5572" /* 5572 */;
import basePick from "basePick" /* 5582 */;


export default _mod5572((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});