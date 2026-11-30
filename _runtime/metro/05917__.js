// _runtime/metro/05917__.js
import shortOut from "../05918_shortOut.js";
import overRest from "../05922_overRest.js";
import flatten from "../05924_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
