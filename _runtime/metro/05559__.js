// _runtime/metro/05559__.js
import _mod545 from "00545__.js";
import object from "../05560_object.js";
import _mod5561 from "05561__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5561(arg0));
    }
    return {};
  }
}
