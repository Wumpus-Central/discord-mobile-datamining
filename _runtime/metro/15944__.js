// _runtime/metro/15944__.js
import _mod15945 from "15945__.js";
import _mod15947 from "15947__.js";
import text from "../15954_text.js";
import _mod15965 from "15965__.js";
import _mod15975 from "15975__.js";
import _mod15977 from "15977__.js";
import _mod15979 from "15979__.js";
import _mod15980 from "15980__.js";

if (!_mod15945) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15947(arg0);
    const tmp4 = text(arg1);
    if (!_mod15977) {
      if (_mod15965(tmp3, tmp4)) {
        const tmpResult = _mod15979;
        return tmpResult(!_mod15975(_mod15980.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {}
    }
  };
}

export const f = getOwnPropertyDescriptor;
