// _runtime/metro/16525__.js
import _mod16526 from "16526__.js";
import _mod16528 from "16528__.js";
import text from "../16535_text.js";
import _mod16546 from "16546__.js";
import _mod16556 from "16556__.js";
import _mod16558 from "16558__.js";
import _mod16560 from "16560__.js";
import _mod16561 from "16561__.js";

if (!_mod16526) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16528(arg0);
    const tmp4 = text(arg1);
    if (!_mod16558) {
      if (_mod16546(tmp3, tmp4)) {
        const tmpResult = _mod16560;
        return tmpResult(!_mod16556(_mod16561.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
