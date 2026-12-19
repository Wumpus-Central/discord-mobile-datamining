// === Module 16479: polyfills ===

// Module 16479 (polyfills)
import module_16480 from "module_16480" /* 16480 */;
import polyfillsNative from "polyfillsNative" /* 16576 */;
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