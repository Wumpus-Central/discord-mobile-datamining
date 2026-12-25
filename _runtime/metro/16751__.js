// _runtime/metro/16751__.js
import _mod16742 from "16742__.js";
import _mod16750 from "16750__.js";
import _mod16752 from "16752__.js";
import _mod16753 from "16753__.js";

export default _mod16742
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16752("Symbol");
      let tmpResultResult = _mod16750(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16753(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16753;
      }
      return tmpResultResult;
    };
