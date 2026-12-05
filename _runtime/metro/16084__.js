// _runtime/metro/16084__.js
import _mod16085 from "16085__.js";
import _mod16087 from "16087__.js";
import text from "../16094_text.js";
import _mod16105 from "16105__.js";
import _mod16115 from "16115__.js";
import _mod16117 from "16117__.js";
import _mod16119 from "16119__.js";
import _mod16120 from "16120__.js";

if (!_mod16085) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16087(arg0);
    const tmp4 = text(arg1);
    if (!_mod16117) {
      if (_mod16105(tmp3, tmp4)) {
        const tmpResult = _mod16119;
        return tmpResult(!_mod16115(_mod16120.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
