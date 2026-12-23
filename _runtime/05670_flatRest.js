// === Module 5670: flatRest ===

// Module 5670 (flatRest)
import _mod5671 from "module_5671" /* 5671 */;
import basePick from "basePick" /* 5681 */;


export default _mod5671((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});