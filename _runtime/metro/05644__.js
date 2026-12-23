// _runtime/metro/05644__.js
import _mod545 from "00545__.js";
import object from "../05645_object.js";
import _mod5646 from "05646__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5646(arg0));
    }
    return {};
  }
}
