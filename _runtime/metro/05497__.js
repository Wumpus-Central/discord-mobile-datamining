// _runtime/metro/05497__.js
import _mod545 from "00545__.js";
import object from "../05498_object.js";
import _mod5499 from "05499__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5499(arg0));
    }
    return {};
  }
}
