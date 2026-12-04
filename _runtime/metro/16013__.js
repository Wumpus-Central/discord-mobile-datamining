// _runtime/metro/16013__.js
import _mod16014 from "16014__.js";
import _mod16016 from "16016__.js";
import text from "../16023_text.js";
import _mod16034 from "16034__.js";
import _mod16044 from "16044__.js";
import _mod16046 from "16046__.js";
import _mod16048 from "16048__.js";
import _mod16049 from "16049__.js";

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
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
