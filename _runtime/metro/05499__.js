// === Module 5499: ? ===

// Module 5499
import shortOut from "shortOut" /* 5500 */;
import overRest from "overRest" /* 5504 */;
import flatten from "flatten" /* 5506 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};