// _runtime/metro/05572__.js
import shortOut from "../05573_shortOut.js";
import overRest from "../05577_overRest.js";
import flatten from "../05579_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
