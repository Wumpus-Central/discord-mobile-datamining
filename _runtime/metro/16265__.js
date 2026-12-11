// _runtime/metro/16265__.js
import _mod16256 from "16256__.js";
import _mod16264 from "16264__.js";
import _mod16266 from "16266__.js";
import _mod16267 from "16267__.js";

export default _mod16256
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16266("Symbol");
      let tmpResultResult = _mod16264(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16267(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16267;
      }
      return tmpResultResult;
    };
