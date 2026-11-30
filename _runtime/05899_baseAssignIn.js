// === Module 5899: baseAssignIn ===

// Module 5899 (baseAssignIn)
import copyObject from "copyObject" /* 5896 */;
import keysIn from "keysIn" /* 5900 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (arg0) {
    tmp = copyObject(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};