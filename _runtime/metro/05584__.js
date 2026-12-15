// === Module 5584: ? ===

// Module 5584
import shortOut from "shortOut" /* 5585 */;
import overRest from "overRest" /* 5589 */;
import flatten from "flatten" /* 5591 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};