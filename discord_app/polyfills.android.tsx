// === Module 16137: polyfills ===

// Module 16137 (polyfills)
import module_16138 from "module_16138" /* 16138 */;
import polyfillsNative from "polyfillsNative" /* 16234 */;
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