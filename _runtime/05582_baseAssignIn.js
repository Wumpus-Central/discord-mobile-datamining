// _runtime/05582_baseAssignIn.js
import copyObject from "05579_copyObject.js";
import keysIn from "05583_keysIn.js";

export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
}
