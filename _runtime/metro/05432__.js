// _runtime/metro/05432__.js
import shortOut from "../05433_shortOut.js";
import overRest from "../05437_overRest.js";
import flatten from "../05439_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
