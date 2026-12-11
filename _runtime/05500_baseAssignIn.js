// _runtime/05500_baseAssignIn.js
import copyObject from "05497_copyObject.js";
import keysIn from "05501_keysIn.js";

export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
}
