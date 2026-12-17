// === Module 1744: installNetworking ===

// Module 1744 (installNetworking)
import _mod216 from "module_216" /* 216 */;
import _mod1745 from "module_1745" /* 1745 */;
import _mod1747 from "module_1747" /* 1747 */;
import _mod1748 from "module_1748" /* 1748 */;
import _mod1752 from "module_1752" /* 1752 */;
import invoke from "invoke" /* 1753 */;
import _mod1754 from "module_1754" /* 1754 */;

require = arg1;
const dependencyMap = arg6;
let c2 = false;

export function installNetworking() {
  if (undefined !== globalThis.__workletsNetworking) {
    if (!c2) {
      c2 = true;
      const _globalThis = globalThis;
      if (XMLHttpRequest == null) {
        _globalThis.XMLHttpRequest = _mod1745.XMLHttpRequest;
      }
      if (_globalThis.Blob == null) {
        _globalThis.Blob = _mod1748.Blob;
      }
      if (_globalThis.FileReader == null) {
        _globalThis.FileReader = invoke.FileReader;
      }
      if (_globalThis.FormData == null) {
        _globalThis.FormData = _mod1752.FormData;
      }
      if (_globalThis.DOMException == null) {
        _globalThis.DOMException = _mod1747.DOMException;
      }
      if (_globalThis.AbortController == null) {
        _globalThis.AbortController = _mod1754.AbortController;
      }
      if (_globalThis.AbortSignal == null) {
        _globalThis.AbortSignal = _mod1754.AbortSignal;
      }
      _mod216;
    }
  }
}