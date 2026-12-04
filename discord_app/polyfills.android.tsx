// === Module 15910: polyfills ===

// Module 15910 (polyfills)
import module_15911 from "module_15911" /* 15911 */;
import polyfillsNative from "polyfillsNative" /* 16007 */;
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