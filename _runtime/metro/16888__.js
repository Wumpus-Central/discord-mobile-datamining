// _runtime/metro/16888__.js
import _mod16889 from "16889__.js";
import _mod16891 from "16891__.js";
import text from "../16898_text.js";
import _mod16909 from "16909__.js";
import _mod16919 from "16919__.js";
import _mod16921 from "16921__.js";
import _mod16923 from "16923__.js";
import _mod16924 from "16924__.js";

if (!_mod16889) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16891(arg0);
    const tmp4 = text(arg1);
    if (!_mod16921) {
      if (_mod16909(tmp3, tmp4)) {
        const tmpResult = _mod16923;
        return tmpResult(!_mod16919(_mod16924.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
