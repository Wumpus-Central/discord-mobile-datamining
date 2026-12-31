// _runtime/metro/16894__.js
import _mod16885 from "16885__.js";
import _mod16893 from "16893__.js";
import _mod16895 from "16895__.js";
import _mod16896 from "16896__.js";

export default _mod16885
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16895("Symbol");
      let tmpResultResult = _mod16893(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16896(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16896;
      }
      return tmpResultResult;
    };
