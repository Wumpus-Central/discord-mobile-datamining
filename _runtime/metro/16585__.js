// === Module 16585: ? ===

// Module 16585
import _mod16586 from "module_16586" /* 16586 */;
import _mod16588 from "module_16588" /* 16588 */;
import text from "text" /* 16595 */;
import _mod16606 from "module_16606" /* 16606 */;
import _mod16616 from "module_16616" /* 16616 */;
import _mod16618 from "module_16618" /* 16618 */;
import _mod16620 from "module_16620" /* 16620 */;
import _mod16621 from "module_16621" /* 16621 */;

if (!_mod16586) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16588(arg0);
    const tmp4 = text(arg1);
    if (!_mod16618) {
      if (_mod16606(tmp3, tmp4)) {
        const tmpResult = _mod16620;
        return tmpResult(!_mod16616(_mod16621.f, tmp3, tmp4), tmp3[tmp4]);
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