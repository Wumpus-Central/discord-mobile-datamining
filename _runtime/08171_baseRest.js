// === Module 8171: baseRest ===

// Module 8171 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5672 */;
import overRest from "overRest" /* 5676 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};