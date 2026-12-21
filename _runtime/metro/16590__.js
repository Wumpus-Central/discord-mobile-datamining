// _runtime/metro/16590__.js
import _mod16591 from "16591__.js";
import _mod16593 from "16593__.js";
import text from "../16600_text.js";
import _mod16611 from "16611__.js";
import _mod16621 from "16621__.js";
import _mod16623 from "16623__.js";
import _mod16625 from "16625__.js";
import _mod16626 from "16626__.js";

if (!_mod16591) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16593(arg0);
    const tmp4 = text(arg1);
    if (!_mod16623) {
      if (_mod16611(tmp3, tmp4)) {
        const tmpResult = _mod16625;
        return tmpResult(!_mod16621(_mod16626.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
