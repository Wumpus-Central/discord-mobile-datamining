// === Module 7827: baseRest ===

// Module 7827 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5918 */;
import overRest from "overRest" /* 5922 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  return tmp(overRest(arg0, arg1, identity), "" + arg0);
};