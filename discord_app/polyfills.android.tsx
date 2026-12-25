// === Module 16623: polyfills ===

// Module 16623 (polyfills)
import module_16624 from "module_16624" /* 16624 */;
import polyfillsNative from "polyfillsNative" /* 16720 */;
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