// _runtime/metro/16725__.js
import _mod16726 from "16726__.js";
import _mod16728 from "16728__.js";
import text from "../16735_text.js";
import _mod16746 from "16746__.js";
import _mod16756 from "16756__.js";
import _mod16758 from "16758__.js";
import _mod16760 from "16760__.js";
import _mod16761 from "16761__.js";

if (!_mod16726) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16728(arg0);
    const tmp4 = text(arg1);
    if (!_mod16758) {
      if (_mod16746(tmp3, tmp4)) {
        const tmpResult = _mod16760;
        return tmpResult(!_mod16756(_mod16761.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
