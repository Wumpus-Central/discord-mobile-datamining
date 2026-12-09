// === Module 16180: ? ===

// Module 16180
import _mod16181 from "module_16181" /* 16181 */;
import _mod16183 from "module_16183" /* 16183 */;
import text from "text" /* 16190 */;
import _mod16201 from "module_16201" /* 16201 */;
import _mod16211 from "module_16211" /* 16211 */;
import _mod16213 from "module_16213" /* 16213 */;
import _mod16215 from "module_16215" /* 16215 */;
import _mod16216 from "module_16216" /* 16216 */;

if (!_mod16181) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16183(arg0);
    const tmp4 = text(arg1);
    if (!_mod16213) {
      if (_mod16201(tmp3, tmp4)) {
        const tmpResult = _mod16215;
        return tmpResult(!_mod16211(_mod16216.f, tmp3, tmp4), tmp3[tmp4]);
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