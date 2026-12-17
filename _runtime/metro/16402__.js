// _runtime/metro/16402__.js
import _mod16403 from "16403__.js";
import _mod16405 from "16405__.js";
import text from "../16412_text.js";
import _mod16423 from "16423__.js";
import _mod16433 from "16433__.js";
import _mod16435 from "16435__.js";
import _mod16437 from "16437__.js";
import _mod16438 from "16438__.js";

if (!_mod16403) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16405(arg0);
    const tmp4 = text(arg1);
    if (!_mod16435) {
      if (_mod16423(tmp3, tmp4)) {
        const tmpResult = _mod16437;
        return tmpResult(!_mod16433(_mod16438.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
