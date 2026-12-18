// _runtime/metro/05575__.js
import _mod545 from "00545__.js";
import object from "../05576_object.js";
import _mod5577 from "05577__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5577(arg0));
    }
    return {};
  }
}
