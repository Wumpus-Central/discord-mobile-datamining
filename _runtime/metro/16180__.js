// _runtime/metro/16180__.js
import _mod16181 from "16181__.js";
import _mod16183 from "16183__.js";
import text from "../16190_text.js";
import _mod16201 from "16201__.js";
import _mod16211 from "16211__.js";
import _mod16213 from "16213__.js";
import _mod16215 from "16215__.js";
import _mod16216 from "16216__.js";

if (!_mod16181) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16183(arg0);
    const tmp4 = text(arg1);
    if (!_mod16213) {
      if (_mod16201(tmp3, tmp4)) {
        const tmpResult = _mod16215;
        return tmpResult(!_mod16211(_mod16216.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
