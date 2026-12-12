// === Module 5520: ? ===

// Module 5520
import shortOut from "shortOut" /* 5521 */;
import overRest from "overRest" /* 5525 */;
import flatten from "flatten" /* 5527 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};