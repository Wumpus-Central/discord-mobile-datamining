// _runtime/metro/15732__.js
import _mod15715 from "15715__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15715(arg0, arg2);
  const tmp = new _mod15715(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
