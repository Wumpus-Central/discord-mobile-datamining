// === Module 7949: baseRest ===

// Module 7949 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5485 */;
import overRest from "overRest" /* 5489 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};