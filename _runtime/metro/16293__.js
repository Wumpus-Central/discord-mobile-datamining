// _runtime/metro/16293__.js
import _mod16284 from "16284__.js";
import _mod16292 from "16292__.js";
import _mod16294 from "16294__.js";
import _mod16295 from "16295__.js";

export default _mod16284
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16294("Symbol");
      let tmpResultResult = _mod16292(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16295(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16295;
      }
      return tmpResultResult;
    };
