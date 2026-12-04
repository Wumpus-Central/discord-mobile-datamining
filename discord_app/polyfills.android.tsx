// === Module 15909: polyfills ===

// Module 15909 (polyfills)
import module_15910 from "module_15910" /* 15910 */;
import polyfillsNative from "polyfillsNative" /* 16006 */;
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