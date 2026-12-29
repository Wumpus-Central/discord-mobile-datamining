// === Module 5671: flatRest ===

// Module 5671 (flatRest)
import _mod5672 from "module_5672" /* 5672 */;
import basePick from "basePick" /* 5682 */;


export default _mod5672((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});