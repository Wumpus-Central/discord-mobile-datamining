// _runtime/metro/16038__.js
import _mod16029 from "16029__.js";
import _mod16037 from "16037__.js";
import _mod16039 from "16039__.js";
import _mod16040 from "16040__.js";

export default _mod16029
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16039("Symbol");
      let tmpResultResult = _mod16037(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16040(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16040;
      }
      return tmpResultResult;
    };
