// === Module 15639: polyfills ===

// Module 15639 (polyfills)
import module_15640 from "module_15640" /* 15640 */;
import polyfillsNative from "polyfillsNative" /* 15736 */;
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