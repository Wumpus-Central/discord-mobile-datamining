// _runtime/metro/05407__.js
import _mod545 from "00545__.js";
import object from "../05408_object.js";
import _mod5409 from "05409__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5409(arg0));
    }
    return {};
  }
}
