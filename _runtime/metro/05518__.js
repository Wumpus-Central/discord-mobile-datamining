// _runtime/metro/05518__.js
import shortOut from "../05519_shortOut.js";
import overRest from "../05523_overRest.js";
import flatten from "../05525_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
