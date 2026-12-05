// === Module 15981: polyfills ===

// Module 15981 (polyfills)
import module_15982 from "module_15982" /* 15982 */;
import polyfillsNative from "polyfillsNative" /* 16078 */;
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