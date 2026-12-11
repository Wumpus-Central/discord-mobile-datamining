// === Module 5518: ? ===

// Module 5518
import shortOut from "shortOut" /* 5519 */;
import overRest from "overRest" /* 5523 */;
import flatten from "flatten" /* 5525 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};