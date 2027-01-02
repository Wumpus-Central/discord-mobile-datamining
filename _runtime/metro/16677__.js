// _runtime/metro/16677__.js
import _mod16660 from "16660__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16660(arg0, arg2);
  const tmp = new _mod16660(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
