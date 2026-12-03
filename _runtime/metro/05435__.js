// _runtime/metro/05435__.js
import shortOut from "../05436_shortOut.js";
import overRest from "../05440_overRest.js";
import flatten from "../05442_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
