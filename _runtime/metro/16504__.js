// _runtime/metro/16504__.js
import _mod16487 from "16487__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16487(arg0, arg2);
  const tmp = new _mod16487(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
