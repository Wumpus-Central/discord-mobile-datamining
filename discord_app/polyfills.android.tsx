// === Module 16612: polyfills ===

// Module 16612 (polyfills)
import module_16613 from "module_16613" /* 16613 */;
import polyfillsNative from "polyfillsNative" /* 16709 */;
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