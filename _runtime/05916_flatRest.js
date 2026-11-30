// === Module 5916: flatRest ===

// Module 5916 (flatRest)
import _mod5917 from "module_5917" /* 5917 */;
import basePick from "basePick" /* 5927 */;


export default _mod5917((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});