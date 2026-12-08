// === Module 16050: polyfills ===

// Module 16050 (polyfills)
import module_16051 from "module_16051" /* 16051 */;
import polyfillsNative from "polyfillsNative" /* 16147 */;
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