// === Module 5571: baseAssignIn ===

// Module 5571 (baseAssignIn)
import copyObject from "copyObject" /* 5568 */;
import keysIn from "keysIn" /* 5572 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};