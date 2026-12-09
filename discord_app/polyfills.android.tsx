// === Module 16077: polyfills ===

// Module 16077 (polyfills)
import module_16078 from "module_16078" /* 16078 */;
import polyfillsNative from "polyfillsNative" /* 16174 */;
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