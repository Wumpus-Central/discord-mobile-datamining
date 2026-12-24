// === Module 16622: polyfills ===

// Module 16622 (polyfills)
import module_16623 from "module_16623" /* 16623 */;
import polyfillsNative from "polyfillsNative" /* 16719 */;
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