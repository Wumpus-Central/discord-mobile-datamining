// _runtime/metro/16883__.js
import _mod16884 from "16884__.js";
import _mod16886 from "16886__.js";
import text from "../16893_text.js";
import _mod16904 from "16904__.js";
import _mod16914 from "16914__.js";
import _mod16916 from "16916__.js";
import _mod16918 from "16918__.js";
import _mod16919 from "16919__.js";

if (!_mod16884) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16886(arg0);
    const tmp4 = text(arg1);
    if (!_mod16916) {
      if (_mod16904(tmp3, tmp4)) {
        const tmpResult = _mod16918;
        return tmpResult(!_mod16914(_mod16919.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
