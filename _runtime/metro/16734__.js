// === Module 16734: ? ===

// Module 16734
import _mod16735 from "module_16735" /* 16735 */;
import _mod16737 from "module_16737" /* 16737 */;
import text from "text" /* 16744 */;
import _mod16755 from "module_16755" /* 16755 */;
import _mod16765 from "module_16765" /* 16765 */;
import _mod16767 from "module_16767" /* 16767 */;
import _mod16769 from "module_16769" /* 16769 */;
import _mod16770 from "module_16770" /* 16770 */;

if (!_mod16735) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16737(arg0);
    const tmp4 = text(arg1);
    if (!_mod16767) {
      if (_mod16755(tmp3, tmp4)) {
        const tmpResult = _mod16769;
        return tmpResult(!_mod16765(_mod16770.f, tmp3, tmp4), tmp3[tmp4]);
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