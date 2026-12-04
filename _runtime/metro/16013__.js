// === Module 16013: ? ===

// Module 16013
import _mod16014 from "module_16014" /* 16014 */;
import _mod16016 from "module_16016" /* 16016 */;
import text from "text" /* 16023 */;
import _mod16034 from "module_16034" /* 16034 */;
import _mod16044 from "module_16044" /* 16044 */;
import _mod16046 from "module_16046" /* 16046 */;
import _mod16048 from "module_16048" /* 16048 */;
import _mod16049 from "module_16049" /* 16049 */;

if (!_mod16014) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16016(arg0);
    const tmp4 = text(arg1);
    if (!_mod16046) {
      if (_mod16034(tmp3, tmp4)) {
        const tmpResult = _mod16048;
        return tmpResult(!_mod16044(_mod16049.f, tmp3, tmp4), tmp3[tmp4]);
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