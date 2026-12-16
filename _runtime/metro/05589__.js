// === Module 5589: ? ===

// Module 5589
import shortOut from "shortOut" /* 5590 */;
import overRest from "overRest" /* 5594 */;
import flatten from "flatten" /* 5596 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};