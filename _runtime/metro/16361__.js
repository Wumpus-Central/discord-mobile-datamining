// === Module 16361: ? ===

// Module 16361
import _mod16362 from "module_16362" /* 16362 */;
import _mod16364 from "module_16364" /* 16364 */;
import text from "text" /* 16371 */;
import _mod16382 from "module_16382" /* 16382 */;
import _mod16392 from "module_16392" /* 16392 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16396 from "module_16396" /* 16396 */;
import _mod16397 from "module_16397" /* 16397 */;

if (!_mod16362) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16364(arg0);
    const tmp4 = text(arg1);
    if (!_mod16394) {
      if (_mod16382(tmp3, tmp4)) {
        const tmpResult = _mod16396;
        return tmpResult(!_mod16392(_mod16397.f, tmp3, tmp4), tmp3[tmp4]);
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