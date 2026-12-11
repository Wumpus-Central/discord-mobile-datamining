// _runtime/metro/16247__.js
import _mod16238 from "16238__.js";
import _mod16246 from "16246__.js";
import _mod16248 from "16248__.js";
import _mod16249 from "16249__.js";

export default _mod16238
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16248("Symbol");
      let tmpResultResult = _mod16246(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16249(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16249;
      }
      return tmpResultResult;
    };
