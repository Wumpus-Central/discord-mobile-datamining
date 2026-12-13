// _runtime/metro/16057__.js
import _mod16040 from "16040__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16040(arg0, arg2);
  const tmp = new _mod16040(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
