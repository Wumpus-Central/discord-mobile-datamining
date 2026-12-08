// === Module 5452: baseAssignIn ===

// Module 5452 (baseAssignIn)
import copyObject from "copyObject" /* 5449 */;
import keysIn from "keysIn" /* 5453 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};