// _runtime/metro/16388__.js
import _mod16379 from "16379__.js";
import _mod16387 from "16387__.js";
import _mod16389 from "16389__.js";
import _mod16390 from "16390__.js";

export default _mod16379
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16389("Symbol");
      let tmpResultResult = _mod16387(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16390(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16390;
      }
      return tmpResultResult;
    };
