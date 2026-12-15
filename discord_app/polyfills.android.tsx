// === Module 16245: polyfills ===

// Module 16245 (polyfills)
import module_16246 from "module_16246" /* 16246 */;
import polyfillsNative from "polyfillsNative" /* 16342 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  const self = this;
  if (0 === this.length) {
    return "";
  } else {
    const call = toLocaleLowerCase.call;
    typeof call === "unknown" ? toLocaleLowerCase() : call(self);
  }
};
const result = size.fileFinishedImporting("polyfills.android.tsx");