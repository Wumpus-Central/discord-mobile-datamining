// === Module 16726: ? ===

// Module 16726
import _mod16727 from "module_16727" /* 16727 */;
import _mod16729 from "module_16729" /* 16729 */;
import text from "text" /* 16736 */;
import _mod16747 from "module_16747" /* 16747 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16759 from "module_16759" /* 16759 */;
import _mod16761 from "module_16761" /* 16761 */;
import _mod16762 from "module_16762" /* 16762 */;

if (!_mod16727) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16729(arg0);
    const tmp4 = text(arg1);
    if (!_mod16759) {
      if (_mod16747(tmp3, tmp4)) {
        const tmpResult = _mod16761;
        return tmpResult(!_mod16757(_mod16762.f, tmp3, tmp4), tmp3[tmp4]);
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