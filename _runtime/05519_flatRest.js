// === Module 5519: flatRest ===

// Module 5519 (flatRest)
import _mod5520 from "module_5520" /* 5520 */;
import basePick from "basePick" /* 5530 */;


export default _mod5520((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});