// === Module 16785: polyfills ===

// Module 16785 (polyfills)
import module_16786 from "module_16786" /* 16786 */;
import polyfillsNative from "polyfillsNative" /* 16882 */;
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