// _runtime/metro/05484__.js
import shortOut from "../05485_shortOut.js";
import overRest from "../05489_overRest.js";
import flatten from "../05491_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
