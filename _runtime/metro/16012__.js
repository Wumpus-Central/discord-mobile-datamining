// _runtime/metro/16012__.js
import _mod16013 from "16013__.js";
import _mod16015 from "16015__.js";
import text from "../16022_text.js";
import _mod16033 from "16033__.js";
import _mod16043 from "16043__.js";
import _mod16045 from "16045__.js";
import _mod16047 from "16047__.js";
import _mod16048 from "16048__.js";

if (!_mod16013) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16015(arg0);
    const tmp4 = text(arg1);
    if (!_mod16045) {
      if (_mod16033(tmp3, tmp4)) {
        const tmpResult = _mod16047;
        return tmpResult(!_mod16043(_mod16048.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
