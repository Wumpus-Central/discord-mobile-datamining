// _runtime/metro/05564__.js
import _mod545 from "00545__.js";
import object from "../05565_object.js";
import _mod5566 from "05566__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5566(arg0));
    }
    return {};
  }
}
