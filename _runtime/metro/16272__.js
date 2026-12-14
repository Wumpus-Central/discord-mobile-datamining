// === Module 16272: ? ===

// Module 16272
import _mod16273 from "module_16273" /* 16273 */;
import _mod16275 from "module_16275" /* 16275 */;
import text from "text" /* 16282 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16303 from "module_16303" /* 16303 */;
import _mod16305 from "module_16305" /* 16305 */;
import _mod16307 from "module_16307" /* 16307 */;
import _mod16308 from "module_16308" /* 16308 */;

if (!_mod16273) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16275(arg0);
    const tmp4 = text(arg1);
    if (!_mod16305) {
      if (_mod16293(tmp3, tmp4)) {
        const tmpResult = _mod16307;
        return tmpResult(!_mod16303(_mod16308.f, tmp3, tmp4), tmp3[tmp4]);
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