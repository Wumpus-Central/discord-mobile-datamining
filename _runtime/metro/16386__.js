// _runtime/metro/16386__.js
import _mod16377 from "16377__.js";
import _mod16385 from "16385__.js";
import _mod16387 from "16387__.js";
import _mod16388 from "16388__.js";

export default _mod16377
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16387("Symbol");
      let tmpResultResult = _mod16385(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16388(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16388;
      }
      return tmpResultResult;
    };
