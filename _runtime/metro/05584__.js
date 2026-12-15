// _runtime/metro/05584__.js
import shortOut from "../05585_shortOut.js";
import overRest from "../05589_overRest.js";
import flatten from "../05591_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
