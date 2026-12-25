// _runtime/metro/16726__.js
import _mod16727 from "16727__.js";
import _mod16729 from "16729__.js";
import text from "../16736_text.js";
import _mod16747 from "16747__.js";
import _mod16757 from "16757__.js";
import _mod16759 from "16759__.js";
import _mod16761 from "16761__.js";
import _mod16762 from "16762__.js";

if (!_mod16727) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16729(arg0);
    const tmp4 = text(arg1);
    if (!_mod16759) {
      if (_mod16747(tmp3, tmp4)) {
        const tmpResult = _mod16761;
        return tmpResult(!_mod16757(_mod16762.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
