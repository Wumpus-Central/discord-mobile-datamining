// _runtime/01310_callBindBasic.js
import _mod1300 from "metro/01300__.js";
import _mod1311 from "metro/01311__.js";
import bind from "01313_bind.js";
import _mod1315 from "metro/01315__.js";

export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1311;
      return tmp4(bind, _mod1315, items);
    }
  }
  throw new _mod1300("a function is required");
}
