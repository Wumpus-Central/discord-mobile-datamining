// === Module 16299: polyfills ===

// Module 16299 (polyfills)
import module_16300 from "module_16300" /* 16300 */;
import polyfillsNative from "polyfillsNative" /* 16396 */;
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