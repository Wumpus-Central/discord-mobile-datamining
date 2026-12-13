// === Module 16269: ? ===

// Module 16269
import _mod16270 from "module_16270" /* 16270 */;
import _mod16272 from "module_16272" /* 16272 */;
import text from "text" /* 16279 */;
import _mod16290 from "module_16290" /* 16290 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16302 from "module_16302" /* 16302 */;
import _mod16304 from "module_16304" /* 16304 */;
import _mod16305 from "module_16305" /* 16305 */;

if (!_mod16270) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16272(arg0);
    const tmp4 = text(arg1);
    if (!_mod16302) {
      if (_mod16290(tmp3, tmp4)) {
        const tmpResult = _mod16304;
        return tmpResult(!_mod16300(_mod16305.f, tmp3, tmp4), tmp3[tmp4]);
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