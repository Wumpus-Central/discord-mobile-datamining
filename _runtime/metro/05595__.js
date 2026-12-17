// _runtime/metro/05595__.js
import shortOut from "../05596_shortOut.js";
import overRest from "../05600_overRest.js";
import flatten from "../05602_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
