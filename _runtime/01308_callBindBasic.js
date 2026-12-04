// _runtime/01308_callBindBasic.js
import _mod1298 from "metro/01298__.js";
import _mod1309 from "metro/01309__.js";
import bind from "01311_bind.js";
import _mod1313 from "metro/01313__.js";

export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1309;
      return tmp4(bind, _mod1313, items);
    }
  }
  throw new _mod1298("a function is required");
}
