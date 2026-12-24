// _runtime/metro/16750__.js
import _mod16741 from "16741__.js";
import _mod16749 from "16749__.js";
import _mod16751 from "16751__.js";
import _mod16752 from "16752__.js";

export default _mod16741
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16751("Symbol");
      let tmpResultResult = _mod16749(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16752(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16752;
      }
      return tmpResultResult;
    };
