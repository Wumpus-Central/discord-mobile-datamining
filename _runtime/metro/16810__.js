// _runtime/metro/16810__.js
import _mod16801 from "16801__.js";
import _mod16809 from "16809__.js";
import _mod16811 from "16811__.js";
import _mod16812 from "16812__.js";

export default _mod16801
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16811("Symbol");
      let tmpResultResult = _mod16809(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16812(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16812;
      }
      return tmpResultResult;
    };
