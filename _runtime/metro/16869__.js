// _runtime/metro/16869__.js
import _mod16870 from "16870__.js";
import _mod16872 from "16872__.js";
import text from "../16879_text.js";
import _mod16890 from "16890__.js";
import _mod16900 from "16900__.js";
import _mod16902 from "16902__.js";
import _mod16904 from "16904__.js";
import _mod16905 from "16905__.js";

if (!_mod16870) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16872(arg0);
    const tmp4 = text(arg1);
    if (!_mod16902) {
      if (_mod16890(tmp3, tmp4)) {
        const tmpResult = _mod16904;
        return tmpResult(!_mod16900(_mod16905.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
