// _runtime/metro/05410__.js
import _mod545 from "00545__.js";
import object from "../05411_object.js";
import _mod5412 from "05412__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5412(arg0));
    }
    return {};
  }
}
