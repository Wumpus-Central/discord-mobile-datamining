// _runtime/metro/16759__.js
import _mod16750 from "16750__.js";
import _mod16758 from "16758__.js";
import _mod16760 from "16760__.js";
import _mod16761 from "16761__.js";

export default _mod16750
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16760("Symbol");
      let tmpResultResult = _mod16758(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16761(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16761;
      }
      return tmpResultResult;
    };
