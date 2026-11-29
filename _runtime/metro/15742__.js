// _runtime/metro/15742__.js
import _mod15743 from "15743__.js";
import _mod15745 from "15745__.js";
import text from "../15752_text.js";
import _mod15763 from "15763__.js";
import _mod15773 from "15773__.js";
import _mod15775 from "15775__.js";
import _mod15777 from "15777__.js";
import _mod15778 from "15778__.js";

if (!_mod15743) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15745(arg0);
    const tmp4 = text(arg1);
    if (!_mod15775) {
      if (_mod15763(tmp3, tmp4)) {
        const tmpResult = _mod15777;
        return tmpResult(!_mod15773(_mod15778.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
