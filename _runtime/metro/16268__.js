// _runtime/metro/16268__.js
import _mod16269 from "16269__.js";
import _mod16271 from "16271__.js";
import text from "../16278_text.js";
import _mod16289 from "16289__.js";
import _mod16299 from "16299__.js";
import _mod16301 from "16301__.js";
import _mod16303 from "16303__.js";
import _mod16304 from "16304__.js";

if (!_mod16269) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16271(arg0);
    const tmp4 = text(arg1);
    if (!_mod16301) {
      if (_mod16289(tmp3, tmp4)) {
        const tmpResult = _mod16303;
        return tmpResult(!_mod16299(_mod16304.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
