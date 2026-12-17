// === Module 5595: ? ===

// Module 5595
import shortOut from "shortOut" /* 5596 */;
import overRest from "overRest" /* 5600 */;
import flatten from "flatten" /* 5602 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};