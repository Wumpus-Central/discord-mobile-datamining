// === Module 5467: ? ===

// Module 5467
import shortOut from "shortOut" /* 5468 */;
import overRest from "overRest" /* 5472 */;
import flatten from "flatten" /* 5474 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};