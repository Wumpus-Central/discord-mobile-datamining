// === Module 16766: polyfills ===

// Module 16766 (polyfills)
import module_16767 from "module_16767" /* 16767 */;
import polyfillsNative from "polyfillsNative" /* 16863 */;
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