// _runtime/metro/15914__.js
import _mod15905 from "15905__.js";
import _mod15913 from "15913__.js";
import _mod15915 from "15915__.js";
import _mod15916 from "15916__.js";

export default _mod15905
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod15915("Symbol");
      let tmpResultResult = _mod15913(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod15916(tmp3.prototype, Object(arg0));
        const tmpResult = _mod15916;
      }
      return tmpResultResult;
    };
