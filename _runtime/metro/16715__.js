// _runtime/metro/16715__.js
import _mod16716 from "16716__.js";
import _mod16718 from "16718__.js";
import text from "../16725_text.js";
import _mod16736 from "16736__.js";
import _mod16746 from "16746__.js";
import _mod16748 from "16748__.js";
import _mod16750 from "16750__.js";
import _mod16751 from "16751__.js";

if (!_mod16716) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16718(arg0);
    const tmp4 = text(arg1);
    if (!_mod16748) {
      if (_mod16736(tmp3, tmp4)) {
        const tmpResult = _mod16750;
        return tmpResult(!_mod16746(_mod16751.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
