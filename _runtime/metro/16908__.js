// _runtime/metro/16908__.js
import _mod16899 from "16899__.js";
import _mod16907 from "16907__.js";
import _mod16909 from "16909__.js";
import _mod16910 from "16910__.js";

export default _mod16899
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16909("Symbol");
      let tmpResultResult = _mod16907(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16910(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16910;
      }
      return tmpResultResult;
    };
