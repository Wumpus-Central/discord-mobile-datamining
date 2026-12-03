// === Module 15786: polyfills ===

// Module 15786 (polyfills)
import module_15787 from "module_15787" /* 15787 */;
import polyfillsNative from "polyfillsNative" /* 15883 */;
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