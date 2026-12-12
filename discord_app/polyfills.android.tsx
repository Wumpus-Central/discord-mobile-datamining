// === Module 16165: polyfills ===

// Module 16165 (polyfills)
import module_16166 from "module_16166" /* 16166 */;
import polyfillsNative from "polyfillsNative" /* 16262 */;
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