// _runtime/metro/05570__.js
import _mod545 from "00545__.js";
import object from "../05571_object.js";
import _mod5572 from "05572__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5572(arg0));
    }
    return {};
  }
}
