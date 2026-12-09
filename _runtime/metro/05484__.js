// === Module 5484: ? ===

// Module 5484
import shortOut from "shortOut" /* 5485 */;
import overRest from "overRest" /* 5489 */;
import flatten from "flatten" /* 5491 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};