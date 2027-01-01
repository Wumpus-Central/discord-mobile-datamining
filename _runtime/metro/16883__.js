// === Module 16883: ? ===

// Module 16883
import _mod16884 from "module_16884" /* 16884 */;
import _mod16886 from "module_16886" /* 16886 */;
import text from "text" /* 16893 */;
import _mod16904 from "module_16904" /* 16904 */;
import _mod16914 from "module_16914" /* 16914 */;
import _mod16916 from "module_16916" /* 16916 */;
import _mod16918 from "module_16918" /* 16918 */;
import _mod16919 from "module_16919" /* 16919 */;

if (!_mod16884) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16886(arg0);
    const tmp4 = text(arg1);
    if (!_mod16916) {
      if (_mod16904(tmp3, tmp4)) {
        const tmpResult = _mod16918;
        return tmpResult(!_mod16914(_mod16919.f, tmp3, tmp4), tmp3[tmp4]);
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