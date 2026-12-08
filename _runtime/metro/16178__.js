// _runtime/metro/16178__.js
import _mod16169 from "16169__.js";
import _mod16177 from "16177__.js";
import _mod16179 from "16179__.js";
import _mod16180 from "16180__.js";

export default _mod16169
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16179("Symbol");
      let tmpResultResult = _mod16177(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16180(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16180;
      }
      return tmpResultResult;
    };
