// _runtime/metro/16582__.js
import _mod16583 from "16583__.js";
import _mod16585 from "16585__.js";
import text from "../16592_text.js";
import _mod16603 from "16603__.js";
import _mod16613 from "16613__.js";
import _mod16615 from "16615__.js";
import _mod16617 from "16617__.js";
import _mod16618 from "16618__.js";

if (!_mod16583) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16585(arg0);
    const tmp4 = text(arg1);
    if (!_mod16615) {
      if (_mod16603(tmp3, tmp4)) {
        const tmpResult = _mod16617;
        return tmpResult(!_mod16613(_mod16618.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
