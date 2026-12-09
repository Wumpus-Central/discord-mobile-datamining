// _runtime/metro/16205__.js
import _mod16196 from "16196__.js";
import _mod16204 from "16204__.js";
import _mod16206 from "16206__.js";
import _mod16207 from "16207__.js";

export default _mod16196
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16206("Symbol");
      let tmpResultResult = _mod16204(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16207(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16207;
      }
      return tmpResultResult;
    };
