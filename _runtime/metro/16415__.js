// _runtime/metro/16415__.js
import _mod16362 from "16362__.js";
import _mod16396 from "16396__.js";
import _mod16413 from "16413__.js";

export default _mod16362
  ? (arg0, arg1, arg2) => _mod16413.f(arg0, arg1, _mod16396(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
