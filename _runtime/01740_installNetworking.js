// _runtime/01740_installNetworking.js
import _mod216 from "metro/00216__.js";
import _mod1741 from "metro/01741__.js";
import _mod1743 from "metro/01743__.js";
import _mod1744 from "metro/01744__.js";
import _mod1748 from "metro/01748__.js";
import invoke from "01749_invoke.js";
import _mod1750 from "metro/01750__.js";

require = arg1;
const dependencyMap = arg6;
let c2 = false;

export function installNetworking() {
  if (undefined !== globalThis.__workletsNetworking) {
    if (!c2) {
      c2 = true;
      const _globalThis = globalThis;
      if (XMLHttpRequest == null) {
        _globalThis.XMLHttpRequest = _mod1741.XMLHttpRequest;
      }
      if (_globalThis.Blob == null) {
        _globalThis.Blob = _mod1744.Blob;
      }
      if (_globalThis.FileReader == null) {
        _globalThis.FileReader = invoke.FileReader;
      }
      if (_globalThis.FormData == null) {
        _globalThis.FormData = _mod1748.FormData;
      }
      if (_globalThis.DOMException == null) {
        _globalThis.DOMException = _mod1743.DOMException;
      }
      if (_globalThis.AbortController == null) {
        _globalThis.AbortController = _mod1750.AbortController;
      }
      if (_globalThis.AbortSignal == null) {
        _globalThis.AbortSignal = _mod1750.AbortSignal;
      }
      _mod216;
    }
  }
}
