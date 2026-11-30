// === Module 5917: ? ===

// Module 5917
import shortOut from "shortOut" /* 5918 */;
import overRest from "overRest" /* 5922 */;
import flatten from "flatten" /* 5924 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};