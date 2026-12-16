// === Module 16258: polyfills ===

// Module 16258 (polyfills)
import module_16259 from "module_16259" /* 16259 */;
import polyfillsNative from "polyfillsNative" /* 16355 */;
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