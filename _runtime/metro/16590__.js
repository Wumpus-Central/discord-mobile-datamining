// === Module 16590: ? ===

// Module 16590
import _mod16591 from "module_16591" /* 16591 */;
import _mod16593 from "module_16593" /* 16593 */;
import text from "text" /* 16600 */;
import _mod16611 from "module_16611" /* 16611 */;
import _mod16621 from "module_16621" /* 16621 */;
import _mod16623 from "module_16623" /* 16623 */;
import _mod16625 from "module_16625" /* 16625 */;
import _mod16626 from "module_16626" /* 16626 */;

if (!_mod16591) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16593(arg0);
    const tmp4 = text(arg1);
    if (!_mod16623) {
      if (_mod16611(tmp3, tmp4)) {
        const tmpResult = _mod16625;
        return tmpResult(!_mod16621(_mod16626.f, tmp3, tmp4), tmp3[tmp4]);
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