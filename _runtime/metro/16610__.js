// _runtime/metro/16610__.js
import _mod16601 from "16601__.js";
import _mod16609 from "16609__.js";
import _mod16611 from "16611__.js";
import _mod16612 from "16612__.js";

export default _mod16601
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16611("Symbol");
      let tmpResultResult = _mod16609(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16612(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16612;
      }
      return tmpResultResult;
    };
