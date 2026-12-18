// _runtime/metro/05600__.js
import shortOut from "../05601_shortOut.js";
import overRest from "../05605_overRest.js";
import flatten from "../05607_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
