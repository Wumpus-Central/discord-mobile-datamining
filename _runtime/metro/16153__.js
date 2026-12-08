// _runtime/metro/16153__.js
import _mod16154 from "16154__.js";
import _mod16156 from "16156__.js";
import text from "../16163_text.js";
import _mod16174 from "16174__.js";
import _mod16184 from "16184__.js";
import _mod16186 from "16186__.js";
import _mod16188 from "16188__.js";
import _mod16189 from "16189__.js";

if (!_mod16154) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16156(arg0);
    const tmp4 = text(arg1);
    if (!_mod16186) {
      if (_mod16174(tmp3, tmp4)) {
        const tmpResult = _mod16188;
        return tmpResult(!_mod16184(_mod16189.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
