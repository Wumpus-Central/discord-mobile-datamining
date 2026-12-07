// === Module 16037: polyfills ===

// Module 16037 (polyfills)
import module_16038 from "module_16038" /* 16038 */;
import polyfillsNative from "polyfillsNative" /* 16134 */;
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