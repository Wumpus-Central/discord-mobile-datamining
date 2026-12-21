// _runtime/metro/16379__.js
import _mod16362 from "16362__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16362(arg0, arg2);
  const tmp = new _mod16362(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
