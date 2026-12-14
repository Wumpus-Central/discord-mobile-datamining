// === Module 16169: polyfills ===

// Module 16169 (polyfills)
import module_16170 from "module_16170" /* 16170 */;
import polyfillsNative from "polyfillsNative" /* 16266 */;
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