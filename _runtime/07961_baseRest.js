// === Module 7961: baseRest ===

// Module 7961 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5500 */;
import overRest from "overRest" /* 5504 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};