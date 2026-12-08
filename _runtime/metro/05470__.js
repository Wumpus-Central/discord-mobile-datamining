// _runtime/metro/05470__.js
import shortOut from "../05471_shortOut.js";
import overRest from "../05475_overRest.js";
import flatten from "../05477_flatten.js";

export default function flatRest(arg0) {
  const tmp = shortOut;
  return tmp(overRest(arg0, undefined, flatten), "" + arg0);
}
