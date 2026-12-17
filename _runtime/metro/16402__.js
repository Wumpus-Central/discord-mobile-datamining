// === Module 16402: ? ===

// Module 16402
import _mod16403 from "module_16403" /* 16403 */;
import _mod16405 from "module_16405" /* 16405 */;
import text from "text" /* 16412 */;
import _mod16423 from "module_16423" /* 16423 */;
import _mod16433 from "module_16433" /* 16433 */;
import _mod16435 from "module_16435" /* 16435 */;
import _mod16437 from "module_16437" /* 16437 */;
import _mod16438 from "module_16438" /* 16438 */;

if (!_mod16403) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16405(arg0);
    const tmp4 = text(arg1);
    if (!_mod16435) {
      if (_mod16423(tmp3, tmp4)) {
        const tmpResult = _mod16437;
        return tmpResult(!_mod16433(_mod16438.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {
      }
    }
  };
}

export const f = getOwnPropertyDescriptor;