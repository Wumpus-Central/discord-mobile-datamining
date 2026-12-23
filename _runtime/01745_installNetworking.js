// _runtime/01745_installNetworking.js
import _mod216 from "metro/00216__.js";
import _mod1746 from "metro/01746__.js";
import _mod1748 from "metro/01748__.js";
import _mod1749 from "metro/01749__.js";
import _mod1753 from "metro/01753__.js";
import invoke from "01754_invoke.js";
import _mod1755 from "metro/01755__.js";

require = arg1;
const dependencyMap = arg6;
let c2 = false;

export function installNetworking() {
  if (undefined !== globalThis.__workletsNetworking) {
    if (!c2) {
      c2 = true;
      const _globalThis = globalThis;
      if (XMLHttpRequest == null) {
        _globalThis.XMLHttpRequest = _mod1746.XMLHttpRequest;
      }
      if (_globalThis.Blob == null) {
        _globalThis.Blob = _mod1749.Blob;
      }
      if (_globalThis.FileReader == null) {
        _globalThis.FileReader = invoke.FileReader;
      }
      if (_globalThis.FormData == null) {
        _globalThis.FormData = _mod1753.FormData;
      }
      if (_globalThis.DOMException == null) {
        _globalThis.DOMException = _mod1748.DOMException;
      }
      if (_globalThis.AbortController == null) {
        _globalThis.AbortController = _mod1755.AbortController;
      }
      if (_globalThis.AbortSignal == null) {
        _globalThis.AbortSignal = _mod1755.AbortSignal;
      }
      _mod216;
    }
  }
}
