// _runtime/metro/15677__.js
import _mod15660 from "15660__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15660(arg0, arg2);
  const tmp = new _mod15660(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
