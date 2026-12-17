// _runtime/metro/16191__.js
import _mod16174 from "16174__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16174(arg0, arg2);
  const tmp = new _mod16174(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
