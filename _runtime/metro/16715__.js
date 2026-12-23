// === Module 16715: ? ===

// Module 16715
import _mod16716 from "module_16716" /* 16716 */;
import _mod16718 from "module_16718" /* 16718 */;
import text from "text" /* 16725 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16751 from "module_16751" /* 16751 */;

if (!_mod16716) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16718(arg0);
    const tmp4 = text(arg1);
    if (!_mod16748) {
      if (_mod16736(tmp3, tmp4)) {
        const tmpResult = _mod16750;
        return tmpResult(!_mod16746(_mod16751.f, tmp3, tmp4), tmp3[tmp4]);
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