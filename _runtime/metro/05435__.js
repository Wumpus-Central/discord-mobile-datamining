// === Module 5435: ? ===

// Module 5435
import shortOut from "shortOut" /* 5436 */;
import overRest from "overRest" /* 5440 */;
import flatten from "flatten" /* 5442 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
};