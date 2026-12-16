// _runtime/metro/16363__.js
import _mod16364 from "16364__.js";
import _mod16366 from "16366__.js";
import text from "../16373_text.js";
import _mod16384 from "16384__.js";
import _mod16394 from "16394__.js";
import _mod16396 from "16396__.js";
import _mod16398 from "16398__.js";
import _mod16399 from "16399__.js";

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
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
