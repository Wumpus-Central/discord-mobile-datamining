// === Module 5504: baseAssignIn ===

// Module 5504 (baseAssignIn)
import copyObject from "copyObject" /* 5501 */;
import keysIn from "keysIn" /* 5505 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};