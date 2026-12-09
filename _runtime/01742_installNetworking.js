// _runtime/01742_installNetworking.js
import _mod216 from "metro/00216__.js";
import _mod1743 from "metro/01743__.js";
import _mod1745 from "metro/01745__.js";
import _mod1746 from "metro/01746__.js";
import _mod1750 from "metro/01750__.js";
import invoke from "01751_invoke.js";
import _mod1752 from "metro/01752__.js";

require = arg1;
const dependencyMap = arg6;
let c2 = false;

export function installNetworking() {
  if (undefined !== globalThis.__workletsNetworking) {
    if (!c2) {
      c2 = true;
      const _globalThis = globalThis;
      if (XMLHttpRequest == null) {
        _globalThis.XMLHttpRequest = _mod1743.XMLHttpRequest;
      }
      if (_globalThis.Blob == null) {
        _globalThis.Blob = _mod1746.Blob;
      }
      if (_globalThis.FileReader == null) {
        _globalThis.FileReader = invoke.FileReader;
      }
      if (_globalThis.FormData == null) {
        _globalThis.FormData = _mod1750.FormData;
      }
      if (_globalThis.DOMException == null) {
        _globalThis.DOMException = _mod1745.DOMException;
      }
      if (_globalThis.AbortController == null) {
        _globalThis.AbortController = _mod1752.AbortController;
      }
      if (_globalThis.AbortSignal == null) {
        _globalThis.AbortSignal = _mod1752.AbortSignal;
      }
      _mod216;
    }
  }
}
