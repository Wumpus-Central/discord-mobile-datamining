// === Module 5554: baseAssignIn ===

// Module 5554 (baseAssignIn)
import copyObject from "copyObject" /* 5551 */;
import keysIn from "keysIn" /* 5555 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};