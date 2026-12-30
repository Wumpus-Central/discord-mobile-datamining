// _runtime/metro/16848__.js
import _mod16849 from "16849__.js";
import _mod16851 from "16851__.js";
import text from "../16858_text.js";
import _mod16869 from "16869__.js";
import _mod16879 from "16879__.js";
import _mod16881 from "16881__.js";
import _mod16883 from "16883__.js";
import _mod16884 from "16884__.js";

if (!_mod16849) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16851(arg0);
    const tmp4 = text(arg1);
    if (!_mod16881) {
      if (_mod16869(tmp3, tmp4)) {
        const tmpResult = _mod16883;
        return tmpResult(!_mod16879(_mod16884.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
