// === Module 16222: ? ===

// Module 16222
import _mod16223 from "module_16223" /* 16223 */;
import _mod16225 from "module_16225" /* 16225 */;
import text from "text" /* 16232 */;
import _mod16243 from "module_16243" /* 16243 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16255 from "module_16255" /* 16255 */;
import _mod16257 from "module_16257" /* 16257 */;
import _mod16258 from "module_16258" /* 16258 */;

if (!_mod16223) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16225(arg0);
    const tmp4 = text(arg1);
    if (!_mod16255) {
      if (_mod16243(tmp3, tmp4)) {
        const tmpResult = _mod16257;
        return tmpResult(!_mod16253(_mod16258.f, tmp3, tmp4), tmp3[tmp4]);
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