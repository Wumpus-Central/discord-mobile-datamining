// === Module 7985: baseRest ===

// Module 7985 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5519 */;
import overRest from "overRest" /* 5523 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};