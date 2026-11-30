// _runtime/metro/05892__.js
import _mod545 from "00545__.js";
import object from "../05893_object.js";
import _mod5894 from "05894__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5894(arg0));
    }
    return {};
  }
}
