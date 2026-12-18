// === Module 16422: polyfills ===

// Module 16422 (polyfills)
import module_16423 from "module_16423" /* 16423 */;
import polyfillsNative from "polyfillsNative" /* 16519 */;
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