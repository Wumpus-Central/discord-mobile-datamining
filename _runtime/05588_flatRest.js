// === Module 5588: flatRest ===

// Module 5588 (flatRest)
import _mod5589 from "module_5589" /* 5589 */;
import basePick from "basePick" /* 5599 */;


export default _mod5589((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});