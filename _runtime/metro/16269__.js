// _runtime/metro/16269__.js
import _mod16270 from "16270__.js";
import _mod16272 from "16272__.js";
import text from "../16279_text.js";
import _mod16290 from "16290__.js";
import _mod16300 from "16300__.js";
import _mod16302 from "16302__.js";
import _mod16304 from "16304__.js";
import _mod16305 from "16305__.js";

if (!_mod16270) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16272(arg0);
    const tmp4 = text(arg1);
    if (!_mod16302) {
      if (_mod16290(tmp3, tmp4)) {
        const tmpResult = _mod16304;
        return tmpResult(!_mod16300(_mod16305.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
