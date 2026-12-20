// _runtime/metro/16639__.js
import _mod16586 from "16586__.js";
import _mod16620 from "16620__.js";
import _mod16637 from "16637__.js";

export default _mod16586
  ? (arg0, arg1, arg2) => _mod16637.f(arg0, arg1, _mod16620(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
