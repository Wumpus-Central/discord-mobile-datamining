// === Module 16869: ? ===

// Module 16869
import _mod16870 from "module_16870" /* 16870 */;
import _mod16872 from "module_16872" /* 16872 */;
import text from "text" /* 16879 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16900 from "module_16900" /* 16900 */;
import _mod16902 from "module_16902" /* 16902 */;
import _mod16904 from "module_16904" /* 16904 */;
import _mod16905 from "module_16905" /* 16905 */;

if (!_mod16870) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16872(arg0);
    const tmp4 = text(arg1);
    if (!_mod16902) {
      if (_mod16890(tmp3, tmp4)) {
        const tmpResult = _mod16904;
        return tmpResult(!_mod16900(_mod16905.f, tmp3, tmp4), tmp3[tmp4]);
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