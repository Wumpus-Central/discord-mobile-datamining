// _runtime/metro/15889__.js
import _mod15890 from "15890__.js";
import _mod15892 from "15892__.js";
import text from "../15899_text.js";
import _mod15910 from "15910__.js";
import _mod15920 from "15920__.js";
import _mod15922 from "15922__.js";
import _mod15924 from "15924__.js";
import _mod15925 from "15925__.js";

if (!_mod15890) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15892(arg0);
    const tmp4 = text(arg1);
    if (!_mod15922) {
      if (_mod15910(tmp3, tmp4)) {
        const tmpResult = _mod15924;
        return tmpResult(!_mod15920(_mod15925.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
