// _runtime/metro/16222__.js
import _mod16223 from "16223__.js";
import _mod16225 from "16225__.js";
import text from "../16232_text.js";
import _mod16243 from "16243__.js";
import _mod16253 from "16253__.js";
import _mod16255 from "16255__.js";
import _mod16257 from "16257__.js";
import _mod16258 from "16258__.js";

if (!_mod16223) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16225(arg0);
    const tmp4 = text(arg1);
    if (!_mod16255) {
      if (_mod16243(tmp3, tmp4)) {
        const tmpResult = _mod16257;
        return tmpResult(!_mod16253(_mod16258.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
