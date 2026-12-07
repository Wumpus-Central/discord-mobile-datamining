// _runtime/metro/16165__.js
import _mod16156 from "16156__.js";
import _mod16164 from "16164__.js";
import _mod16166 from "16166__.js";
import _mod16167 from "16167__.js";

export default _mod16156
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16166("Symbol");
      let tmpResultResult = _mod16164(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16167(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16167;
      }
      return tmpResultResult;
    };
