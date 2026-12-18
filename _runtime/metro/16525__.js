// === Module 16525: ? ===

// Module 16525
import _mod16526 from "module_16526" /* 16526 */;
import _mod16528 from "module_16528" /* 16528 */;
import text from "text" /* 16535 */;
import _mod16546 from "module_16546" /* 16546 */;
import _mod16556 from "module_16556" /* 16556 */;
import _mod16558 from "module_16558" /* 16558 */;
import _mod16560 from "module_16560" /* 16560 */;
import _mod16561 from "module_16561" /* 16561 */;

if (!_mod16526) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16528(arg0);
    const tmp4 = text(arg1);
    if (!_mod16558) {
      if (_mod16546(tmp3, tmp4)) {
        const tmpResult = _mod16560;
        return tmpResult(!_mod16556(_mod16561.f, tmp3, tmp4), tmp3[tmp4]);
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