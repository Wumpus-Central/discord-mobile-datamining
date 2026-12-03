// === Module 15841: polyfills ===

// Module 15841 (polyfills)
import module_15842 from "module_15842" /* 15842 */;
import polyfillsNative from "polyfillsNative" /* 15938 */;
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