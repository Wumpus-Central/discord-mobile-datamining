// _runtime/05599_flatRest.js
import _mod5600 from "metro/05600__.js";
import basePick from "05610_basePick.js";

export default _mod5600((arg0, arg1) => {
  if (null == arg0) {
    let obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
