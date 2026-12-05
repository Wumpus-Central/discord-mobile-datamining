// _runtime/metro/05442__.js
import _mod545 from "00545__.js";
import object from "../05443_object.js";
import _mod5444 from "05444__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5444(arg0));
    }
    return {};
  }
}
