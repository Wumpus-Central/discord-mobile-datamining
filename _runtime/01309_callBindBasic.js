// _runtime/01309_callBindBasic.js
import _mod1299 from "metro/01299__.js";
import _mod1310 from "metro/01310__.js";
import bind from "01312_bind.js";
import _mod1314 from "metro/01314__.js";

export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1310;
      return tmp4(bind, _mod1314, items);
    }
  }
  throw new _mod1299("a function is required");
}
