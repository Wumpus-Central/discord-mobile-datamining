// _runtime/metro/16348__.js
import _mod16349 from "16349__.js";
import _mod16351 from "16351__.js";
import text from "../16358_text.js";
import _mod16369 from "16369__.js";
import _mod16379 from "16379__.js";
import _mod16381 from "16381__.js";
import _mod16383 from "16383__.js";
import _mod16384 from "16384__.js";

if (!_mod16349) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16351(arg0);
    const tmp4 = text(arg1);
    if (!_mod16381) {
      if (_mod16369(tmp3, tmp4)) {
        const tmpResult = _mod16383;
        return tmpResult(!_mod16379(_mod16384.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
