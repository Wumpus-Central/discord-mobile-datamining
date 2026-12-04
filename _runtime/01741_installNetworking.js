// === Module 1741: installNetworking ===

// Module 1741 (installNetworking)
import _mod216 from "module_216" /* 216 */;
import _mod1742 from "module_1742" /* 1742 */;
import _mod1744 from "module_1744" /* 1744 */;
import _mod1745 from "module_1745" /* 1745 */;
import _mod1749 from "module_1749" /* 1749 */;
import invoke from "invoke" /* 1750 */;
import _mod1751 from "module_1751" /* 1751 */;

require = arg1;
const dependencyMap = arg6;
let c2 = false;

export function installNetworking() {
  if (undefined !== globalThis.__workletsNetworking) {
    if (!c2) {
      c2 = true;
      const _globalThis = globalThis;
      if (XMLHttpRequest == null) {
        _globalThis.XMLHttpRequest = _mod1742.XMLHttpRequest;
      }
      if (_globalThis.Blob == null) {
        _globalThis.Blob = _mod1745.Blob;
      }
      if (_globalThis.FileReader == null) {
        _globalThis.FileReader = invoke.FileReader;
      }
      if (_globalThis.FormData == null) {
        _globalThis.FormData = _mod1749.FormData;
      }
      if (_globalThis.DOMException == null) {
        _globalThis.DOMException = _mod1744.DOMException;
      }
      if (_globalThis.AbortController == null) {
        _globalThis.AbortController = _mod1751.AbortController;
      }
      if (_globalThis.AbortSignal == null) {
        _globalThis.AbortSignal = _mod1751.AbortSignal;
      }
      _mod216;
    }
  }
}