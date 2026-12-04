// _runtime/metro/16037__.js
import _mod16028 from "16028__.js";
import _mod16036 from "16036__.js";
import _mod16038 from "16038__.js";
import _mod16039 from "16039__.js";

export default _mod16028
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16038("Symbol");
      let tmpResultResult = _mod16036(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16039(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16039;
      }
      return tmpResultResult;
    };
