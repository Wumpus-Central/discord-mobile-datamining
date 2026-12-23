// _runtime/metro/05671__.js
import shortOut from "../05672_shortOut.js";
import overRest from "../05676_overRest.js";
import flatten from "../05678_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
