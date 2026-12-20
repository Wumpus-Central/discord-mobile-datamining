// === Module 16482: polyfills ===

// Module 16482 (polyfills)
import module_16483 from "module_16483" /* 16483 */;
import polyfillsNative from "polyfillsNative" /* 16579 */;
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