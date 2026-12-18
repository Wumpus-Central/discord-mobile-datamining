// === Module 5600: ? ===

// Module 5600
import shortOut from "shortOut" /* 5601 */;
import overRest from "overRest" /* 5605 */;
import flatten from "flatten" /* 5607 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};