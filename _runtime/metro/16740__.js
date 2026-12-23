// _runtime/metro/16740__.js
import _mod16731 from "16731__.js";
import _mod16739 from "16739__.js";
import _mod16741 from "16741__.js";
import _mod16742 from "16742__.js";

export default _mod16731
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16741("Symbol");
      let tmpResultResult = _mod16739(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16742(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16742;
      }
      return tmpResultResult;
    };
