// _runtime/metro/05547__.js
import _mod545 from "00545__.js";
import object from "../05548_object.js";
import _mod5549 from "05549__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5549(arg0));
    }
    return {};
  }
}
