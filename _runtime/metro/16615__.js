// _runtime/metro/16615__.js
import _mod16606 from "16606__.js";
import _mod16614 from "16614__.js";
import _mod16616 from "16616__.js";
import _mod16617 from "16617__.js";

export default _mod16606
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16616("Symbol");
      let tmpResultResult = _mod16614(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16617(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16617;
      }
      return tmpResultResult;
    };
