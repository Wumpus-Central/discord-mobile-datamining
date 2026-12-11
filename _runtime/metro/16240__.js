// _runtime/metro/16240__.js
import _mod16241 from "16241__.js";
import _mod16243 from "16243__.js";
import text from "../16250_text.js";
import _mod16261 from "16261__.js";
import _mod16271 from "16271__.js";
import _mod16273 from "16273__.js";
import _mod16275 from "16275__.js";
import _mod16276 from "16276__.js";

if (!_mod16241) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16243(arg0);
    const tmp4 = text(arg1);
    if (!_mod16273) {
      if (_mod16261(tmp3, tmp4)) {
        const tmpResult = _mod16275;
        return tmpResult(!_mod16271(_mod16276.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
