// === Module 5432: ? ===

// Module 5432
import shortOut from "shortOut" /* 5433 */;
import overRest from "overRest" /* 5437 */;
import flatten from "flatten" /* 5439 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};