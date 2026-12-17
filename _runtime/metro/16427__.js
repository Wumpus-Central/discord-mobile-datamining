// _runtime/metro/16427__.js
import _mod16418 from "16418__.js";
import _mod16426 from "16426__.js";
import _mod16428 from "16428__.js";
import _mod16429 from "16429__.js";

export default _mod16418
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16428("Symbol");
      let tmpResultResult = _mod16426(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16429(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16429;
      }
      return tmpResultResult;
    };
