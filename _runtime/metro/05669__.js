// === Module 5669: ? ===

// Module 5669
import shortOut from "shortOut" /* 5670 */;
import overRest from "overRest" /* 5674 */;
import flatten from "flatten" /* 5676 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};