// _runtime/metro/16585__.js
import _mod16586 from "16586__.js";
import _mod16588 from "16588__.js";
import text from "../16595_text.js";
import _mod16606 from "16606__.js";
import _mod16616 from "16616__.js";
import _mod16618 from "16618__.js";
import _mod16620 from "16620__.js";
import _mod16621 from "16621__.js";

if (!_mod16586) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16588(arg0);
    const tmp4 = text(arg1);
    if (!_mod16618) {
      if (_mod16606(tmp3, tmp4)) {
        const tmpResult = _mod16620;
        return tmpResult(!_mod16616(_mod16621.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
