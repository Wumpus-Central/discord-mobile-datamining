// _runtime/metro/16361__.js
import _mod16362 from "16362__.js";
import _mod16364 from "16364__.js";
import text from "../16371_text.js";
import _mod16382 from "16382__.js";
import _mod16392 from "16392__.js";
import _mod16394 from "16394__.js";
import _mod16396 from "16396__.js";
import _mod16397 from "16397__.js";

if (!_mod16362) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16364(arg0);
    const tmp4 = text(arg1);
    if (!_mod16394) {
      if (_mod16382(tmp3, tmp4)) {
        const tmpResult = _mod16396;
        return tmpResult(!_mod16392(_mod16397.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
