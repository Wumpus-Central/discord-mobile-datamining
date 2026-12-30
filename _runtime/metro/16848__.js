// === Module 16848: ? ===

// Module 16848
import _mod16849 from "module_16849" /* 16849 */;
import _mod16851 from "module_16851" /* 16851 */;
import text from "text" /* 16858 */;
import _mod16869 from "module_16869" /* 16869 */;
import _mod16879 from "module_16879" /* 16879 */;
import _mod16881 from "module_16881" /* 16881 */;
import _mod16883 from "module_16883" /* 16883 */;
import _mod16884 from "module_16884" /* 16884 */;

if (!_mod16849) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16851(arg0);
    const tmp4 = text(arg1);
    if (!_mod16881) {
      if (_mod16869(tmp3, tmp4)) {
        const tmpResult = _mod16883;
        return tmpResult(!_mod16879(_mod16884.f, tmp3, tmp4), tmp3[tmp4]);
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