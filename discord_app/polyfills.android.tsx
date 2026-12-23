// === Module 16610: polyfills ===

// Module 16610 (polyfills)
import module_16611 from "module_16611" /* 16611 */;
import polyfillsNative from "polyfillsNative" /* 16707 */;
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