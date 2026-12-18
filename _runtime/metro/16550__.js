// _runtime/metro/16550__.js
import _mod16541 from "16541__.js";
import _mod16549 from "16549__.js";
import _mod16551 from "16551__.js";
import _mod16552 from "16552__.js";

export default _mod16541
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16551("Symbol");
      let tmpResultResult = _mod16549(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16552(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16552;
      }
      return tmpResultResult;
    };
