// _runtime/metro/05467__.js
import shortOut from "../05468_shortOut.js";
import overRest from "../05472_overRest.js";
import flatten from "../05474_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
