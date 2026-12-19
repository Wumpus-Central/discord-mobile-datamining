// === Module 5572: ? ===

// Module 5572
import shortOut from "shortOut" /* 5573 */;
import overRest from "overRest" /* 5577 */;
import flatten from "flatten" /* 5579 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};