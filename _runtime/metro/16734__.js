// _runtime/metro/16734__.js
import _mod16735 from "16735__.js";
import _mod16737 from "16737__.js";
import text from "../16744_text.js";
import _mod16755 from "16755__.js";
import _mod16765 from "16765__.js";
import _mod16767 from "16767__.js";
import _mod16769 from "16769__.js";
import _mod16770 from "16770__.js";

if (!_mod16735) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16737(arg0);
    const tmp4 = text(arg1);
    if (!_mod16767) {
      if (_mod16755(tmp3, tmp4)) {
        const tmpResult = _mod16769;
        return tmpResult(!_mod16765(_mod16770.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
