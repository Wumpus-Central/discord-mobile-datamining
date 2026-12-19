// _runtime/metro/16371__.js
import _mod16354 from "16354__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16354(arg0, arg2);
  const tmp = new _mod16354(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
