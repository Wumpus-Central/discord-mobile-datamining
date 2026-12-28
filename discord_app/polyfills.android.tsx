// === Module 16631: polyfills ===

// Module 16631 (polyfills)
import module_16632 from "module_16632" /* 16632 */;
import polyfillsNative from "polyfillsNative" /* 16728 */;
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