// _runtime/05651_baseAssignIn.js
import copyObject from "05648_copyObject.js";
import keysIn from "05652_keysIn.js";

export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
}
