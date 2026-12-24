// === Module 16725: ? ===

// Module 16725
import _mod16726 from "module_16726" /* 16726 */;
import _mod16728 from "module_16728" /* 16728 */;
import text from "text" /* 16735 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16760 from "module_16760" /* 16760 */;
import _mod16761 from "module_16761" /* 16761 */;

if (!_mod16726) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16728(arg0);
    const tmp4 = text(arg1);
    if (!_mod16758) {
      if (_mod16746(tmp3, tmp4)) {
        const tmpResult = _mod16760;
        return tmpResult(!_mod16756(_mod16761.f, tmp3, tmp4), tmp3[tmp4]);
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