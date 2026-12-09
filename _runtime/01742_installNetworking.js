// === Module 1742: installNetworking ===

// Module 1742 (installNetworking)
import _mod216 from "module_216" /* 216 */;
import _mod1743 from "module_1743" /* 1743 */;
import _mod1745 from "module_1745" /* 1745 */;
import _mod1746 from "module_1746" /* 1746 */;
import _mod1750 from "module_1750" /* 1750 */;
import invoke from "invoke" /* 1751 */;
import _mod1752 from "module_1752" /* 1752 */;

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