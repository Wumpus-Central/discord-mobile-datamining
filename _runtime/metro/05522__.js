// === Module 5522: ? ===

// Module 5522
import shortOut from "shortOut" /* 5523 */;
import overRest from "overRest" /* 5527 */;
import flatten from "flatten" /* 5529 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};