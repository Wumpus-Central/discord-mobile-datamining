// === Module 7931: baseRest ===

// Module 7931 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5468 */;
import overRest from "overRest" /* 5472 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};