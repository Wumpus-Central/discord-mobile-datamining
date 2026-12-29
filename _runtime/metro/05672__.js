// _runtime/metro/05672__.js
import shortOut from "../05673_shortOut.js";
import overRest from "../05677_overRest.js";
import flatten from "../05679_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
