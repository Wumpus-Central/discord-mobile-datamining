// _runtime/metro/16785__.js
import _mod16786 from "16786__.js";
import _mod16788 from "16788__.js";
import text from "../16795_text.js";
import _mod16806 from "16806__.js";
import _mod16816 from "16816__.js";
import _mod16818 from "16818__.js";
import _mod16820 from "16820__.js";
import _mod16821 from "16821__.js";

if (!_mod16786) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16788(arg0);
    const tmp4 = text(arg1);
    if (!_mod16818) {
      if (_mod16806(tmp3, tmp4)) {
        const tmpResult = _mod16820;
        return tmpResult(!_mod16816(_mod16821.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
