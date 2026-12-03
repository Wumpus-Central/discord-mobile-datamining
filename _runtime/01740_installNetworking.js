// === Module 1740: installNetworking ===

// Module 1740 (installNetworking)
import _mod216 from "module_216" /* 216 */;
import _mod1741 from "module_1741" /* 1741 */;
import _mod1743 from "module_1743" /* 1743 */;
import _mod1744 from "module_1744" /* 1744 */;
import _mod1748 from "module_1748" /* 1748 */;
import invoke from "invoke" /* 1749 */;
import _mod1750 from "module_1750" /* 1750 */;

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