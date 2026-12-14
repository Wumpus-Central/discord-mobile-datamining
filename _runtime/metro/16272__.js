// _runtime/metro/16272__.js
import _mod16273 from "16273__.js";
import _mod16275 from "16275__.js";
import text from "../16282_text.js";
import _mod16293 from "16293__.js";
import _mod16303 from "16303__.js";
import _mod16305 from "16305__.js";
import _mod16307 from "16307__.js";
import _mod16308 from "16308__.js";

if (!_mod16273) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16275(arg0);
    const tmp4 = text(arg1);
    if (!_mod16305) {
      if (_mod16293(tmp3, tmp4)) {
        const tmpResult = _mod16307;
        return tmpResult(!_mod16303(_mod16308.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
