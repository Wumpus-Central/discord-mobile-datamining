// _runtime/metro/15969__.js
import _mod15960 from "15960__.js";
import _mod15968 from "15968__.js";
import _mod15970 from "15970__.js";
import _mod15971 from "15971__.js";

export default _mod15960
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod15970("Symbol");
      let tmpResultResult = _mod15968(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod15971(tmp3.prototype, Object(arg0));
        const tmpResult = _mod15971;
      }
      return tmpResultResult;
    };
