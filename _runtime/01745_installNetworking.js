// === Module 1745: installNetworking ===

// Module 1745 (installNetworking)
import _mod216 from "module_216" /* 216 */;
import _mod1746 from "module_1746" /* 1746 */;
import _mod1748 from "module_1748" /* 1748 */;
import _mod1749 from "module_1749" /* 1749 */;
import _mod1753 from "module_1753" /* 1753 */;
import invoke from "invoke" /* 1754 */;
import _mod1755 from "module_1755" /* 1755 */;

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