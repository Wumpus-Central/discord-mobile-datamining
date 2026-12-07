// === Module 16140: ? ===

// Module 16140
import _mod16141 from "module_16141" /* 16141 */;
import _mod16143 from "module_16143" /* 16143 */;
import text from "text" /* 16150 */;
import _mod16161 from "module_16161" /* 16161 */;
import _mod16171 from "module_16171" /* 16171 */;
import _mod16173 from "module_16173" /* 16173 */;
import _mod16175 from "module_16175" /* 16175 */;
import _mod16176 from "module_16176" /* 16176 */;

if (!_mod16141) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16143(arg0);
    const tmp4 = text(arg1);
    if (!_mod16173) {
      if (_mod16161(tmp3, tmp4)) {
        const tmpResult = _mod16175;
        return tmpResult(!_mod16171(_mod16176.f, tmp3, tmp4), tmp3[tmp4]);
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