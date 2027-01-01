// === Module 16780: polyfills ===

// Module 16780 (polyfills)
import module_16781 from "module_16781" /* 16781 */;
import polyfillsNative from "polyfillsNative" /* 16877 */;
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