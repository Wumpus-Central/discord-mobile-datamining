// _runtime/01307_callBindBasic.js
import _mod1297 from "metro/01297__.js";
import _mod1308 from "metro/01308__.js";
import bind from "01310_bind.js";
import _mod1312 from "metro/01312__.js";

export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1308;
      return tmp4(bind, _mod1312, items);
    }
  }
  throw new _mod1297("a function is required");
}
