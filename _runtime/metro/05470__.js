// === Module 5470: ? ===

// Module 5470
import shortOut from "shortOut" /* 5471 */;
import overRest from "overRest" /* 5475 */;
import flatten from "flatten" /* 5477 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};