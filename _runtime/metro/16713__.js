// _runtime/metro/16713__.js
import _mod16714 from "16714__.js";
import _mod16716 from "16716__.js";
import text from "../16723_text.js";
import _mod16734 from "16734__.js";
import _mod16744 from "16744__.js";
import _mod16746 from "16746__.js";
import _mod16748 from "16748__.js";
import _mod16749 from "16749__.js";

if (!_mod16714) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16716(arg0);
    const tmp4 = text(arg1);
    if (!_mod16746) {
      if (_mod16734(tmp3, tmp4)) {
        const tmpResult = _mod16748;
        return tmpResult(!_mod16744(_mod16749.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
