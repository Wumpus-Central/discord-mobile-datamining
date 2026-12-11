// === Module 16240: ? ===

// Module 16240
import _mod16241 from "module_16241" /* 16241 */;
import _mod16243 from "module_16243" /* 16243 */;
import text from "text" /* 16250 */;
import _mod16261 from "module_16261" /* 16261 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16275 from "module_16275" /* 16275 */;
import _mod16276 from "module_16276" /* 16276 */;

if (!_mod16241) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16243(arg0);
    const tmp4 = text(arg1);
    if (!_mod16273) {
      if (_mod16261(tmp3, tmp4)) {
        const tmpResult = _mod16275;
        return tmpResult(!_mod16271(_mod16276.f, tmp3, tmp4), tmp3[tmp4]);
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