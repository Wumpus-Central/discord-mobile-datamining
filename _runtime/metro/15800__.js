// _runtime/metro/15800__.js
import _mod15783 from "15783__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15783(arg0, arg2);
  const tmp = new _mod15783(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
