// _runtime/metro/05474__.js
import _mod545 from "00545__.js";
import object from "../05475_object.js";
import _mod5476 from "05476__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5476(arg0));
    }
    return {};
  }
}
