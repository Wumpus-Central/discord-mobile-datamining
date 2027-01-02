// _runtime/metro/16913__.js
import _mod16904 from "16904__.js";
import _mod16912 from "16912__.js";
import _mod16914 from "16914__.js";
import _mod16915 from "16915__.js";

export default _mod16904
  ? (arg0) => typeof arg0 === "symbol"
  : (arg0) => {
      const tmp3 = _mod16914("Symbol");
      let tmpResultResult = _mod16912(tmp3);
      if (tmpResultResult) {
        tmpResultResult = _mod16915(tmp3.prototype, Object(arg0));
        const tmpResult = _mod16915;
      }
      return tmpResultResult;
    };
