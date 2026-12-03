// === Module 1739: installNetworking ===

// Module 1739 (installNetworking)
import _mod216 from "module_216" /* 216 */;
import _mod1740 from "module_1740" /* 1740 */;
import _mod1742 from "module_1742" /* 1742 */;
import _mod1743 from "module_1743" /* 1743 */;
import _mod1747 from "module_1747" /* 1747 */;
import invoke from "invoke" /* 1748 */;
import _mod1749 from "module_1749" /* 1749 */;

require = arg1;
const dependencyMap = arg6;
let c2 = false;

export function installNetworking() {
  if (undefined !== globalThis.__workletsNetworking) {
    if (!c2) {
      c2 = true;
      const _globalThis = globalThis;
      if (XMLHttpRequest == null) {
        _globalThis.XMLHttpRequest = _mod1740.XMLHttpRequest;
      }
      if (_globalThis.Blob == null) {
        _globalThis.Blob = _mod1743.Blob;
      }
      if (_globalThis.FileReader == null) {
        _globalThis.FileReader = invoke.FileReader;
      }
      if (_globalThis.FormData == null) {
        _globalThis.FormData = _mod1747.FormData;
      }
      if (_globalThis.DOMException == null) {
        _globalThis.DOMException = _mod1742.DOMException;
      }
      if (_globalThis.AbortController == null) {
        _globalThis.AbortController = _mod1749.AbortController;
      }
      if (_globalThis.AbortSignal == null) {
        _globalThis.AbortSignal = _mod1749.AbortSignal;
      }
      _mod216;
    }
  }
}