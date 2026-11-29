// _runtime/metro/15767__.js
import _mod15758 from "15758__.js";
import _mod15766 from "15766__.js";
import _mod15768 from "15768__.js";
import _mod15769 from "15769__.js";

export default _mod15758
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod15768("Symbol");
      let tmpResultResult = _mod15766(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod15769(tmp3.prototype, Object(arg0));
        const tmpResult = _mod15769;
      }
      return tmpResultResult;
    };
