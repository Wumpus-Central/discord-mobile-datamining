// _runtime/metro/16607__.js
import _mod16598 from "16598__.js";
import _mod16606 from "16606__.js";
import _mod16608 from "16608__.js";
import _mod16609 from "16609__.js";

export default _mod16598
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16608("Symbol");
      let tmpResultResult = _mod16606(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16609(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16609;
      }
      return tmpResultResult;
    };
