// _runtime/metro/16140__.js
import _mod16141 from "16141__.js";
import _mod16143 from "16143__.js";
import text from "../16150_text.js";
import _mod16161 from "16161__.js";
import _mod16171 from "16171__.js";
import _mod16173 from "16173__.js";
import _mod16175 from "16175__.js";
import _mod16176 from "16176__.js";

if (!_mod16141) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16143(arg0);
    const tmp4 = text(arg1);
    if (!_mod16173) {
      if (_mod16161(tmp3, tmp4)) {
        const tmpResult = _mod16175;
        return tmpResult(!_mod16171(_mod16176.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
