// _runtime/metro/16373__.js
import _mod16364 from "16364__.js";
import _mod16372 from "16372__.js";
import _mod16374 from "16374__.js";
import _mod16375 from "16375__.js";

export default _mod16364
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16374("Symbol");
      let tmpResultResult = _mod16372(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16375(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16375;
      }
      return tmpResultResult;
    };
