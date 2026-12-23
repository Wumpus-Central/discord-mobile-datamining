// === Module 8167: baseRest ===

// Module 8167 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5670 */;
import overRest from "overRest" /* 5674 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};