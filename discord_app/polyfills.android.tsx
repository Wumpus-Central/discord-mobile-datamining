// === Module 16166: polyfills ===

// Module 16166 (polyfills)
import module_16167 from "module_16167" /* 16167 */;
import polyfillsNative from "polyfillsNative" /* 16263 */;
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