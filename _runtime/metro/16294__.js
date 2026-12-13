// _runtime/metro/16294__.js
import _mod16285 from "16285__.js";
import _mod16293 from "16293__.js";
import _mod16295 from "16295__.js";
import _mod16296 from "16296__.js";

export default _mod16285
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16295("Symbol");
      let tmpResultResult = _mod16293(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16296(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16296;
      }
      return tmpResultResult;
    };
