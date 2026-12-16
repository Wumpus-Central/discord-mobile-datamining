// === Module 16363: ? ===

// Module 16363
import _mod16364 from "module_16364" /* 16364 */;
import _mod16366 from "module_16366" /* 16366 */;
import text from "text" /* 16373 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16396 from "module_16396" /* 16396 */;
import _mod16398 from "module_16398" /* 16398 */;
import _mod16399 from "module_16399" /* 16399 */;

if (!_mod16364) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16366(arg0);
    const tmp4 = text(arg1);
    if (!_mod16396) {
      if (_mod16384(tmp3, tmp4)) {
        const tmpResult = _mod16398;
        return tmpResult(!_mod16394(_mod16399.f, tmp3, tmp4), tmp3[tmp4]);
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