// === Module 5671: ? ===

// Module 5671
import shortOut from "shortOut" /* 5672 */;
import overRest from "overRest" /* 5676 */;
import flatten from "flatten" /* 5678 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};