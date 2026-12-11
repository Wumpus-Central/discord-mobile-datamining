// _runtime/metro/05493__.js
import _mod545 from "00545__.js";
import object from "../05494_object.js";
import _mod5495 from "05495__.js";

export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5495(arg0));
    }
    return {};
  }
}
