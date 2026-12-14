// _runtime/metro/16297__.js
import _mod16288 from "16288__.js";
import _mod16296 from "16296__.js";
import _mod16298 from "16298__.js";
import _mod16299 from "16299__.js";

export default _mod16288
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16298("Symbol");
      let tmpResultResult = _mod16296(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16299(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16299;
      }
      return tmpResultResult;
    };
