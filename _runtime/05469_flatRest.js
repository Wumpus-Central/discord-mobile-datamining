// === Module 5469: flatRest ===

// Module 5469 (flatRest)
import _mod5470 from "module_5470" /* 5470 */;
import basePick from "basePick" /* 5480 */;


export default _mod5470((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});