// _runtime/metro/05520__.js
import shortOut from "../05521_shortOut.js";
import overRest from "../05525_overRest.js";
import flatten from "../05527_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
