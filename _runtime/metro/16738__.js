// _runtime/metro/16738__.js
import _mod16729 from "16729__.js";
import _mod16737 from "16737__.js";
import _mod16739 from "16739__.js";
import _mod16740 from "16740__.js";

export default _mod16729
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16739("Symbol");
      let tmpResultResult = _mod16737(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16740(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16740;
      }
      return tmpResultResult;
    };
