// _runtime/metro/05522__.js
import shortOut from "../05523_shortOut.js";
import overRest from "../05527_overRest.js";
import flatten from "../05529_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
