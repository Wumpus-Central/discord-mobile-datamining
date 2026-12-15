// === Module 16348: ? ===

// Module 16348
import _mod16349 from "module_16349" /* 16349 */;
import _mod16351 from "module_16351" /* 16351 */;
import text from "text" /* 16358 */;
import _mod16369 from "module_16369" /* 16369 */;
import _mod16379 from "module_16379" /* 16379 */;
import _mod16381 from "module_16381" /* 16381 */;
import _mod16383 from "module_16383" /* 16383 */;
import _mod16384 from "module_16384" /* 16384 */;

if (!_mod16349) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16351(arg0);
    const tmp4 = text(arg1);
    if (!_mod16381) {
      if (_mod16369(tmp3, tmp4)) {
        const tmpResult = _mod16383;
        return tmpResult(!_mod16379(_mod16384.f, tmp3, tmp4), tmp3[tmp4]);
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