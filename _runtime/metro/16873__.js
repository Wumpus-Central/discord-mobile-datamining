// _runtime/metro/16873__.js
import _mod16864 from "16864__.js";
import _mod16872 from "16872__.js";
import _mod16874 from "16874__.js";
import _mod16875 from "16875__.js";

export default _mod16864
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16874("Symbol");
      let tmpResultResult = _mod16872(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16875(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16875;
      }
      return tmpResultResult;
    };
