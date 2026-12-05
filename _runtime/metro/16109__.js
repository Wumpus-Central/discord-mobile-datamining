// _runtime/metro/16109__.js
import _mod16100 from "16100__.js";
import _mod16108 from "16108__.js";
import _mod16110 from "16110__.js";
import _mod16111 from "16111__.js";

export default _mod16100
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16110("Symbol");
      let tmpResultResult = _mod16108(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16111(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16111;
      }
      return tmpResultResult;
    };
