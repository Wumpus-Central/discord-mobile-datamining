// _runtime/metro/05669__.js
import shortOut from "../05670_shortOut.js";
import overRest from "../05674_overRest.js";
import flatten from "../05676_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
