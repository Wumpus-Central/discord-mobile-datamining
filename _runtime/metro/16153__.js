// === Module 16153: ? ===

// Module 16153
import _mod16154 from "module_16154" /* 16154 */;
import _mod16156 from "module_16156" /* 16156 */;
import text from "text" /* 16163 */;
import _mod16174 from "module_16174" /* 16174 */;
import _mod16184 from "module_16184" /* 16184 */;
import _mod16186 from "module_16186" /* 16186 */;
import _mod16188 from "module_16188" /* 16188 */;
import _mod16189 from "module_16189" /* 16189 */;

if (!_mod16154) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16156(arg0);
    const tmp4 = text(arg1);
    if (!_mod16186) {
      if (_mod16174(tmp3, tmp4)) {
        const tmpResult = _mod16188;
        return tmpResult(!_mod16184(_mod16189.f, tmp3, tmp4), tmp3[tmp4]);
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